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

export function parseChunkTimestampMs(entry) {
  if (!entry || typeof entry !== "object") return NaN;
  if (typeof entry.timestamp === "string" && entry.timestamp.trim()) {
    const parsed = Date.parse(entry.timestamp);
    if (Number.isFinite(parsed)) return parsed;
  }
  const parts = /^(\d{2})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})$/.exec(entry.id || "");
  if (!parts) return NaN;
  const [, yy, mm, dd, hh, mi, ss] = parts;
  const iso = `20${yy}-${mm}-${dd}T${hh}:${mi}:${ss}${LIMA_OFFSET}`;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : NaN;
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
  } = options;

  const validCombos = selectedCombos.filter(c => ALL_COMBOS.includes(c));
  const activeCombos = validCombos.length ? validCombos : ["A-D"];
  const safeMin = Math.max(0, Number.isFinite(Number(minCount)) ? Math.floor(Number(minCount)) : 0);

  // Deduplicate by chunk ID and restrict strictly to chunk measurement timestamp inside period.
  const seen = new Map();
  for (const entry of rawChunks || []) {
    if (!entry || typeof entry !== "object" || typeof entry.id !== "string") continue;
    const tsMs = parseChunkTimestampMs(entry);
    if (!Number.isFinite(tsMs)) continue;
    if (range?.valid && (tsMs < range.startMs || tsMs > range.endMs)) continue;
    // The current indexed publication supersedes a historical storage reference
    // for the same chunk; references never represent additional observations.
    if (!seen.has(entry.id) || (entry.storage === "current" && seen.get(entry.id).entry.storage !== "current")) {
      seen.set(entry.id, { entry, tsMs, prov: chunkProvenance(entry) });
    }
  }
  const periodItems = [...seen.values()].sort((a, b) => b.tsMs - a.tsMs || b.entry.id.localeCompare(a.entry.id));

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
    return Boolean(showZero && safeMin === 0);
  };

  const rows = [];
  const matchingChunkIds = new Set();
  for (const item of filteredItems) {
    if (bucketRange && (item.tsMs < bucketRange.startMs || item.tsMs > bucketRange.endMs)) continue;
    const evaluations = activeCombos.map(combo => ({ combo, info: getChunkComboInfo(item.entry, combo) }));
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
        timestamp: item.entry.timestamp || limaIsoFromMs(item.tsMs),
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

export function buildTimeSeries(filteredItems, combo, range, granularity = "auto") {
  const itemsAsc = [...(filteredItems || [])].sort((a, b) => a.tsMs - b.tsMs || a.entry.id.localeCompare(b.entry.id));
  const spanDays = range?.valid ? Math.max(1, (range.endMs - range.startMs) / 86400000) : 1;
  let effective = granularity;
  if (effective === "auto") {
    if (itemsAsc.length <= 96 && spanDays <= 3.1) effective = "chunk";
    else if (spanDays <= 7.5) effective = "hour";
    else effective = "day";
  }

  if (effective === "chunk") {
    const points = itemsAsc.map(item => {
      const info = getChunkComboInfo(item.entry, combo);
      return {
        kind: "chunk",
        key: item.entry.id,
        label: limaIsoFromMs(item.tsMs).slice(5, 16).replace("T", " "),
        startMs: item.tsMs,
        endMs: item.tsMs,
        chunkId: item.entry.id,
        entry: item.entry,
        chunkCount: 1,
        availableCount: info.state === "available" ? 1 : 0,
        unavailableCount: info.state === "available" ? 0 : 1,
        value: info.state === "available" ? info.count : null,
        status: info.state === "available" ? "available" : info.state,
      };
    });
    const maxVal = points.reduce((m, p) => (p.value !== null && p.value > m ? p.value : m), 0);
    return { granularity: "chunk", combo, points, maxVal };
  }

  if (effective === "day") {
    const dates = range?.valid ? enumerateIsoDates(range.startDate, range.endDate) : [];
    const byDay = new Map(dates.map(d => [d, []]));
    for (const item of itemsAsc) {
      const d = limaDateString(new Date(item.tsMs));
      if (!byDay.has(d)) byDay.set(d, []);
      byDay.get(d).push(item);
    }
    const points = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, list]) => {
      const startMs = Date.parse(`${date}T00:00:00.000${LIMA_OFFSET}`);
      const endMs = Date.parse(`${date}T23:59:59.999${LIMA_OFFSET}`);
      return summarizeBucket("day", date, date.slice(5), startMs, endMs, list, combo);
    });
    const maxVal = points.reduce((m, p) => (p.value !== null && p.value > m ? p.value : m), 0);
    return { granularity: "day", combo, points, maxVal };
  }

  // Hourly aggregation aligned to America/Lima clock hours.
  const startFloor = range?.valid
    ? Math.floor((range.startMs - 5 * 3600000) / 3600000) * 3600000 + 5 * 3600000
    : (itemsAsc[0]?.tsMs ?? Date.now());
  const endCeil = range?.valid ? range.endMs : (itemsAsc.at(-1)?.tsMs ?? startFloor);
  const buckets = new Map();
  for (let h = startFloor; h <= endCeil && buckets.size < 400; h += 3600000) {
    buckets.set(h, []);
  }
  for (const item of itemsAsc) {
    const h = Math.floor((item.tsMs - 5 * 3600000) / 3600000) * 3600000 + 5 * 3600000;
    if (!buckets.has(h)) buckets.set(h, []);
    buckets.get(h).push(item);
  }
  const points = [...buckets.entries()].sort(([a], [b]) => a - b).map(([h, list]) => {
    const iso = limaIsoFromMs(h);
    return summarizeBucket("hour", iso, `${iso.slice(5, 10)} ${iso.slice(11, 13)}h`, h, h + 3599999, list, combo);
  });
  const maxVal = points.reduce((m, p) => (p.value !== null && p.value > m ? p.value : m), 0);
  return { granularity: "hour", combo, points, maxVal };
}

function summarizeBucket(kind, key, label, startMs, endMs, items, combo) {
  if (!items.length) {
    return {
      kind, key, label, startMs, endMs, chunkId: null, entry: null,
      chunkCount: 0, availableCount: 0, unavailableCount: 0, value: null, status: "no_data",
    };
  }
  let sum = 0;
  let avail = 0;
  let unavail = 0;
  for (const item of items) {
    const info = getChunkComboInfo(item.entry, combo);
    if (info.state === "available") {
      avail += 1;
      sum += info.count;
    } else {
      unavail += 1;
    }
  }
  const status = avail === 0 ? "unavailable" : unavail > 0 ? "partial" : "available";
  return {
    kind, key, label, startMs, endMs,
    chunkId: items.length === 1 ? items[0].entry.id : null,
    entry: items.length === 1 ? items[0].entry : null,
    chunkCount: items.length,
    availableCount: avail,
    unavailableCount: unavail,
    value: avail > 0 ? sum : null,
    status,
  };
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
