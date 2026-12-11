// Cross-chunk coincidence aggregation, period filtering, time binning, and CSV export.
// Strictly preserves scientific semantics: combination counts are per-subset and NOT mutually
// exclusive, and missing/unanalyzed/malformed counts are never substituted with zero.

export const DOUBLE_COMBOS = ["A-B", "A-C", "A-D", "B-C", "B-D", "C-D"];
export const TRIPLE_COMBOS = ["A-B-C", "A-B-D", "A-C-D", "B-C-D"];
export const QUADRUPLE_COMBOS = ["A-B-C-D"];
export const ALL_COMBOS = [...DOUBLE_COMBOS, ...TRIPLE_COMBOS, ...QUADRUPLE_COMBOS];
export const LIMA_TZ = "America/Lima";
export const LIMA_OFFSET = "-05:00";
export const MAX_CUSTOM_DAYS = 90;

export function limaDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: LIMA_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

export function isValidIsoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const ms = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value;
}

export function addDaysToIsoDate(isoDate, deltaDays) {
  const ms = Date.parse(`${isoDate}T00:00:00Z`) + deltaDays * 86400000;
  return new Date(ms).toISOString().slice(0, 10);
}

export function enumerateIsoDates(startDate, endDate) {
  if (!isValidIsoDate(startDate) || !isValidIsoDate(endDate) || startDate > endDate) return [];
  const dates = [];
  let cur = startDate;
  while (cur <= endDate && dates.length <= 3660) {
    dates.push(cur);
    cur = addDaysToIsoDate(cur, 1);
  }
  return dates;
}

// Index timestamps are measurement starts, not publication/completion times.
// Directory IDs encode YYMMDD_HHMMSS in Lima (verified against published records).
function chunkIdMs(id) {
  const p = /^(\d{2})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})$/.exec(id || "");
  if (!p) return NaN;
  const [,yy,mm,dd,hh,mi,ss] = p;
  if (!isValidIsoDate(`20${yy}-${mm}-${dd}`) || +hh>23 || +mi>59 || +ss>59) return NaN;
  return Date.parse(`20${yy}-${mm}-${dd}T${hh}:${mi}:${ss}${LIMA_OFFSET}`);
}
export function measurementTimestamp(entry) {
  const raw = entry?.timestamp;
  const inferred = chunkIdMs(entry?.id);
  const missing = raw === undefined || raw === null || (typeof raw === "string" && !raw.trim());
  if (missing) return {ms:inferred, source:"chunk_id_lima", sourceTimestamp:null, conflict:false};
  const match = typeof raw === "string" && /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(raw.trim());
  const ms = match && isValidIsoDate(match[1]) && +match[2]<24 && +match[3]<60 && +match[4]<60 ? Date.parse(raw) : NaN;
  return {ms:Number.isFinite(ms)?ms:NaN, source:Number.isFinite(ms)?"indexed_timestamp":"invalid_timestamp", sourceTimestamp:raw,
    conflict:Number.isFinite(ms) && Number.isFinite(inferred) && ms!==inferred};
}
export function parseChunkTimestampMs(entry) { return measurementTimestamp(entry).ms; }
export function publicationIdentity(entry) {
  return `${entry?.storage || "unknown"}:${entry?.commit || ""}:${entry?.manifest || ""}:${entry?.id || ""}`;
}
export function seriesInfo(entry, series) {
  return /^exclusive:[234]$/.test(series) ? getExclusiveInfo(entry, series.split(":")[1]) : getChunkComboInfo(entry, series);
}

export function limaIsoFromMs(ms) {
  if (!Number.isFinite(ms)) return "";
  // America/Lima is fixed UTC-05:00 with no DST.
  const shifted = new Date(ms - 5 * 3600000);
  return shifted.toISOString().slice(0, 19) + LIMA_OFFSET;
}

export function computePeriodRange(preset, { nowMs = Date.now(), customStart = "", customEnd = "" } = {}) {
  const today = limaDateString(new Date(nowMs));
  if (preset === "last24h") {
    const endMs = nowMs;
    const startMs = nowMs - 86400000;
    const startDate = limaDateString(new Date(startMs));
    const endDate = limaDateString(new Date(endMs));
    return {
      preset,
      kind: "rolling",
      startMs,
      endMs,
      startDate,
      endDate,
      candidateDates: enumerateIsoDates(startDate, endDate),
      valid: true,
      errorKey: null,
    };
  }
  if (preset === "today") {
    return {
      preset,
      kind: "calendar",
      startMs: Date.parse(`${today}T00:00:00.000${LIMA_OFFSET}`),
      endMs: Date.parse(`${today}T23:59:59.999${LIMA_OFFSET}`),
      startDate: today,
      endDate: today,
      candidateDates: [today],
      valid: true,
      errorKey: null,
    };
  }
  if (preset === "yesterday") {
    const yest = addDaysToIsoDate(today, -1);
    return {
      preset,
      kind: "calendar",
      startMs: Date.parse(`${yest}T00:00:00.000${LIMA_OFFSET}`),
      endMs: Date.parse(`${yest}T23:59:59.999${LIMA_OFFSET}`),
      startDate: yest,
      endDate: yest,
      candidateDates: [yest],
      valid: true,
      errorKey: null,
    };
  }
  if (preset === "last7d") {
    const startDate = addDaysToIsoDate(today, -6);
    return {
      preset,
      kind: "calendar",
      startMs: Date.parse(`${startDate}T00:00:00.000${LIMA_OFFSET}`),
      endMs: Date.parse(`${today}T23:59:59.999${LIMA_OFFSET}`),
      startDate,
      endDate: today,
      candidateDates: enumerateIsoDates(startDate, today),
      valid: true,
      errorKey: null,
    };
  }
  if (preset === "custom") {
    if (!isValidIsoDate(customStart) || !isValidIsoDate(customEnd)) {
      return { preset, kind: "calendar", startMs: NaN, endMs: NaN, startDate: customStart, endDate: customEnd, candidateDates: [], valid: false, errorKey: "coincInvalidRange" };
    }
    if (customStart > customEnd || customEnd > today) {
      return { preset, kind: "calendar", startMs: NaN, endMs: NaN, startDate: customStart, endDate: customEnd, candidateDates: [], valid: false, errorKey: "coincInvalidRange" };
    }
    const dates = enumerateIsoDates(customStart, customEnd);
    if (dates.length > MAX_CUSTOM_DAYS) {
      return { preset, kind: "calendar", startMs: NaN, endMs: NaN, startDate: customStart, endDate: customEnd, candidateDates: [], valid: false, errorKey: "coincRangeTooLarge" };
    }
    return {
      preset,
      kind: "calendar",
      startMs: Date.parse(`${customStart}T00:00:00.000${LIMA_OFFSET}`),
      endMs: Date.parse(`${customEnd}T23:59:59.999${LIMA_OFFSET}`),
      startDate: customStart,
      endDate: customEnd,
      candidateDates: dates,
      valid: true,
      errorKey: null,
    };
  }
  return computePeriodRange("last24h", { nowMs });
}

export function filterCalendarDates(candidateDates, calendarDays) {
  if (!calendarDays || typeof calendarDays !== "object") return [];
  return candidateDates.filter(d => Object.hasOwn(calendarDays, d) && Number(calendarDays[d]) > 0);
}

export async function mapWithConcurrency(items, limit, worker) {
  const safeLimit = Math.max(1, Math.min(limit || 4, items.length || 1));
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const idx = cursor++;
      try {
        results[idx] = { status: "fulfilled", value: await worker(items[idx], idx) };
      } catch (reason) {
        results[idx] = { status: "rejected", reason };
      }
    }
  }
  await Promise.all(Array.from({ length: safeLimit }, run));
  return results;
}

export function getChunkComboInfo(entry, combo) {
  if (!entry || typeof entry !== "object") return { count: null, state: "malformed" };
  const explicitState = entry.coincidence_count_states?.[combo];
  const quality = countQuality(entry);
  if (explicitState !== undefined && explicitState !== "available") {
    const known = ["not_analyzed", "unavailable", "malformed", "unverified_calibration", "pending_calibration", "invalid_timing"];
    return {count: null, state: known.includes(explicitState) ? explicitState : "malformed"};
  }
  if (quality) return { count: null, state: quality };
  const map = entry.coincidence_counts;
  if (!map || typeof map !== "object" || Array.isArray(map)) {
    return { count: null, state: map === null || map === undefined ? "unavailable" : "malformed" };
  }
  const raw = Object.hasOwn(map, combo) ? map[combo] : undefined;
  if (typeof raw === "number" && Number.isSafeInteger(raw) && raw >= 0) {
    return { count: raw, state: "available" };
  }
  if (raw === null || raw === undefined) {
    return { count: null, state: "unavailable" };
  }
  return { count: null, state: "malformed" };
}

// An indexed per-combination state is authoritative. Partial-invalid quality is
// combination-specific: preserve its valid combinations, rather than rejecting all.
function countQuality(entry) {
  const quality = entry?.analysis?.timing_quality;
  if (["unverified", "unverified_calibration", "pending_calibration"].includes(quality)) return "unverified_calibration";
  if (["invalid", "invalid_timing"].includes(quality)) return "invalid_timing";
  return null;
}

export function getExclusiveInfo(entry, multiplicity) {
  const quality = countQuality(entry);
  if (quality) return {count: null, state: quality};
  const map = entry?.exclusive_multiplicity;
  if (map === undefined || map === null) return {count: null, state: "unavailable"};
  if (typeof map !== "object" || Array.isArray(map)) return {count: null, state: "malformed"};
  const raw = map[String(multiplicity)];
  if (raw === undefined || raw === null) return {count: null, state: "unavailable"};
  return Number.isSafeInteger(raw) && raw >= 0 ? {count: raw, state: "available"} : {count: null, state: "malformed"};
}

export function chunkProvenance(entry) {
  const an = entry?.analysis && typeof entry.analysis === "object" ? entry.analysis : null;
  const win = an && typeof an.coincidence_window_ns === "number" && Number.isFinite(an.coincidence_window_ns) && an.coincidence_window_ns > 0
    ? an.coincidence_window_ns : null;
  const mode = an && typeof an.coincidence_mode === "string" && an.coincidence_mode.trim()
    ? an.coincidence_mode.trim() : null;
  const baseline = an && typeof an.baseline_mode === "string" && an.baseline_mode.trim()
    ? an.baseline_mode.trim() : null;
  const baselineVal = baseline === "constant" && typeof an.baseline_value_adc === "number" && Number.isFinite(an.baseline_value_adc)
    ? an.baseline_value_adc : null;
  const version = an && typeof an.analyzer_version === "string" && an.analyzer_version.trim()
    ? an.analyzer_version.trim() : null;
  const chunkSec = an && typeof an.configured_chunk_size_seconds === "number" && Number.isFinite(an.configured_chunk_size_seconds) && an.configured_chunk_size_seconds > 0
    ? an.configured_chunk_size_seconds : null;
  const validChannels = an && Array.isArray(an.valid_channels)
    ? [...new Set(an.valid_channels.filter(c => ["A", "B", "C", "D"].includes(c)))].sort() : null;

  const revision = typeof an?.algorithm_revision === "string" ? an.algorithm_revision.trim() || null : null;
  const timing = typeof an?.timing_quality === "string" ? an.timing_quality.trim() || null : null;
  const isUnknown = win === null && mode === null && baseline === null && version === null && revision === null;
  const key = isUnknown && timing === null && chunkSec === null && validChannels === null
    ? "unknown"
    : JSON.stringify([win, mode, baseline, baselineVal, version, chunkSec, revision, timing, validChannels]);
  const parts = [];
  if (win !== null) parts.push(`±${win} ns`);
  if (mode) parts.push(mode);
  if (baseline) parts.push(baseline === "constant" && baselineVal !== null ? `${baseline}(${baselineVal})` : baseline);
  if (version) parts.push(version);
  if (revision) parts.push(revision);
  if (timing) parts.push(timing);
  if (validChannels) parts.push(validChannels.join("+"));
  if (chunkSec !== null) parts.push(`${chunkSec}s`);
  return {
    key,
    isUnknown,
    isIncomplete: [win, mode, baseline, version, revision, timing].some(value => value === null) || (baseline === "constant" && baselineVal === null),
    label: parts.length ? parts.join(" · ") : "Unknown",
    coincidence_window_ns: win,
    coincidence_mode: mode,
    baseline_mode: baseline,
    baseline_value_adc: baselineVal,
    analyzer_version: version,
    algorithm_revision: revision,
    timing_quality: timing,
    configured_chunk_size_seconds: chunkSec,
    valid_channels: validChannels,
  };
}

export function aggregatePeriod(rawChunks, range, options = {}) {
  const {
    configFilter = "all",
    selectedCombos = ["A-D"],
    matchMode = "any",
    showZero = false,
    minCount = 1,
    sortBy = "count_desc",
    bucketRange = null,
    seriesType = "inclusive",
    selectedMultiplicities = [2],
    showUnavailable = false,
  } = options;

  const validCombos = selectedCombos.filter(c => ALL_COMBOS.includes(c));
  const activeCombos = seriesType === "exclusive"
    ? selectedMultiplicities.filter(n => [2,3,4].includes(Number(n))).map(n => `exclusive:${n}`)
    : validCombos.length ? validCombos : ["A-D"];
  const safeMin = Math.max(0, Number.isFinite(Number(minCount)) ? Math.floor(Number(minCount)) : 0);

  // Deduplicate by chunk ID and restrict strictly to chunk measurement timestamp inside period.
  const seen = new Map();
  for (const entry of rawChunks || []) {
    if (!entry || typeof entry !== "object" || typeof entry.id !== "string") continue;
    if (!seen.has(entry.id) || (entry.storage === "current" && seen.get(entry.id).storage !== "current")) seen.set(entry.id, entry);
  }
  let invalidTimestampRecords = 0;
  const measured = [];
  for (const entry of seen.values()) {
    const timestampInfo = measurementTimestamp(entry), tsMs = timestampInfo.ms;
    if (!Number.isFinite(tsMs)) { invalidTimestampRecords++; continue; }
    if (!range?.valid || tsMs < range.startMs || tsMs > range.endMs) continue;
    measured.push({entry, tsMs, timestampInfo, prov:chunkProvenance(entry)});
  }
  const periodItems = measured.sort((a, b) => b.tsMs - a.tsMs || b.entry.id.localeCompare(a.entry.id));

  // Provenance / mixed-configuration inventory across the full selected period.
  const configMap = new Map();
  for (const item of periodItems) {
    const existing = configMap.get(item.prov.key);
    if (existing) existing.count += 1;
    else configMap.set(item.prov.key, { ...item.prov, count: 1 });
  }
  const configurations = [...configMap.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const isMixedConfig = configurations.length > 1;
  const hasUnknownConfig = configurations.some(c => c.isUnknown);

  // Apply explicit configuration filter when selected.
  const filteredItems = configFilter === "all"
    ? periodItems
    : periodItems.filter(item => item.prov.key === configFilter);

  const filteredConfigKeys = new Set(filteredItems.map(item => item.prov.key));
  const filteredMixedConfig = filteredConfigKeys.size > 1;
  const filteredUnknownConfig = filteredItems.some(item => item.prov.isUnknown);

  // Per-combination totals (computed independently per combination; NEVER summed across combinations).
  const comboStats = {};
  for (const combo of ALL_COMBOS) {
    comboStats[combo] = {
      combo,
      total: null,
      matchingChunks: 0,
      availableChunks: 0,
      unavailableChunks: 0,
      notAnalyzedChunks: 0,
      malformedChunks: 0,
      states: {},
    };
  }

  let chunksWithAnyAvailable = 0;
  let chunksFullyAvailable = 0;
  let chunksWithUnavailable = 0;
  let chunksWithMalformed = 0;

  for (const item of filteredItems) {
    let anyAvail = false;
    let allAvail = true;
    let anyUnavail = false;
    let anyMalformed = false;
    for (const combo of ALL_COMBOS) {
      const info = getChunkComboInfo(item.entry, combo);
      const st = comboStats[combo];
      if (info.state === "available") {
        anyAvail = true;
        st.availableChunks += 1;
        st.total = (st.total ?? 0) + info.count;
        if (info.count >= 1) st.matchingChunks += 1;
      } else {
        st.states[info.state] = (st.states[info.state] || 0) + 1;
        allAvail = false;
        if (info.state === "not_analyzed") {
          st.notAnalyzedChunks += 1;
        } else if (info.state === "malformed") {
          anyMalformed = true;
          anyUnavail = true;
          st.malformedChunks += 1;
          st.unavailableChunks += 1;
        } else {
          anyUnavail = true;
          st.unavailableChunks += 1;
        }
      }
    }
    if (anyAvail) chunksWithAnyAvailable += 1;
    if (allAvail) chunksFullyAvailable += 1;
    if (anyUnavail) chunksWithUnavailable += 1;
    if (anyMalformed) chunksWithMalformed += 1;
  }

  const exclusiveStats = {};
  for (const multiplicity of [2, 3, 4]) {
    const stat = {total: null, availableChunks: 0, unavailableChunks: 0, states: {}};
    for (const item of filteredItems) {
      const info = getExclusiveInfo(item.entry, multiplicity);
      if (info.state === "available") {
        stat.total = (stat.total ?? 0) + info.count;
        stat.availableChunks++;
      } else {
        stat.unavailableChunks++;
        stat.states[info.state] = (stat.states[info.state] || 0) + 1;
      }
    }
    exclusiveStats[multiplicity] = stat;
  }

  // Evaluate matching chunks and build display/CSV rows.
  const threshold = showZero ? safeMin : Math.max(1, safeMin);
  const matchesCombo = (info) => {
    if (info.state === "available") return info.count >= threshold;
    // When showing zero-event chunks with minCount == 0, surface unavailable/not_analyzed chunks explicitly.
    return Boolean(showUnavailable || (showZero && safeMin === 0));
  };

  const rows = [];
  const matchingChunkIds = new Set();
  for (const item of filteredItems) {
    if (bucketRange && (item.tsMs < bucketRange.startMs || item.tsMs > bucketRange.endMs)) continue;
    const evaluations = activeCombos.map(combo => ({ combo, info: seriesInfo(item.entry, combo) }));
    const chunkMatched = matchMode === "all"
      ? evaluations.every(ev => matchesCombo(ev.info))
      : evaluations.some(ev => matchesCombo(ev.info));
    if (!chunkMatched) continue;
    matchingChunkIds.add(item.entry.id);
    for (const ev of evaluations) {
      if (matchMode === "any" && activeCombos.length > 1 && !matchesCombo(ev.info)) continue;
      rows.push({
        chunkId: item.entry.id,
        entry: item.entry,
        tsMs: item.tsMs,
        timestamp: limaIsoFromMs(item.tsMs),
        sourceTimestamp: item.timestampInfo.sourceTimestamp,
        timestampSource: item.timestampInfo.source,
        timestampConflict: item.timestampInfo.conflict,
        publicationIdentity: publicationIdentity(item.entry),
        seriesType,
        multiplicity: seriesType === "exclusive" ? Number(ev.combo.split(":")[1]) : null,
        combination: ev.combo,
        count: ev.info.count,
        availability: ev.info.state,
        provenance: item.prov,
      });
    }
  }

  rows.sort((a, b) => {
    if (sortBy === "time_desc") {
      return b.tsMs - a.tsMs || a.combination.localeCompare(b.combination) || b.chunkId.localeCompare(a.chunkId);
    }
    if (sortBy === "time_asc") {
      return a.tsMs - b.tsMs || a.combination.localeCompare(b.combination) || a.chunkId.localeCompare(b.chunkId);
    }
    // count_desc: numeric counts descending, unavailable/null at bottom
    const ca = a.availability === "available" ? a.count : -1;
    const cb = b.availability === "available" ? b.count : -1;
    if (cb !== ca) return cb - ca;
    return b.tsMs - a.tsMs || a.combination.localeCompare(b.combination);
  });

  return {
    periodChunkCount: periodItems.length,
    invalidTimestampRecords,
    timestampConflicts: filteredItems.filter(item => item.timestampInfo.conflict).length,
    totalChunks: filteredItems.length,
    chunksWithAnyAvailable,
    chunksFullyAvailable,
    chunksIncomplete: filteredItems.length - chunksFullyAvailable,
    chunksWithUnavailable,
    chunksWithMalformed,
    latestTimestampMs: filteredItems.length ? filteredItems[0].tsMs : null,
    latestChunkId: filteredItems.length ? filteredItems[0].entry.id : null,
    configurations,
    isMixedConfig,
    hasUnknownConfig,
    filteredMixedConfig,
    filteredUnknownConfig,
    filteredItems,
    comboStats,
    exclusiveStats,
    matchingChunkCount: matchingChunkIds.size,
    rows,
  };
}

export function buildTimeSeries(filteredItems, combo, range, granularity = "auto", {failedDates=[]} = {}) {
  // Reuse canonical publication selection and measurement time if callers supply raw inventory items.
  const unique = new Map();
  for (const item of filteredItems || []) {
    const previous = unique.get(item.entry.id);
    if (!previous || (item.entry.storage === "current" && previous.entry.storage !== "current")) unique.set(item.entry.id, item);
  }
  const itemsAsc = [...unique.values()].filter(item => Number.isFinite(item.tsMs) && range?.valid && item.tsMs>=range.startMs && item.tsMs<=range.endMs)
    .sort((a,b) => a.tsMs-b.tsMs || a.entry.id.localeCompare(b.entry.id));
  const spanDays = range?.valid ? Math.max(1, (range.endMs-range.startMs)/86400000) : 1;
  const effective = granularity === "auto" ? (itemsAsc.length<=96 && spanDays<=3.1 ? "chunk" : spanDays<=7.5 ? "hour" : "day") : granularity;
  const points = [];
  if (effective === "chunk") {
    for (const item of itemsAsc) points.push(summarizeBucket("chunk",item.entry.id,limaIsoFromMs(item.tsMs).slice(5,19).replace("T"," "),item.tsMs,item.tsMs,[item],combo,failedDates));
  } else if (effective === "day") {
    const byDay = new Map(enumerateIsoDates(range?.startDate,range?.endDate).map(d=>[d,[]]));
    for (const item of itemsAsc) byDay.get(limaDateString(new Date(item.tsMs)))?.push(item);
    for (const [date,list] of byDay) {
      const start=Date.parse(`${date}T00:00:00.000${LIMA_OFFSET}`);
      points.push(summarizeBucket("day",date,date.slice(5),start,start+86399999,list,combo,failedDates));
    }
  } else if (effective === "hour" && range?.valid) {
    const start = Math.floor((range.startMs-5*3600000)/3600000)*3600000+5*3600000;
    const byHour = new Map();
    // A validated 90-day custom period has at most 2161 intersecting hour buckets.
    for (let h=start;h<=range.endMs;h+=3600000) byHour.set(h,[]);
    for (const item of itemsAsc) {
      const h=Math.floor((item.tsMs-5*3600000)/3600000)*3600000+5*3600000;
      byHour.get(h)?.push(item);
    }
    for (const [h,list] of byHour) {
      const iso=limaIsoFromMs(h);
      points.push(summarizeBucket("hour",iso,`${iso.slice(5,10)} ${iso.slice(11,16)}`,h,h+3599999,list,combo,failedDates));
    }
  }
  const valid = points.filter(p=>p.value!==null);
  return {granularity:effective, combo, points, maxVal:valid.reduce((m,p)=>Math.max(m,p.value),0),
    total:valid.length ? valid.reduce((sum,p)=>sum+p.value,0) : null,
    mean:valid.length ? valid.reduce((sum,p)=>sum+p.value,0)/valid.length : null,
    validBuckets:valid.length, availableChunks:points.reduce((sum,p)=>sum+p.availableCount,0),
    unavailableChunks:points.reduce((sum,p)=>sum+p.unavailableCount,0),
    partial:points.some(p=>p.unavailableCount>0 || p.archiveUnavailable)};
}
function summarizeBucket(kind,key,label,startMs,endMs,items,combo,failedDates=[]) {
  let sum=0, avail=0;
  const states={};
  const configs=new Map();
  for (const item of items) {
    const info=seriesInfo(item.entry,combo);
    if (info.state === "available") {avail++;sum+=info.count;}
    else states[info.state]=(states[info.state]||0)+1;
    const prov=item.prov || chunkProvenance(item.entry);
    configs.set(prov.key,prov);
  }
  const archiveUnavailable=failedDates.includes(limaDateString(new Date(startMs)));
  const unavail=items.length-avail;
  return {kind,key,label,startMs,endMs,chunkId:kind === "chunk" ? items[0]?.entry.id : null,
    entry:kind === "chunk" ? items[0]?.entry : null,
    chunkCount:items.length, availableCount:avail, unavailableCount:unavail,
    value:avail ? sum : null,
    status:!items.length ? (archiveUnavailable ? "archive_unavailable" : "no_data") : !avail ? "unavailable" : unavail || archiveUnavailable ? "partial" : "available",
    states, archiveUnavailable, configurations:[...configs.values()],
    timestampConflict:items.some(item=>item.timestampInfo?.conflict),
    publicationIdentity:kind === "chunk" ? publicationIdentity(items[0]?.entry) : ""};
}

function csvCell(value) {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

export function buildCoincidenceCsv(rows) {
  const header = [
    "chunk_id",
    "timestamp",
    "combination",
    "coincidence_count",
    "count_availability",
    "coincidence_window_ns",
    "coincidence_mode",
    "analyzer_version",
  ].join(",");
  const lines = [header];
  for (const row of rows || []) {
    const prov = row.provenance || {};
    lines.push([
      csvCell(row.chunkId),
      csvCell(row.timestamp),
      csvCell(row.combination),
      csvCell(row.availability === "available" ? row.count : ""),
      csvCell(row.availability),
      csvCell(prov.coincidence_window_ns ?? ""),
      csvCell(prov.coincidence_mode ?? ""),
      csvCell(prov.analyzer_version ?? ""),
    ].join(","));
  }
  return lines.join("\n") + "\n";
}

// Versioned scientific exports are separate from the original eight-column CSV.
export const TIME_ASSIGNMENT_POLICY = "full_chunk_by_measurement_start_America/Lima";
function writeCsv(header, rows) {
  return [header.join(","),...rows.map(row=>row.map(csvCell).join(","))].join("\n")+"\n";
}
function configExport(configurations) {
  const list=configurations || [];
  const single=list.length===1 ? list[0] : {};
  return [single.algorithm_revision,single.analyzer_version,single.coincidence_window_ns,single.coincidence_mode,
    single.baseline_mode,single.baseline_value_adc,single.timing_quality,
    list.length>1 ? "mixed_exploratory" : list.some(c=>c.isUnknown || c.isIncomplete) ? "unknown_or_incomplete" : list.length ? "single" : "unavailable",
    JSON.stringify(list.map(c=>c.key)),JSON.stringify(list)];
}
const SCIENCE_COLUMNS=["algorithm_revision","analyzer_version","coincidence_window_ns","coincidence_mode","baseline_mode","baseline_value_adc","timing_quality","configuration_status","configuration_keys","configuration_provenance"];
export function buildChunkRecordsCsv(rows,{failedDates=[]}={}) {
  const header=["schema_version","measurement_timestamp_lima","source_timestamp","timestamp_source","timestamp_id_conflict","timezone","chunk_id","publication_identity","storage","commit","manifest","series_type","combination","multiplicity","coincidence_count","count_availability","valid_contributing_chunks","unavailable_contributing_chunks",...SCIENCE_COLUMNS,"time_assignment_policy","metric","archive_query_partial","failed_archive_dates"];
  return writeCsv(header,(rows || []).map(row=>[2,limaIsoFromMs(row.tsMs),row.sourceTimestamp,row.timestampSource,Boolean(row.timestampConflict),LIMA_TZ,
    row.chunkId,row.publicationIdentity || publicationIdentity(row.entry),row.entry?.storage,row.entry?.commit,row.entry?.manifest,
    row.seriesType || "inclusive",row.seriesType==="exclusive" ? "" : row.combination,row.multiplicity,
    row.availability==="available" ? row.count : "",row.availability,row.availability==="available"?1:0,row.availability==="available"?0:1,
    ...configExport([row.provenance]),TIME_ASSIGNMENT_POLICY,"counts",failedDates.length>0,failedDates.join(";")]));
}
export function buildTimeSeriesCsv(seriesList,{range,failedDates=[]}={}) {
  const header=["schema_version","series_type","combination","multiplicity","resolution","bucket_start_lima","bucket_end_lima","timezone","chunk_id","publication_identity","coincidence_count","count_availability","count_state_breakdown","published_chunks","valid_contributing_chunks","unavailable_contributing_chunks","partial_coverage","archive_unavailable","range_clipped",...SCIENCE_COLUMNS,"query_start_lima","query_end_lima","time_assignment_policy","metric","archive_query_partial","failed_archive_dates"];
  const rows=[];
  for (const series of seriesList || []) for (const point of series.points) {
    const exclusive=/^exclusive:[234]$/.test(series.combo);
    rows.push([2,exclusive?"exclusive":"inclusive",exclusive?"":series.combo,exclusive?series.combo.split(":")[1]:"",series.granularity,
      limaIsoFromMs(point.startMs),limaIsoFromMs(point.endMs),LIMA_TZ,point.chunkId,point.publicationIdentity,
      point.value,point.status,JSON.stringify(point.states),point.chunkCount,point.availableCount,point.unavailableCount,point.status==="partial",point.archiveUnavailable,
      Boolean(range?.valid&&(point.startMs<range.startMs||point.endMs>range.endMs)),...configExport(point.configurations),
      range?.valid?limaIsoFromMs(range.startMs):"",range?.valid?limaIsoFromMs(range.endMs):"",TIME_ASSIGNMENT_POLICY,"counts",failedDates.length>0,failedDates.join(";")]);
  }
  return writeCsv(header,rows);
}
