/* All dashboard UI copy lives here, including dynamic labels and accessibility text. */
const i18n = {
EN: {
  desktopNotice: "Optimized for desktop viewing.",
  detailsLabel: "Details", advancedStatistics: "Advanced statistics", exclusiveEvents: "Exclusive events", scientificDetails: "Scientific details",
  coincExclusiveShortNote: "Non-overlapping events classified separately by total detector multiplicity (independent of the combination counts above).",
  coincSelectHint: "Select a combination to inspect its chart and matching chunks.",
  coincUnavailableSummary: "Coincidence totals are unavailable for this dataset.",
  coincPublishedShort: "{count} published chunks", coincUsableShort: "{avail} usable", coincUsableZeroShort: "0 usable counts", coincIncompleteShort: "{incomplete} incomplete",
  exportData: "Export", exportAvailability: "Legacy CSV supports inclusive series only. Chunk records follow table filters; chart data includes every selected bucket.",
  aggregationPolicy: "Aggregation policy", availabilityGuide: "Availability and chart scope", coincTableTitleLabel: "Matching chunk records",
  metricTotal: "Total", metricMaximum: "Maximum", metricMean: "Mean / valid bucket", metricCoverage: "Chunk coverage", validBucketCount: "{n} valid buckets · {unit}",
  metricCoverageDetail: "{available} usable · {unavailable} unavailable",
  legendZero: "Confirmed zero", legendMissing: "No records", legendUnavailable: "Unavailable", legendTiming: "Invalid timing", legendCalibration: "Calibration unverified", legendPartial: "Partial",
  statisticalSeries: "Statistical series", statisticalMetric: "Metric", coincidenceCounts: "Coincidence counts", timeResolution: "Time resolution",
  exclusiveTwo: "Exclusive 2-fold", exclusiveThree: "Exclusive 3-fold", exclusiveFour: "Exclusive 4-fold",
  rateUnavailable: "Rate unavailable", rateUnavailableReason: "Authoritative combination-specific valid-exposure intervals are not indexed. Rate is unavailable; nominal acquisition duration is not valid exposure.",
  exportChunkRecords: "Export chunk records", exportChartData: "Export chart data", legacyInclusiveCsv: "Legacy CSV format",
  showUnavailableRecords: "Show unavailable records", inspectDataset: "Inspect dataset",
  exclusivePlotNote: "No exclusive-specific plot is assumed. Inspection opens the selected dataset summary where published.",
  chartScopeNote: "Chart/statistics cover all eligible indexed chunks. Table filters do not change chart totals. Dense charts scroll; window controls expose every bucket.",
  chartAvailabilityKey: "0: confirmed zero · ×: no indexed records · ?: unavailable · T: invalid timing · C: unverified calibration · dashed outline: partial. Missing records do not confirm detector downtime.",
  noIndexedRecords: "No indexed records", archiveDataUnavailable: "Archive data unavailable",
  chartStatistics: "{series}: total {total} · maximum {max} · mean {mean} per valid {unit} bucket · valid buckets {buckets} · usable chunks {avail}, unavailable {unavail}",
  previousChartWindow: "Previous chart window", nextChartWindow: "Next chart window", chartWindow: "Buckets {first}–{last} of {total}",
  timestampWarning: "{conflicts} measurement timestamps conflict with chunk IDs; indexed timestamps take priority. {invalid} invalid timestamp records excluded. Detailed CSV preserves source fields.",
  timestampIdConflict: "ID/time discrepancy", sourceMeasurementTime: "Source measurement timestamp",
  chartPointDetail: "{time} · {series} · count {count} · valid {avail}/{total} chunks · unavailable {unavail} · {quality}",
  clearTimeFilter: "Clear time filter", chartTimePolicy: "America/Lima · full chunks assigned by measurement start",
  experimentOverview: "Experiment overview", acquisitionStatus: "Acquisition status", overviewDetectors: "Detector status",
  latestAnalyzed: "Latest analyzed dataset", todayCoincidences: "Today's coincidences",
  openLatestAnalysis: "Open latest analysis", viewTodaySummary: "View today's summary",
  telemetryFresh: "Telemetry fresh", telemetryStale: "Telemetry outdated", telemetryUnavailable: "Telemetry unavailable",
  telemetryTimestamp: "Last update: {time}", lastConfirmed: "Last reported acquisition: {state}",
  detectorTelemetryScope: "Reported channel states; coincidence counts and temperature do not determine detector health.",
  publicationTime: "Publication time", analysisCompleted: "Analysis completed", overviewVerified: "Verified", overviewUnverified: "Unverified", overviewInvalid: "Invalid",
  overviewInclusiveNote: "Inclusive combinations overlap; do not sum them as unique physical events. Exclusive multiplicities are recorded independently.",
  overviewTemperatureScope: "Published sensor series at recorded timestamps (America/Lima), independent of the selected analysis dataset. The latest reading is not proof of a live sensor.",
  temperatureReadingTime: "Last published reading: {time}", overviewArchiveChecked: "Archive index fetched: {time}",
  overviewArchiveUnknown: "Archive freshness unavailable", overviewTodayDate: "{date} · America/Lima",
  overviewArchiveError: "Today's archive index is unavailable. Automatic checks retry within 2 minutes; open today's summary to refresh explicitly.",
  overviewNoObservedDataset: "Observed acquisition dataset is not specified in this telemetry.", overviewPartialTiming: "Partially invalid timing",
  dataset: "Dataset", datasetSource: "Dataset source", analysisControls: "Chunk analysis controls",
  latestChunk: "Latest chunk", recentChunks: "Recent chunks", selectDate: "Select date",
  followingLatest: "Follows the most recently published analyzed dataset.", recentWindow: "Published analyzed chunks in the existing 24-hour history window. Your selection stays fixed.",
  analysisMode: "Analysis mode", detectorAnalysis: "Detector analysis", detectorCombination: "Detector combination",
  visualization: "Visualization", showLayout: "Show detector layout", scientificMetadata: "Scientific metadata",
  viewDailySummary: "View daily coincidence summary", selectedCombination: "Selected combination: {panels} · {kind}",
  datasetSummaryScope: "Summary of the selected published dataset and its documented analysis window. Some publications combine independently analyzed chunks. This is separate from the Daily/Period Coincidence Summary.",
  plotSizeNote: "Embedded files may have fixed dimensions. Open the full plot for more space.",
  chunkId: "Chunk ID", measurementTime: "Measurement start (America/Lima)", nominalDuration: "Configured acquisition duration (s)", measuredDuration: "Actual measured duration (s)",
  algorithmRevision: "Scientific algorithm revision", analyzerVersion: "Analyzer version", coincidenceWindow: "Coincidence window (±ns)", timingQuality: "Timing quality", calibrationStatus: "Calibration status", availableChannels: "Available detector channels",
  revisionUnknown: "Scientific revision not recorded; corrected scientific status is unverified.", legacyResult: "Legacy analysis", recordedRevision: "Recorded scientific revision: {revision}",
  resultCount: "Published count: {count}", resultZero: "Published count: 0 (valid zero)", resultUnavailable: "Scientific result unavailable", resultReady: "Published plot available", publication: "Publication", baselineSettings: "Baseline settings",
  coincDaily: "Daily", coincPeriod: "Period", coincSummaryMode: "Summary mode",
  coincDate: "Lima date", coincPrevDay: "Previous day", coincNextDay: "Next day",
  coincInclusive: "Inclusive coincidences", coincExclusive: "Exclusive multiplicity",
  coincExclusiveFold: "Exclusive {n}-fold events",
  coincExclusiveNote: "Separate indexed event multiplicities; never derived by subtracting inclusive counts. Missing values remain unavailable.",
  coincCoverage: "Data coverage", coincPublished: "Published analyzed chunks",
  coincPartialTotal: "Partial total", coincMixedTotal: "Mixed configurations · exploratory total",
  coincUnknownTotal: "Unknown / incomplete provenance",
  coincNoIndexedCounts: "Published chunks exist, but indexed coincidence counts are unavailable. Totals cannot be recovered from the archive index; missing values are not zero.",
  coincPartialCounts: "Only available counts contribute. Coverage is partial; totals do not represent all published chunks.",
  coincPublishedDate: "Published archive entries: {count}", coincNoPublishedDate: "No published archive entries for this date.",
  coincUnverified: "Unverified calibration", coincInvalidTiming: "Invalid timing",
  coincCoverageCounts: "{avail}/{total} chunks with usable counts · {incomplete} incomplete",
  coincCoverageConfig: "Scientific configuration: {config}",
  coincFilterAbsent: "Selected configuration (no matching chunks)", coincFiltered: "{count} in selected configuration",
  overviewPage: "Overview", analysisPage: "Chunk Analysis", primaryNavigation: "Primary navigation", latestAnalysis: "Latest chunk analysis",
  archiveVersion: "Analysis version",
  archiveAnalyzer: "TAMBO-4 Analyzer",
  archiveLegacy: "Original Monitor",
  lastDay: "Last 24h",
  calendar: "Calendar",
  archiveDate: "Measurement date (Lima)",
  archiveAvailable: "Dates with data",
  archiveChunk: "Choose a chunk",
  archiveChoose: "Choose a measurement date",
  archiveCount: "{count} chunks",
  archiveEmpty: "No data for this date",
  archiveInvalid: "Choose a valid past or current date",
  archiveLoading: "Archive loading…",
  archiveFailed: "Archive unavailable. Retry the selection.",
  liveDetector: "Current detector status",
  archiveMeasurement: "Archived measurement",
  title: "", pageTitle: "TAMBO-4 monitoring", subtitle: "Experiment monitoring",
  eyebrow: "TAMBO-4 MONITORING", instrument: "Four panels. One experiment.",
  channelStatus: "Channel status", temperature: "Temperature", setup: "TAMBO-4 setup",
  selectInstructions: "Select panels to explore individual signals or coincidences.",
  selectedPanels: "Selected panels", selectAll: "Select all", clearAll: "Clear all",
  selectionHelp: "Combine any of the four panels to inspect a coincidence set.",
  arrayView: "Detector array", schematic: "Placeholder · positions are approximate",
  satelliteCaption: "TAMBO-4 detector positions", logoAlt: "TAMBO-4 logo",
  satelliteAlt: "TAMBO-4 satellite map", placeholderAlt: "Placeholder diagram of the four-panel setup",
  analysisWorkspace: "Analysis workspace", openPlot: "Open plot", latest: "Latest",
  history: "History (Last 24h)", retention: "24-hour dataset window", footer: "TAMBO-4 / Experiment monitoring",
  celsius: "°C", lastReading: "Last reading", mock: "Mock data", sensorData: "Sensor data",
  temperatureError: "Sensor unavailable", temperatureEmpty: "Waiting for temperature readings",
  selectedDataset: "Selected: {id}", selectedPeriodEmpty: "No temperature readings in the selected period",
  temperaturePeriod: "24-hour temperature series", mockCaption: "Illustrative readings · sensor not connected",
  mockSensor: "Demo sensor", pt100: "PT100", allPanels: "All four panels", panel: "Panel {panel}", panels: "Panels {panels}",
  selectPanel: "Select panel {panel}", single: "Single-panel analysis", coincidence: "{count}-panel coincidence",
  noSelection: "No panels selected", noSelectionDescription: "Choose one or more panels on the setup map to view their plots.",
  plots: "Plots", noPlots: "No plots available", waitingTitle: "Waiting for the next dataset",
  waitingDescription: "Completed datasets will appear here after the receiver creates a newer timestamped directory.",
  noSetTitle: "This panel set is unavailable", noSetDescription: "The selected dataset has missing or unusable panel data.",
  missingPlotTitle: "Plot unavailable for this dataset", missingPlotDescription: "Your plot selection is preserved. Choose another plot or dataset to continue.",
  loadingTitle: "Loading plot", loadingDescription: "Opening the selected analysis result.",
  failedTitle: "Could not load this plot", failedDescription: "The file may still be publishing. Try selecting it again or wait for the next refresh.",
  noHistory: "No analyzed datasets in the last 24 hours.", noDataset: "No analyzed dataset",
  historyExpired: "This dataset has left the 24-hour window. Select another timestamp or Latest.",
  missingHistory: "Dataset no longer available", statusWaiting: "Waiting for acquisition data",
  statusObserved: "Observed {id} · newest dataset held", statusLatest: "Latest analyzed: {id}",
  autoRefresh: "Auto-refresh · {seconds}s", connectionError: "Update unavailable · retrying",
  lastUpdated: "Published {time}", notPublished: "Awaiting first publication", scrollLeft: "Scroll plot tabs left",
  scrollRight: "Scroll plot tabs right", plotFrame: "Analysis plot for {panels}",
  useDarkMode: "Switch to dark mode", useLightMode: "Switch to light mode",
  language: "Language",
  running: "Running", waiting: "Waiting", stopping: "Stopping", stopped: "Stopped", error: "Error", unknown: "Unknown",
  availablePlots: "{count} available plots",
  summaryView: "Dataset summary", chunkMerged: "Chunk-wide coincidence plots", unprocessedSet: "This combination was not analyzed for this dataset.",
  coincidenceSummary: "Coincidence Summary",
  coincTitle: "Coincidence summary & event search",
  coincPeriodLabel: "Period selection",
  coincToday: "Today",
  coincYesterday: "Yesterday",
  coincLast24h: "Last 24h",
  coincLast7d: "Last 7 days",
  coincCustom: "Custom",
  coincStartDate: "Start",
  coincEndDate: "End",
  coincApply: "Apply",
  coincRefresh: "Refresh",
  coincConfigFilter: "Configuration",
  coincConfigAll: "All configurations ({count})",
  coincConfigUnknown: "Unknown provenance",
  coincPeriodRolling: "Rolling 24h (America/Lima)",
  coincPeriodCalendar: "Calendar range (America/Lima)",
  coincStatPeriod: "Selected period",
  coincStatAnalyzed: "Analyzed chunks",
  coincStatAvailable: "With coincidence counts",
  coincStatIncomplete: "Unavailable / incomplete",
  coincStatConfig: "Analysis configuration",
  coincStatLatest: "Latest measurement",
  coincMixedBadge: "Mixed ({count})",
  coincSingleConfig: "Uniform",
  coincMixedWarning: "Mixed analysis configurations detected in this period ({configs}). Use the Configuration filter to avoid combining incompatible settings.",
  coincUnknownWarning: "Some chunks in this period lack analysis provenance metadata (analyzer version / window / mode).",
  coincBoundaryNote: "Chunks are matched by chunk start measurement time (America/Lima). Boundary-overlapping chunks reflect full chunk totals, not event-level time slicing.",
  coincComboHeading: "Coincidence totals by combination",
  coincNonExclusiveNote: "Counts are evaluated independently per combination (coincidence_mode). Combinations overlap and are NOT mutually exclusive — do not sum across combinations as unique physical events.",
  coincGroupDouble: "Double coincidences",
  coincGroupTriple: "Triple coincidences",
  coincGroupQuadruple: "Quadruple coincidence",
  coincMultiSelect: "Multi-select",
  coincMatchRule: "Match",
  coincMatchAny: "ANY selected",
  coincMatchAll: "ALL selected",
  coincChunksHit: "{count} chunks",
  coincAvailCov: "{avail}/{total} avail",
  coincUnavailCov: "{unavail} unavail",
  coincNotAnalyzedCov: "{na} not analyzed",
  coincChartTitle: "Coincidences over time · {combo}",
  coincChartSubChunk: "Per-chunk counts · click a bar to open its plots",
  coincChartSubBucket: "Aggregated {unit} counts · gaps indicate no analyzed chunks (not zero) · click a bar to filter table",
  coincUnitHour: "hourly",
  coincUnitDay: "daily",
  coincGranularity: "View",
  coincGranAuto: "Auto",
  coincGranChunk: "Chunk",
  coincGranHour: "Hourly",
  coincGranDay: "Daily",
  coincClearBucket: "Clear time filter",
  coincChartAria: "Coincidence count distribution over time",
  coincChartEmpty: "No analyzed chunks in the selected period.",
  coincTableTitle: "Matching chunks ({chunks} chunks · {rows} rows)",
  coincTableSubSingle: "Showing combination {combo}",
  coincTableSubMulti: "Showing {combos} ({rule} rule)",
  coincShowZero: "Show zero-event chunks",
  coincMinCount: "Min",
  coincSortBy: "Sort",
  coincSortCount: "Count (high → low)",
  coincSortNewest: "Time (newest)",
  coincSortOldest: "Time (oldest)",
  coincExportCsv: "Export CSV",
  coincColTime: "Measurement time (Lima)",
  coincColChunk: "Chunk ID",
  coincColCombo: "Combination",
  coincColEvents: "Events",
  coincColConfig: "Configuration",
  coincColAction: "Plots",
  coincOpenPlot: "Open plot",
  coincArchiveBadge: "Archive",
  coincStateUnavailable: "Unavailable",
  coincStateNotAnalyzed: "Not analyzed",
  coincStateMalformed: "Malformed",
  coincLoading: "Loading archive index files for the selected period…",
  coincFailed: "Could not load archive index files. Click Refresh to retry.",
  coincPartial: "Partially loaded: failed to fetch {count} daily index file(s) ({dates}). Showing available days.",
  coincInvalidRange: "Choose valid start and end dates (start ≤ end ≤ today in America/Lima).",
  coincRangeTooLarge: "Custom range is limited to 90 days to avoid excessive requests.",
  coincEmptyNoChunks: "No analyzed chunks found in this period.",
  coincEmptyZeroEvents: "Analyzed chunks exist in this period ({count}), but none matched the active coincidence filter (all confirmed 0 or below minimum). Enable 'Show zero-event chunks' to inspect them.",
  coincNoDataGap: "No analyzed chunks",
  coincBucketFiltered: "Filtered to {label}",
  staleStatus: "Telemetry stale · last reported {state} ({time})",
  statusStoppedFresh: "Acquisition stopped · confirmed {time}",
  statusStoppedOld: "Last confirmed stopped ({time}) · current state unconfirmed",
  statusStopping: "Graceful shutdown in progress · {time}",
  statusError: "Acquisition error detected · {time}",
  statusUnknownMissing: "Status unavailable · telemetry missing or unreadable",
  statusUnknownMalformed: "Status unknown · malformed or invalid telemetry",
  statusUnknownClockSkew: "Status unknown · invalid observation timestamp",
  lastObservedAt: "Observed {time}",
  plotNames: {
    coincidence_totals: "Coincidence totals", coincidences_by_chunk: "Coincidences by chunk",
    event_counts_time: "Event counts over time", coincidence_time: "Coincidence counts over time", baseline: "Baseline estimation",
    adc_peak: "ADC peak", charge: "Charge distribution", waveforms: "Waveforms", time_difference: "Time difference",
    "04_baseline_estimation": "Baseline", "05_plot_coincidences": "Coincident pulses",
    "08_adc_peak_histogram": "ADC peak", "09_charge_calculation": "Charge calculation",
    "10_charge_histogram": "Charge histogram", "10_charge_histogram_individual": "Individual charge",
    "11_plot_random_samples": "Pulse samples", "12_pulse_duration_histogram": "Pulse duration",
    "16_multipulse_visualizer": "Multi-pulse events", "16_plot_pulse_rates": "Pulse rate",
    "17_inter_pulse_time_difference": "Inter-pulse timing", "17_coincidence_time_difference": "Coincidence timing"
  },
  details: {
    receiving_data: "Active acquisition confirmed", awaiting_data: "Waiting for acquisition data",
    awaiting_connection: "Waiting for channel connection", connected_awaiting_sync: "Connected; awaiting synchronized start",
    awaiting_first_frames: "Connected; awaiting first data frames", no_recent_data: "No recent channel data received",
    chunk_rollover: "Active acquisition across chunk rollover",
    shutdown_in_progress: "Graceful shutdown in progress", acquisition_stopped: "Acquisition stopped normally",
    channel_finished: "Channel acquisition finished", channel_not_configured: "Channel disabled in configuration",
    channel_communication_error: "Channel communication error", channel_connection_closed: "Channel connection closed unexpectedly",
    receiver_terminated_unexpectedly: "Receiver terminated unexpectedly",
    supervisor_unavailable: "Supervisor unavailable; state unconfirmed", invalid_runtime_state: "Local runtime metadata unreadable",
    unsupported_status: "Unsupported backend status value", stale_telemetry: "Telemetry stale; live status unconfirmed",
    missing_data: "No panel file", empty_data: "Empty panel file", incomplete_record: "Incomplete binary record",
    insufficient_baseline: "Insufficient baseline samples", no_usable_pulses: "No pulses pass the sample cut",
    analysis_failed: "Analysis failed; retry pending"
  }
},
KO: {
  desktopNotice: "데스크톱 환경에 최적화되어 있습니다.",
  detailsLabel: "상세 정보", advancedStatistics: "고급 통계", exclusiveEvents: "배타적 이벤트", scientificDetails: "과학적 세부 정보",
  coincExclusiveShortNote: "전체 검출기 다중도별로 중복 없이 별도 분류된 이벤트 수입니다(위의 조합별 집계와는 독립적입니다).",
  coincSelectHint: "조합을 선택하면 해당 시간 추이 차트와 청크 목록을 확인할 수 있습니다.",
  coincUnavailableSummary: "이 데이터셋에서는 동시사건 합계를 표시할 수 없습니다.",
  coincPublishedShort: "게시된 청크 {count}개", coincUsableShort: "{avail}개 집계 가능", coincUsableZeroShort: "집계 가능 0건", coincIncompleteShort: "{incomplete}개 불완전",
  exportData: "내보내기", exportAvailability: "기존 CSV는 포함 계열만 지원합니다. 청크 기록은 표 필터를 따르며 차트 데이터에는 선택한 모든 버킷이 포함됩니다.",
  aggregationPolicy: "집계 기준", availabilityGuide: "가용 상태 및 차트 범위", coincTableTitleLabel: "집계 대상 청크 기록",
  metricTotal: "합계", metricMaximum: "최댓값", metricMean: "유효 버킷당 평균", metricCoverage: "청크 가용 범위", validBucketCount: "유효 버킷 {n}개 · {unit}",
  metricCoverageDetail: "사용 가능 {available} · 확인 불가 {unavailable}",
  legendZero: "확인된 0건", legendMissing: "기록 없음", legendUnavailable: "확인 불가", legendTiming: "타이밍 무효", legendCalibration: "보정 미검증", legendPartial: "부분 집계",
  statisticalSeries: "통계 계열", statisticalMetric: "지표", coincidenceCounts: "동시사건 수", timeResolution: "시간 단위",
  exclusiveTwo: "배타적 2중", exclusiveThree: "배타적 3중", exclusiveFour: "배타적 4중",
  rateUnavailable: "Rate 계산 불가", rateUnavailableReason: "조합별 유효 노출 구간이 인덱스에 없어 Rate를 계산할 수 없습니다. 설정된 취득시간은 유효 노출시간이 아닙니다.",
  exportChunkRecords: "청크 기록 내보내기", exportChartData: "차트 데이터 내보내기", legacyInclusiveCsv: "기존 CSV 형식",
  showUnavailableRecords: "확인 불가 기록 표시", inspectDataset: "데이터셋 확인",
  exclusivePlotNote: "배타적 전용 플롯이 있다고 가정하지 않습니다. 해당 데이터셋의 요약이 게시된 경우 이를 엽니다.",
  chartScopeNote: "차트와 통계는 집계 대상 인덱스 청크 전체를 표시합니다. 표 필터는 차트 합계를 바꾸지 않습니다. 밀집한 차트는 스크롤과 구간 이동으로 모든 버킷을 확인할 수 있습니다.",
  chartAvailabilityKey: "0: 유효한 0건 · ×: 인덱스 기록 없음 · ?: 확인 불가 · T: 타이밍 무효 · C: 보정 미검증 · 점선 테두리: 부분 집계. 기록 누락만으로 검출기 중단을 판정하지 않습니다.",
  noIndexedRecords: "인덱스 기록 없음", archiveDataUnavailable: "Archive 데이터 확인 불가",
  chartStatistics: "{series}: 합계 {total} · 최댓값 {max} · 유효한 {unit} 버킷당 평균 {mean} · 유효 버킷 {buckets}개 · 사용 가능 청크 {avail}, 확인 불가 {unavail}",
  previousChartWindow: "이전 차트 구간", nextChartWindow: "다음 차트 구간", chartWindow: "전체 {total}개 중 {first}–{last}번 버킷",
  timestampWarning: "청크 ID와 측정 시각 불일치 {conflicts}건은 인덱스 시각을 우선합니다. 유효하지 않은 시각 {invalid}건은 제외했습니다. 상세 CSV에 원본 정보를 보존합니다.",
  timestampIdConflict: "ID/시각 불일치", sourceMeasurementTime: "원본 측정 시각",
  chartPointDetail: "{time} · {series} · 횟수 {count} · 유효 청크 {avail}/{total} · 확인 불가 {unavail} · {quality}",
  clearTimeFilter: "시간 필터 해제", chartTimePolicy: "America/Lima · 측정 시작 시각에 청크 전체 배정",
  experimentOverview: "실험 현황", acquisitionStatus: "데이터 수집 상태", overviewDetectors: "검출기 상태",
  latestAnalyzed: "최신 분석 데이터", todayCoincidences: "오늘의 동시사건",
  openLatestAnalysis: "최신 분석 보기", viewTodaySummary: "오늘의 통계 보기",
  telemetryFresh: "상태 정보 최신", telemetryStale: "상태 정보 오래됨", telemetryUnavailable: "상태 정보 확인 불가",
  telemetryTimestamp: "마지막 갱신: {time}", lastConfirmed: "마지막 기록된 수집 상태: {state}",
  detectorTelemetryScope: "게시된 채널 상태입니다. 동시사건 수나 온도만으로 검출기 하드웨어 상태를 판정하지 않습니다.",
  publicationTime: "게시 시각", analysisCompleted: "분석 완료 시각", overviewVerified: "검증됨", overviewUnverified: "미검증", overviewInvalid: "유효하지 않음",
  overviewInclusiveNote: "포함 조합은 서로 겹치므로 고유 물리 이벤트 수로 합산하지 않습니다. 배타적 다중도는 별도로 기록된 값입니다.",
  overviewTemperatureScope: "게시된 센서 시계열과 기록 시각(America/Lima)입니다. 선택한 분석 데이터셋과 별개이며 최근 값만으로 센서의 실시간 동작을 확인할 수 없습니다.",
  temperatureReadingTime: "최근 게시된 측정값 시각: {time}", overviewArchiveChecked: "Archive 인덱스 조회: {time}",
  overviewArchiveUnknown: "Archive 갱신 시각 확인 불가", overviewTodayDate: "{date} · America/Lima",
  overviewArchiveError: "오늘의 archive 인덱스를 읽을 수 없습니다. 2분 이내 자동 재시도하거나 오늘의 통계에서 새로고침하세요.",
  overviewNoObservedDataset: "이 상태 정보에는 현재 수집 데이터셋이 명시되지 않았습니다.", overviewPartialTiming: "일부 타이밍 유효하지 않음",
  dataset: "데이터셋", datasetSource: "데이터셋 출처", analysisControls: "청크 분석 조작",
  latestChunk: "최신 청크", recentChunks: "최근 청크", selectDate: "날짜 선택",
  followingLatest: "가장 최근 게시된 분석 데이터셋을 자동으로 따라갑니다.", recentWindow: "기존 24시간 이력에 게시된 분석 청크입니다. 선택한 청크는 유지됩니다.",
  analysisMode: "분석 모드", detectorAnalysis: "검출기 분석", detectorCombination: "검출기 조합",
  visualization: "그래프 종류", showLayout: "검출기 배치도 보기", scientificMetadata: "과학적 메타데이터",
  viewDailySummary: "해당 날짜 통계 보기", selectedCombination: "선택 조합: {panels} · {kind}",
  datasetSummaryScope: "선택한 게시 데이터셋과 그 분석 구간의 요약입니다. 일부 게시본은 독립 분석된 여러 청크를 합산합니다. 일별·기간별 동시사건 통계와는 별개입니다.",
  plotSizeNote: "내장 그래프의 크기가 고정되어 있을 수 있습니다. 전체 그래프 열기로 더 넓게 확인하세요.",
  chunkId: "청크 ID", measurementTime: "측정 시작 (America/Lima)", nominalDuration: "설정된 취득 시간 (초)", measuredDuration: "실제 측정 시간 (초)",
  algorithmRevision: "과학 알고리즘 리비전", analyzerVersion: "분석기 버전", coincidenceWindow: "동시사건 창 (±ns)", timingQuality: "타이밍 품질", calibrationStatus: "보정 상태", availableChannels: "사용 가능한 검출기 채널",
  revisionUnknown: "과학 리비전 기록이 없어 보정된 과학 결과인지 확인할 수 없습니다.", legacyResult: "기존 분석 결과", recordedRevision: "기록된 과학 리비전: {revision}",
  resultCount: "게시된 동시사건 수: {count}", resultZero: "게시된 동시사건 수: 0 (유효한 0건)", resultUnavailable: "과학적 결과 확인 불가", resultReady: "게시된 그래프 사용 가능", publication: "게시본", baselineSettings: "기저선 설정",
  coincDaily: "일별", coincPeriod: "기간별", coincSummaryMode: "통계 모드",
  coincDate: "리마 날짜", coincPrevDay: "이전 날짜", coincNextDay: "다음 날짜",
  coincInclusive: "포함 동시사건", coincExclusive: "배타적 다중도",
  coincExclusiveFold: "배타적 {n}중 이벤트",
  coincExclusiveNote: "인덱스에 기록된 배타적 이벤트 수를 별도로 집계합니다. 포함 동시사건을 빼서 추정하지 않으며 누락값은 확인 불가로 표시합니다.",
  coincCoverage: "데이터 가용 범위", coincPublished: "게시된 분석 완료 청크",
  coincPartialTotal: "부분 합계", coincMixedTotal: "혼합 설정 · 탐색용 합계",
  coincUnknownTotal: "출처 정보 미상 / 불완전",
  coincNoIndexedCounts: "게시된 청크는 있지만 인덱스에 집계 가능한 동시사건 수가 없습니다. 누락값은 0이 아니며 인덱스만으로 합계를 복원할 수 없습니다.",
  coincPartialCounts: "사용 가능한 값만 합산했습니다. 가용 범위가 불완전하므로 전체 게시 청크의 합계가 아닙니다.",
  coincPublishedDate: "게시된 archive 항목: {count}개", coincNoPublishedDate: "이 날짜에 게시된 archive 항목이 없습니다.",
  coincUnverified: "보정 미검증", coincInvalidTiming: "유효하지 않은 타이밍",
  coincCoverageCounts: "집계 가능 {avail}/{total}청크 · 불완전 {incomplete}청크",
  coincCoverageConfig: "과학적 분석 설정: {config}",
  coincFilterAbsent: "선택한 설정 (해당 청크 없음)", coincFiltered: "선택한 설정 {count}청크",
  overviewPage: "개요", analysisPage: "청크 분석", primaryNavigation: "주 탐색", latestAnalysis: "최신 청크 분석",
  archiveVersion: "분석 버전",
  archiveAnalyzer: "TAMBO-4 Analyzer",
  archiveLegacy: "기존 모니터",
  lastDay: "최근 24시간",
  calendar: "달력",
  archiveDate: "측정 날짜 (리마)",
  archiveAvailable: "데이터가 있는 날짜",
  archiveChunk: "청크 선택",
  archiveChoose: "측정 날짜를 선택하세요",
  archiveCount: "청크 {count}개",
  archiveEmpty: "이 날짜에는 데이터가 없습니다",
  archiveInvalid: "오늘 또는 과거의 올바른 날짜를 선택하세요",
  archiveLoading: "아카이브 로딩 중…",
  archiveFailed: "아카이브를 열 수 없습니다. 다시 선택하세요.",
  liveDetector: "현재 검출기 상태",
  archiveMeasurement: "과거 측정",
  title: "", pageTitle: "TAMBO-4 모니터링", subtitle: "실험 모니터링",
  eyebrow: "TAMBO-4 모니터링", instrument: "네 개의 패널. 하나의 실험.",
  channelStatus: "채널 상태", temperature: "온도", setup: "TAMBO-4 배치",
  selectInstructions: "패널을 선택하여 개별 신호 또는 동시 검출 결과를 확인하세요.",
  selectedPanels: "선택한 패널", selectAll: "모두 선택", clearAll: "선택 해제",
  selectionHelp: "네 개의 패널을 조합하여 동시 검출 결과를 확인하세요.",
  arrayView: "검출기 배열", schematic: "임시 배치도 · 위치는 대략적인 값입니다",
  satelliteCaption: "TAMBO-4 검출기 위치", logoAlt: "TAMBO-4 로고",
  satelliteAlt: "TAMBO-4 위성 지도", placeholderAlt: "네 개 패널의 임시 배치도",
  analysisWorkspace: "분석 작업 공간", openPlot: "그래프 열기", latest: "최신",
  history: "기록 (최근 24시간)", retention: "24시간 데이터셋 범위", footer: "TAMBO-4 / 실험 모니터링",
  celsius: "°C", lastReading: "최근 측정값", mock: "모의 데이터", sensorData: "센서 데이터",
  temperatureError: "센서 사용 불가", temperatureEmpty: "온도 측정값을 기다리는 중",
  selectedDataset: "선택: {id}", selectedPeriodEmpty: "선택한 기간에 온도 측정값이 없습니다",
  temperaturePeriod: "24시간 온도 기록", mockCaption: "예시 측정값 · 센서가 연결되지 않았습니다",
  mockSensor: "모의 센서", pt100: "PT100", allPanels: "전체 패널", panel: "패널 {panel}", panels: "패널 {panels}",
  selectPanel: "패널 {panel} 선택", single: "단일 패널 분석", coincidence: "{count}개 패널 동시 검출",
  noSelection: "선택한 패널 없음", noSelectionDescription: "배치도에서 하나 이상의 패널을 선택하여 그래프를 확인하세요.",
  plots: "그래프", noPlots: "사용 가능한 그래프 없음", waitingTitle: "다음 데이터셋을 기다리는 중",
  waitingDescription: "수신 프로그램이 더 최근 시각의 디렉터리를 생성하면 완료된 데이터셋이 여기에 표시됩니다.",
  noSetTitle: "이 패널 조합을 사용할 수 없습니다", noSetDescription: "선택한 데이터셋의 패널 데이터가 없거나 사용할 수 없습니다.",
  missingPlotTitle: "이 데이터셋의 그래프를 사용할 수 없습니다", missingPlotDescription: "그래프 선택은 유지됩니다. 다른 그래프나 데이터셋을 선택하세요.",
  loadingTitle: "그래프를 불러오는 중", loadingDescription: "선택한 분석 결과를 여는 중입니다.",
  failedTitle: "그래프를 불러오지 못했습니다", failedDescription: "파일을 게시하는 중일 수 있습니다. 다시 선택하거나 다음 갱신을 기다리세요.",
  noHistory: "최근 24시간 동안 분석된 데이터셋이 없습니다.", noDataset: "분석된 데이터셋 없음",
  historyExpired: "이 데이터셋은 24시간 범위를 벗어났습니다. 다른 시각이나 최신 항목을 선택하세요.",
  missingHistory: "데이터셋을 더 이상 사용할 수 없습니다", statusWaiting: "데이터 수집을 기다리는 중",
  statusObserved: "감지됨: {id} · 최신 데이터셋은 대기 중", statusLatest: "최근 분석: {id}",
  autoRefresh: "자동 갱신 · {seconds}초", connectionError: "갱신 불가 · 재시도 중",
  lastUpdated: "게시 시각: {time}", notPublished: "첫 게시를 기다리는 중", scrollLeft: "그래프 탭을 왼쪽으로 이동",
  scrollRight: "그래프 탭을 오른쪽으로 이동", plotFrame: "패널 {panels}의 분석 그래프",
  useDarkMode: "다크 모드로 전환", useLightMode: "라이트 모드로 전환", language: "언어",
  running: "실행 중", waiting: "대기 중", stopping: "종료 중", stopped: "중지됨", error: "오류", unknown: "알 수 없음",
  availablePlots: "그래프 {count}개",
  summaryView: "데이터셋 요약", chunkMerged: "청크 전체에서 계산한 coincidence 그래프", unprocessedSet: "이 데이터셋에서는 이 패널 조합을 분석하지 않았습니다.",
  coincidenceSummary: "동시검출 요약",
  coincTitle: "동시검출 요약 및 청크 검색",
  coincPeriodLabel: "기간 선택",
  coincToday: "오늘",
  coincYesterday: "어제",
  coincLast24h: "최근 24시간",
  coincLast7d: "최근 7일",
  coincCustom: "사용자 지정",
  coincStartDate: "시작일",
  coincEndDate: "종료일",
  coincApply: "적용",
  coincRefresh: "새로고침",
  coincConfigFilter: "분석 설정",
  coincConfigAll: "모든 설정 ({count}개)",
  coincConfigUnknown: "분석 출처 미상",
  coincPeriodRolling: "최근 24시간 이동 구간 (리마 시각)",
  coincPeriodCalendar: "달력 날짜 구간 (리마 시각)",
  coincStatPeriod: "선택 기간",
  coincStatAnalyzed: "분석 완료 청크",
  coincStatAvailable: "집계 가능 청크",
  coincStatIncomplete: "미제공 / 불완전",
  coincStatConfig: "분석 설정 상태",
  coincStatLatest: "최근 측정 시각",
  coincMixedBadge: "혼합 ({count}종)",
  coincSingleConfig: "단일 설정",
  coincMixedWarning: "선택한 기간에 서로 다른 분석 설정이 혼합되어 있습니다 ({configs}). 호환되지 않는 결과를 합산하지 않도록 상단 '분석 설정' 필터를 선택하세요.",
  coincUnknownWarning: "이 기간의 일부 청크에는 분석 설정 출처(버전/윈도우/모드)가 기록되어 있지 않습니다.",
  coincBoundaryNote: "기간 필터는 청크 시작 측정 시각(America/Lima) 기준입니다. 경계에 걸친 청크는 이벤트 단위 절단이 아닌 해당 청크 전체 집계를 표시합니다.",
  coincComboHeading: "조합별 동시검출 집계",
  coincNonExclusiveNote: "각 조합의 횟수는 조합별 독립 매칭(coincidence_mode) 결과로 상호 배타적이지 않습니다. 서로 다른 조합의 합을 고유 물리 이벤트 수로 해석하지 마세요.",
  coincGroupDouble: "2중 동시검출 (Double)",
  coincGroupTriple: "3중 동시검출 (Triple)",
  coincGroupQuadruple: "4중 동시검출 (Quadruple)",
  coincMultiSelect: "복수 조합 선택",
  coincMatchRule: "일치 조건",
  coincMatchAny: "하나라도 충족 (ANY)",
  coincMatchAll: "모두 충족 (ALL)",
  coincChunksHit: "청크 {count}개",
  coincAvailCov: "{avail}/{total} 확인",
  coincUnavailCov: "{unavail} 미제공",
  coincNotAnalyzedCov: "{na} 미분석",
  coincChartTitle: "시간별 동시검출 추이 · {combo}",
  coincChartSubChunk: "청크별 횟수 · 막대를 클릭하면 해당 청크 그래프를 엽니다",
  coincChartSubBucket: "{unit} 단위 집계 · 빈 구간은 0이 아닌 미관측/미분석 구간입니다 · 막대를 클릭하면 표를 필터링합니다",
  coincUnitHour: "시간별",
  coincUnitDay: "일별",
  coincGranularity: "표시 단위",
  coincGranAuto: "자동",
  coincGranChunk: "청크별",
  coincGranHour: "시간별",
  coincGranDay: "일별",
  coincClearBucket: "시간 필터 해제",
  coincChartAria: "시간별 동시검출 분포 그래프",
  coincChartEmpty: "선택한 기간에 분석된 청크가 없습니다.",
  coincTableTitle: "조건 일치 청크 ({chunks}개 청크 · {rows}행)",
  coincTableSubSingle: "선택 조합: {combo}",
  coincTableSubMulti: "선택 조합: {combos} ({rule} 조건)",
  coincShowZero: "0건 청크 표시",
  coincMinCount: "최소 건수",
  coincSortBy: "정렬",
  coincSortCount: "건수 높은 순",
  coincSortNewest: "최신 측정 순",
  coincSortOldest: "오래된 측정 순",
  coincExportCsv: "CSV 내보내기",
  coincColTime: "측정 시각 (리마)",
  coincColChunk: "청크 ID",
  coincColCombo: "조합",
  coincColEvents: "이벤트 수",
  coincColConfig: "분석 설정",
  coincColAction: "그래프",
  coincOpenPlot: "그래프 열기",
  coincArchiveBadge: "아카이브",
  coincStateUnavailable: "미제공",
  coincStateNotAnalyzed: "미분석",
  coincStateMalformed: "형식 오류",
  coincLoading: "선택한 기간의 일별 아카이브 인덱스를 불러오는 중…",
  coincFailed: "아카이브 인덱스를 불러오지 못했습니다. 새로고침을 눌러 다시 시도하세요.",
  coincPartial: "일부 로드됨: {count}개 일별 인덱스 로드 실패 ({dates}). 불러온 날짜만 표시합니다.",
  coincInvalidRange: "올바른 시작일과 종료일을 입력하세요 (리마 시각 기준 시작일 ≤ 종료일 ≤ 오늘).",
  coincRangeTooLarge: "사용자 지정 기간은 과도한 요청 방지를 위해 최대 90일로 제한됩니다.",
  coincEmptyNoChunks: "선택한 기간에 분석 완료된 청크가 없습니다.",
  coincEmptyZeroEvents: "분석된 청크({count}개)는 존재하지만 현재 필터 조건과 일치하는 동시검출이 없습니다(모두 0건 또는 최소 건수 미만). '0건 청크 표시'를 켜서 확인할 수 있습니다.",
  coincNoDataGap: "분석된 청크 없음",
  coincBucketFiltered: "선택 구간: {label}",
  staleStatus: "상태 지연(stale) · 마지막 보고 {state} ({time})",
  statusStoppedFresh: "수집 정상 중지 · 확인 시각 {time}",
  statusStoppedOld: "마지막 중지 확인 ({time}) · 현재 상태 미확인",
  statusStopping: "안전 종료 진행 중 · {time}",
  statusError: "수집 오류 감지 · {time}",
  statusUnknownMissing: "상태 확인 불가 · 텔레메트리 없음 또는 읽기 실패",
  statusUnknownMalformed: "상태 알 수 없음 · 텔레메트리 형식 오류",
  statusUnknownClockSkew: "상태 알 수 없음 · 관측 시각 오류",
  lastObservedAt: "관측 시각: {time}",
  plotNames: {
    coincidence_totals: "Coincidence 합계", coincidences_by_chunk: "청크별 coincidence",
    event_counts_time: "시간별 이벤트 수", coincidence_time: "시간별 동시사건 수", baseline: "기저선 추정",
    adc_peak: "ADC 피크", charge: "전하 분포", waveforms: "파형", time_difference: "시간 차이",
    "04_baseline_estimation": "기저선", "05_plot_coincidences": "동시 검출 펄스",
    "08_adc_peak_histogram": "ADC 피크", "09_charge_calculation": "전하 계산",
    "10_charge_histogram": "전하 히스토그램", "10_charge_histogram_individual": "개별 전하",
    "11_plot_random_samples": "펄스 샘플", "12_pulse_duration_histogram": "펄스 지속 시간",
    "16_multipulse_visualizer": "다중 펄스 이벤트", "16_plot_pulse_rates": "펄스 발생률",
    "17_inter_pulse_time_difference": "펄스 간 시간차", "17_coincidence_time_difference": "동시 검출 시간차"
  },
  details: {
    receiving_data: "정상 데이터 수집 확인됨", awaiting_data: "데이터 수집 대기 중",
    awaiting_connection: "채널 연결 대기 중", connected_awaiting_sync: "연결됨; 동기화 시작 대기 중",
    awaiting_first_frames: "연결됨; 첫 데이터 프레임 대기 중", no_recent_data: "최근 수신된 채널 데이터 없음",
    chunk_rollover: "청크 전환 중 정상 수집 유지",
    shutdown_in_progress: "안전 종료 진행 중", acquisition_stopped: "수집이 정상 중지됨",
    channel_finished: "채널 수집 완료됨", channel_not_configured: "설정에서 비활성화된 채널",
    channel_communication_error: "채널 통신 오류 발생", channel_connection_closed: "채널 연결이 예기치 않게 종료됨",
    receiver_terminated_unexpectedly: "Receiver가 예기치 않게 종료됨",
    supervisor_unavailable: "Supervisor 상태 확인 불가", invalid_runtime_state: "로컬 런타임 상태 파일 오류",
    unsupported_status: "지원되지 않는 백엔드 상태 값", stale_telemetry: "텔레메트리 지연으로 실시간 상태 미확인",
    missing_data: "패널 파일 없음", empty_data: "빈 패널 파일", incomplete_record: "불완전한 바이너리 레코드",
    insufficient_baseline: "기저선 샘플 부족", no_usable_pulses: "샘플 선택 기준을 통과한 펄스 없음",
    analysis_failed: "분석 실패; 재시도 대기 중"
  }
},
ES: {
  desktopNotice: "Optimizado para computadoras de escritorio.",
  detailsLabel: "Detalles", advancedStatistics: "Estadísticas avanzadas", exclusiveEvents: "Eventos exclusivos", scientificDetails: "Detalles científicos",
  coincExclusiveShortNote: "Eventos sin superposición clasificados por multiplicidad total de detectores (independientes de los conteos por combinación).",
  coincSelectHint: "Seleccione una combinación para ver su gráfico y bloques coincidentes.",
  coincUnavailableSummary: "Los totales de coincidencias no están disponibles para este conjunto de datos.",
  coincPublishedShort: "{count} bloques publicados", coincUsableShort: "{avail} utilizables", coincUsableZeroShort: "0 conteos utilizables", coincIncompleteShort: "{incomplete} incompletos",
  exportData: "Exportar", exportAvailability: "El formato CSV anterior solo admite series inclusivas. Los registros siguen los filtros de tabla; el gráfico incluye todos los intervalos seleccionados.",
  aggregationPolicy: "Criterio de agregación", availabilityGuide: "Disponibilidad y alcance del gráfico", coincTableTitleLabel: "Registros de bloques coincidentes",
  metricTotal: "Total", metricMaximum: "Máximo", metricMean: "Media / intervalo válido", metricCoverage: "Cobertura de bloques", validBucketCount: "{n} intervalos válidos · {unit}",
  metricCoverageDetail: "{available} utilizables · {unavailable} no disponibles",
  legendZero: "Cero confirmado", legendMissing: "Sin registros", legendUnavailable: "No disponible", legendTiming: "Tiempo no válido", legendCalibration: "Calibración sin verificar", legendPartial: "Parcial",
  statisticalSeries: "Serie estadística", statisticalMetric: "Métrica", coincidenceCounts: "Conteos de coincidencias", timeResolution: "Resolución temporal",
  exclusiveTwo: "Exclusiva de multiplicidad 2", exclusiveThree: "Exclusiva de multiplicidad 3", exclusiveFour: "Exclusiva de multiplicidad 4",
  rateUnavailable: "Tasa no disponible", rateUnavailableReason: "El índice no incluye intervalos válidos de exposición por combinación. La duración nominal de adquisición no es exposición válida; no se calcula una tasa.",
  exportChunkRecords: "Exportar registros de bloques", exportChartData: "Exportar datos del gráfico", legacyInclusiveCsv: "Formato CSV anterior",
  showUnavailableRecords: "Mostrar registros no disponibles", inspectDataset: "Inspeccionar conjunto",
  exclusivePlotNote: "No se supone que exista un gráfico exclusivo. La inspección abre el resumen del conjunto cuando está publicado.",
  chartScopeNote: "El gráfico y las estadísticas incluyen todos los bloques indexados elegibles. Los filtros de tabla no cambian los totales del gráfico. Use desplazamiento y ventanas para inspeccionar todos los intervalos.",
  chartAvailabilityKey: "0: cero confirmado · ×: sin registros · ?: no disponible · T: temporización no válida · C: calibración sin verificar · borde discontinuo: parcial. La ausencia de registros no confirma una interrupción del detector.",
  noIndexedRecords: "Sin registros indexados", archiveDataUnavailable: "Datos de archivo no disponibles",
  chartStatistics: "{series}: total {total} · máximo {max} · media {mean} por intervalo válido ({unit}) · intervalos válidos {buckets} · bloques utilizables {avail}, no disponibles {unavail}",
  previousChartWindow: "Ventana anterior", nextChartWindow: "Ventana siguiente", chartWindow: "Intervalos {first}–{last} de {total}",
  timestampWarning: "{conflicts} marcas de medición difieren del ID; se prioriza la marca indexada. Se excluyeron {invalid} registros con hora no válida. El CSV detallado conserva los campos originales.",
  timestampIdConflict: "Discrepancia ID/hora", sourceMeasurementTime: "Marca de medición original",
  chartPointDetail: "{time} · {series} · conteo {count} · bloques válidos {avail}/{total} · no disponibles {unavail} · {quality}",
  clearTimeFilter: "Quitar filtro temporal", chartTimePolicy: "America/Lima · bloques completos asignados por inicio de medición",
  experimentOverview: "Estado del experimento", acquisitionStatus: "Estado de adquisición", overviewDetectors: "Estado de detectores",
  latestAnalyzed: "Último conjunto analizado", todayCoincidences: "Coincidencias de hoy",
  openLatestAnalysis: "Ver último análisis", viewTodaySummary: "Ver resumen de hoy",
  telemetryFresh: "Telemetría reciente", telemetryStale: "Telemetría desactualizada", telemetryUnavailable: "Telemetría no disponible",
  telemetryTimestamp: "Última actualización: {time}", lastConfirmed: "Último estado registrado: {state}",
  detectorTelemetryScope: "Estados de canales publicados; los conteos de coincidencias y la temperatura no determinan la salud del hardware.",
  publicationTime: "Hora de publicación", analysisCompleted: "Análisis finalizado", overviewVerified: "Verificado", overviewUnverified: "Sin verificar", overviewInvalid: "No válido",
  overviewInclusiveNote: "Las combinaciones inclusivas se superponen; no las sume como eventos físicos únicos. Las multiplicidades exclusivas se registran por separado.",
  overviewTemperatureScope: "Serie del sensor publicada con sus marcas de tiempo (America/Lima), independiente del conjunto seleccionado. La última lectura no confirma que el sensor esté activo.",
  temperatureReadingTime: "Última lectura publicada: {time}", overviewArchiveChecked: "Índice consultado: {time}",
  overviewArchiveUnknown: "Actualización del archivo desconocida", overviewTodayDate: "{date} · America/Lima",
  overviewArchiveError: "El índice de hoy no está disponible. Se reintentará en 2 minutos; abra el resumen de hoy para actualizarlo manualmente.",
  overviewNoObservedDataset: "Esta telemetría no especifica el conjunto en adquisición.", overviewPartialTiming: "Temporización parcialmente no válida",
  dataset: "Conjunto de datos", datasetSource: "Origen del conjunto de datos", analysisControls: "Controles de análisis por bloque",
  latestChunk: "Último bloque", recentChunks: "Bloques recientes", selectDate: "Seleccionar fecha",
  followingLatest: "Sigue el conjunto analizado publicado más reciente.", recentWindow: "Bloques analizados publicados en el historial existente de 24 horas. La selección permanece fija.",
  analysisMode: "Modo de análisis", detectorAnalysis: "Análisis de detectores", detectorCombination: "Combinación de detectores",
  visualization: "Visualización", showLayout: "Ver disposición de detectores", scientificMetadata: "Metadatos científicos",
  viewDailySummary: "Ver resumen diario de coincidencias", selectedCombination: "Combinación seleccionada: {panels} · {kind}",
  datasetSummaryScope: "Resumen del conjunto publicado seleccionado y su intervalo de análisis documentado. Algunas publicaciones combinan bloques analizados de forma independiente. Es distinto del resumen diario o por período.",
  plotSizeNote: "Los archivos incrustados pueden tener dimensiones fijas. Abra el gráfico completo para disponer de más espacio.",
  chunkId: "ID del bloque", measurementTime: "Inicio de medición (America/Lima)", nominalDuration: "Duración de adquisición configurada (s)", measuredDuration: "Duración medida real (s)",
  algorithmRevision: "Revisión del algoritmo científico", analyzerVersion: "Versión del analizador", coincidenceWindow: "Ventana de coincidencia (±ns)", timingQuality: "Calidad temporal", calibrationStatus: "Estado de calibración", availableChannels: "Canales detectores disponibles",
  revisionUnknown: "Sin revisión científica registrada; no se ha verificado que sean resultados corregidos.", legacyResult: "Análisis anterior", recordedRevision: "Revisión científica registrada: {revision}",
  resultCount: "Conteo publicado: {count}", resultZero: "Conteo publicado: 0 (cero válido)", resultUnavailable: "Resultado científico no disponible", resultReady: "Gráfico publicado disponible", publication: "Publicación", baselineSettings: "Configuración de línea base",
  coincDaily: "Diario", coincPeriod: "Período", coincSummaryMode: "Modo de resumen",
  coincDate: "Fecha de Lima", coincPrevDay: "Día anterior", coincNextDay: "Día siguiente",
  coincInclusive: "Coincidencias inclusivas", coincExclusive: "Multiplicidad exclusiva",
  coincExclusiveFold: "Eventos exclusivos de multiplicidad {n}",
  coincExclusiveNote: "Multiplicidades registradas por separado; nunca se calculan restando conteos inclusivos. Los valores ausentes no están disponibles.",
  coincCoverage: "Cobertura de datos", coincPublished: "Bloques analizados publicados",
  coincPartialTotal: "Total parcial", coincMixedTotal: "Configuraciones mixtas · total exploratorio",
  coincUnknownTotal: "Procedencia desconocida / incompleta",
  coincNoIndexedCounts: "Hay bloques publicados, pero faltan conteos de coincidencias en el índice. No se pueden recuperar los totales del índice; los valores ausentes no son cero.",
  coincPartialCounts: "Solo se suman los conteos disponibles. La cobertura es parcial; los totales no representan todos los bloques publicados.",
  coincPublishedDate: "Entradas de archivo publicadas: {count}", coincNoPublishedDate: "No hay entradas publicadas para esta fecha.",
  coincUnverified: "Calibración sin verificar", coincInvalidTiming: "Temporización no válida",
  coincCoverageCounts: "{avail}/{total} bloques con conteos utilizables · {incomplete} incompletos",
  coincCoverageConfig: "Configuración científica: {config}",
  coincFilterAbsent: "Configuración seleccionada (sin bloques)", coincFiltered: "{count} en la configuración seleccionada",
  overviewPage: "Resumen general", analysisPage: "Análisis por bloque", primaryNavigation: "Navegación principal", latestAnalysis: "Análisis del último bloque",
  archiveVersion: "Versión del análisis",
  archiveAnalyzer: "TAMBO-4 Analyzer",
  archiveLegacy: "Monitor original",
  lastDay: "Últimas 24 h",
  calendar: "Calendario",
  archiveDate: "Fecha de medición (Lima)",
  archiveAvailable: "Fechas con datos",
  archiveChunk: "Elegir bloque",
  archiveChoose: "Elija una fecha de medición",
  archiveCount: "{count} bloques",
  archiveEmpty: "Sin datos para esta fecha",
  archiveInvalid: "Elija una fecha válida de hoy o anterior",
  archiveLoading: "Cargando archivo…",
  archiveFailed: "Archivo no disponible. Vuelva a seleccionar.",
  liveDetector: "Estado actual del detector",
  archiveMeasurement: "Medición archivada",
  title: "", pageTitle: "Monitoreo TAMBO-4", subtitle: "Monitoreo del experimento",
  eyebrow: "MONITOREO TAMBO-4", instrument: "Cuatro paneles. Un experimento.",
  channelStatus: "Estado de los canales", temperature: "Temperatura", setup: "Disposición TAMBO-4",
  selectInstructions: "Seleccione paneles para explorar señales individuales o coincidencias.",
  selectedPanels: "Paneles seleccionados", selectAll: "Seleccionar todos", clearAll: "Desmarcar todos",
  selectionHelp: "Combine los cuatro paneles para examinar un conjunto de coincidencias.",
  arrayView: "Arreglo de detectores", schematic: "Esquema provisional · posiciones aproximadas",
  satelliteCaption: "Posiciones de los detectores TAMBO-4", logoAlt: "Logotipo de TAMBO-4",
  satelliteAlt: "Mapa satelital de TAMBO-4", placeholderAlt: "Esquema provisional de los cuatro paneles",
  analysisWorkspace: "Área de análisis", openPlot: "Abrir gráfico", latest: "Más reciente",
  history: "Historial (últimas 24 h)", retention: "Ventana de datos de 24 horas", footer: "TAMBO-4 / Monitoreo del experimento",
  celsius: "°C", lastReading: "Última lectura", mock: "Datos simulados", sensorData: "Datos del sensor",
  temperatureError: "Sensor no disponible", temperatureEmpty: "Esperando lecturas de temperatura",
  selectedDataset: "Seleccionado: {id}", selectedPeriodEmpty: "No hay lecturas de temperatura en el período seleccionado",
  temperaturePeriod: "Serie de temperatura de 24 horas", mockCaption: "Lecturas de ejemplo · sensor desconectado",
  mockSensor: "Sensor de demostración", pt100: "PT100", allPanels: "Los cuatro paneles", panel: "Panel {panel}", panels: "Paneles {panels}",
  selectPanel: "Seleccionar panel {panel}", single: "Análisis de un panel", coincidence: "Coincidencia de {count} paneles",
  noSelection: "Ningún panel seleccionado", noSelectionDescription: "Seleccione uno o más paneles en el mapa para ver sus gráficos.",
  plots: "Gráficos", noPlots: "No hay gráficos disponibles", waitingTitle: "Esperando el siguiente conjunto de datos",
  waitingDescription: "Los conjuntos de datos completos aparecerán cuando el receptor cree un directorio con una marca de tiempo más reciente.",
  noSetTitle: "Esta combinación de paneles no está disponible", noSetDescription: "El conjunto seleccionado contiene datos de paneles faltantes o inutilizables.",
  missingPlotTitle: "Gráfico no disponible para estos datos", missingPlotDescription: "Se conserva el gráfico seleccionado. Elija otro gráfico o conjunto de datos para continuar.",
  loadingTitle: "Cargando gráfico", loadingDescription: "Abriendo el resultado del análisis seleccionado.",
  failedTitle: "No se pudo cargar el gráfico", failedDescription: "Es posible que el archivo aún se esté publicando. Selecciónelo de nuevo o espere la próxima actualización.",
  noHistory: "No hay conjuntos de datos analizados en las últimas 24 horas.", noDataset: "Sin datos analizados",
  historyExpired: "Estos datos están fuera de la ventana de 24 horas. Seleccione otra fecha o Más reciente.",
  missingHistory: "Conjunto de datos ya no disponible", statusWaiting: "Esperando la adquisición de datos",
  statusObserved: "Detectado: {id} · el conjunto más reciente está en espera", statusLatest: "Último análisis: {id}",
  autoRefresh: "Actualización automática · {seconds}s", connectionError: "Actualización no disponible · reintentando",
  lastUpdated: "Publicado: {time}", notPublished: "Esperando la primera publicación", scrollLeft: "Desplazar las pestañas a la izquierda",
  scrollRight: "Desplazar las pestañas a la derecha", plotFrame: "Gráfico de análisis de los paneles {panels}",
  useDarkMode: "Cambiar al modo oscuro", useLightMode: "Cambiar al modo claro", language: "Idioma",
  running: "En ejecución", waiting: "En espera", stopping: "Deteniendo", stopped: "Detenido", error: "Error", unknown: "Desconocido",
  availablePlots: "{count} gráficos disponibles",
  summaryView: "Resumen del conjunto", chunkMerged: "Gráficos de coincidencias de todo el bloque", unprocessedSet: "Esta combinación no se analizó para este conjunto de datos.",
  coincidenceSummary: "Resumen de coincidencias",
  coincTitle: "Resumen de coincidencias y búsqueda de bloques",
  coincPeriodLabel: "Selección de período",
  coincToday: "Hoy",
  coincYesterday: "Ayer",
  coincLast24h: "Últimas 24 h",
  coincLast7d: "Últimos 7 días",
  coincCustom: "Personalizado",
  coincStartDate: "Inicio",
  coincEndDate: "Fin",
  coincApply: "Aplicar",
  coincRefresh: "Actualizar",
  coincConfigFilter: "Configuración",
  coincConfigAll: "Todas las configuraciones ({count})",
  coincConfigUnknown: "Procedencia desconocida",
  coincPeriodRolling: "Últimas 24 h móviles (America/Lima)",
  coincPeriodCalendar: "Rango de calendario (America/Lima)",
  coincStatPeriod: "Período seleccionado",
  coincStatAnalyzed: "Bloques analizados",
  coincStatAvailable: "Con conteos disponibles",
  coincStatIncomplete: "No disponibles / incompletos",
  coincStatConfig: "Configuración del análisis",
  coincStatLatest: "Última medición",
  coincMixedBadge: "Mixta ({count})",
  coincSingleConfig: "Uniforme",
  coincMixedWarning: "Se detectaron configuraciones de análisis mixtas en este período ({configs}). Use el filtro de Configuración para evitar combinar resultados incompatibles.",
  coincUnknownWarning: "Algunos bloques de este período carecen de metadatos de procedencia (versión / ventana / modo).",
  coincBoundaryNote: "Los bloques se seleccionan por su hora de inicio de medición (America/Lima). Los bloques que cruzan un límite muestran el total del bloque completo, no un recorte por evento.",
  coincComboHeading: "Totales de coincidencias por combinación",
  coincNonExclusiveNote: "Los conteos se evalúan de forma independiente por combinación (coincidence_mode). Las combinaciones se superponen y NO son mutuamente excluyentes: no sume combinaciones distintas como eventos físicos únicos.",
  coincGroupDouble: "Coincidencias dobles",
  coincGroupTriple: "Coincidencias triples",
  coincGroupQuadruple: "Coincidencia cuádruple",
  coincMultiSelect: "Selección múltiple",
  coincMatchRule: "Regla",
  coincMatchAny: "CUALQUIERA (ANY)",
  coincMatchAll: "TODAS (ALL)",
  coincChunksHit: "{count} bloques",
  coincAvailCov: "{avail}/{total} disp.",
  coincUnavailCov: "{unavail} no disp.",
  coincNotAnalyzedCov: "{na} sin analizar",
  coincChartTitle: "Coincidencias en el tiempo · {combo}",
  coincChartSubChunk: "Conteos por bloque · haga clic en una barra para abrir sus gráficos",
  coincChartSubBucket: "Conteos agregados ({unit}) · los vacíos indican ausencia de bloques analizados (no cero) · haga clic para filtrar",
  coincUnitHour: "por hora",
  coincUnitDay: "por día",
  coincGranularity: "Vista",
  coincGranAuto: "Auto",
  coincGranChunk: "Bloque",
  coincGranHour: "Por hora",
  coincGranDay: "Por día",
  coincClearBucket: "Quitar filtro temporal",
  coincChartAria: "Distribución temporal de coincidencias",
  coincChartEmpty: "No hay bloques analizados en el período seleccionado.",
  coincTableTitle: "Bloques coincidentes ({chunks} bloques · {rows} filas)",
  coincTableSubSingle: "Mostrando combinación {combo}",
  coincTableSubMulti: "Mostrando {combos} (regla {rule})",
  coincShowZero: "Mostrar bloques con 0 eventos",
  coincMinCount: "Mín.",
  coincSortBy: "Ordenar",
  coincSortCount: "Conteo (mayor → menor)",
  coincSortNewest: "Hora (más reciente)",
  coincSortOldest: "Hora (más antigua)",
  coincExportCsv: "Exportar CSV",
  coincColTime: "Hora de medición (Lima)",
  coincColChunk: "ID de bloque",
  coincColCombo: "Combinación",
  coincColEvents: "Eventos",
  coincColConfig: "Configuración",
  coincColAction: "Gráficos",
  coincOpenPlot: "Abrir gráfico",
  coincArchiveBadge: "Archivo",
  coincStateUnavailable: "No disponible",
  coincStateNotAnalyzed: "No analizado",
  coincStateMalformed: "Mal formado",
  coincLoading: "Cargando índices diarios del archivo para el período seleccionado…",
  coincFailed: "No se pudieron cargar los índices del archivo. Pulse Actualizar para reintentar.",
  coincPartial: "Carga parcial: fallaron {count} archivo(s) diarios ({dates}). Se muestran los días disponibles.",
  coincInvalidRange: "Elija fechas válidas de inicio y fin (inicio ≤ fin ≤ hoy en America/Lima).",
  coincRangeTooLarge: "El rango personalizado está limitado a 90 días para evitar solicitudes excesivas.",
  coincEmptyNoChunks: "No se encontraron bloques analizados en este período.",
  coincEmptyZeroEvents: "Existen bloques analizados ({count}), pero ninguno coincide con el filtro activo (todos son 0 o menores al mínimo). Active 'Mostrar bloques con 0 eventos' para inspeccionarlos.",
  coincNoDataGap: "Sin bloques analizados",
  coincBucketFiltered: "Filtrado a {label}",
  staleStatus: "Telemetría desactualizada (stale) · último estado {state} ({time})",
  statusStoppedFresh: "Adquisición detenida · confirmado {time}",
  statusStoppedOld: "Última detención confirmada ({time}) · estado actual sin confirmar",
  statusStopping: "Apagado controlado en curso · {time}",
  statusError: "Error de adquisición detectado · {time}",
  statusUnknownMissing: "Estado no disponible · telemetría ausente o ilegible",
  statusUnknownMalformed: "Estado desconocido · telemetría mal formada",
  statusUnknownClockSkew: "Estado desconocido · marca de tiempo inválida",
  lastObservedAt: "Observado: {time}",
  plotNames: {
    coincidence_totals: "Total de coincidencias", coincidences_by_chunk: "Coincidencias por bloque",
    event_counts_time: "Conteo de eventos en el tiempo", coincidence_time: "Coincidencias en el tiempo", baseline: "Estimación de línea base",
    adc_peak: "Pico ADC", charge: "Distribución de carga", waveforms: "Formas de onda", time_difference: "Diferencia temporal",
    "04_baseline_estimation": "Línea de base", "05_plot_coincidences": "Pulsos coincidentes",
    "08_adc_peak_histogram": "Pico ADC", "09_charge_calculation": "Cálculo de carga",
    "10_charge_histogram": "Histograma de carga", "10_charge_histogram_individual": "Carga individual",
    "11_plot_random_samples": "Muestras de pulsos", "12_pulse_duration_histogram": "Duración de pulsos",
    "16_multipulse_visualizer": "Eventos de múltiples pulsos", "16_plot_pulse_rates": "Tasa de pulsos",
    "17_inter_pulse_time_difference": "Tiempo entre pulsos", "17_coincidence_time_difference": "Tiempo entre coincidencias"
  },
  details: {
    receiving_data: "Adquisición activa confirmada", awaiting_data: "Esperando datos de adquisición",
    awaiting_connection: "Esperando conexión del canal", connected_awaiting_sync: "Conectado; esperando inicio sincronizado",
    awaiting_first_frames: "Conectado; esperando primeras tramas", no_recent_data: "Sin datos recientes en el canal",
    chunk_rollover: "Adquisición activa durante cambio de bloque",
    shutdown_in_progress: "Apagado controlado en curso", acquisition_stopped: "Adquisición detenida normalmente",
    channel_finished: "Adquisición del canal finalizada", channel_not_configured: "Canal deshabilitado en la configuración",
    channel_communication_error: "Error de comunicación del canal", channel_connection_closed: "Conexión del canal cerrada inesperadamente",
    receiver_terminated_unexpectedly: "El receptor finalizó inesperadamente",
    supervisor_unavailable: "Supervisor no disponible; estado sin confirmar", invalid_runtime_state: "Metadatos locales ilegibles",
    unsupported_status: "Estado del backend no compatible", stale_telemetry: "Telemetría desactualizada; estado en vivo sin confirmar",
    missing_data: "Falta el archivo del panel", empty_data: "Archivo del panel vacío", incomplete_record: "Registro binario incompleto",
    insufficient_baseline: "Muestras de línea de base insuficientes", no_usable_pulses: "Ningún pulso cumple el criterio de selección",
    analysis_failed: "Falló el análisis; reintento pendiente"
  }
}
};

const CONFIG = {
  // Place your real images at these paths, or change the paths here.
  // The SVG placeholders are used automatically until the PNG files exist.
  logoPath: "assets/logo.png",
  logoDarkPath: "assets/logo-dark.png",
  logoFallback: "assets/logo-placeholder.svg",
  satellitePath: "assets/satellite_map.png",
  satelliteFallback: "assets/satellite-placeholder.svg",
  // Percentage coordinates refer to the displayed image. Replace with surveyed positions.
  panelPositions: { A: [90, 25], B: [50, 50], C: [50, 80], D: [10, 25] },
  refreshMs: 10000,
  temperatureTransitionMs: 300,
  // Acquisition duration in seconds. Keep this in sync with the receiver
  // --chunk-size setting (600 seconds = 10 minutes).
  chunkSizeSeconds: 600,
  timezone: "America/Lima",
  dataRoot: "data/",
  panelColors: { A: "var(--series-1)", B: "var(--series-2)", C: "var(--series-3)", D: "var(--series-4)" },
  // Style settings for the "Detector array" label on the setup map.
  arrayViewColor: "var(--map-ink)",
  arrayViewBackground: "var(--map-bg)",
  arrayViewFont: "var(--font)",
  // Style settings for the "TAMBO-4 detector positions" caption on the setup map.
  satelliteCaptionColor: "var(--map-ink)",
  satelliteCaptionBackground: "var(--map-bg)",
  satelliteCaptionFont: "var(--font)"
};
let language = Object.hasOwn(i18n, document.documentElement.dataset.language) ? document.documentElement.dataset.language : "EN";
let I18N = i18n[language];
const locales = {EN:"en-GB", KO:"ko-KR", ES:"es-PE"};
const $ = (id) => document.getElementById(id);
const t = (key, values = {}) => Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), I18N[key]);
const state = { page: "overview", selected: new Set(["A"]), mode: "latest", historyId: null, plotId: null,
  history: { datasets: [] }, status: null, statusError: false, statusMalformed: false, statusAcceptedAtMs: null,
  plotChoices: {detector:null, summary:null}, pendingFrameUrl:null, fullPlotUrl:null,
  temperature: null, frameUrl: null, frameRequest: 0, manifestSignature: null, connectionFailed:false };
const SUPPORTED_STATUSES = new Set(["Running", "Waiting", "Stopping", "Stopped", "Error", "Unknown"]);
const DEFAULT_STALE_AFTER_MS = 960 * 1000;
const MAX_FUTURE_SKEW_MS = 300 * 1000;
let frameAbort;
const panels = Object.keys(CONFIG.panelPositions).sort();
const selection = () => [...state.selected].sort().join("-");
const element = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; };
const stamp = (id) => /^\d{6}_\d{6}$/.test(id || "") ? `20${id.slice(0,2)}-${id.slice(2,4)}-${id.slice(4,6)} ${id.slice(7,9)}:${id.slice(9,11)}:${id.slice(11,13)}` : I18N.noDataset;
const formatTime = (date, options) => new Intl.DateTimeFormat(locales[language], { timeZone: state.history.timezone || CONFIG.timezone, ...options }).format(date);

function translateUI() {
  document.title = I18N.pageTitle;
  document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = I18N[node.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(node => { node.setAttribute("aria-label", I18N[node.dataset.i18nAriaLabel]); });
  document.querySelectorAll("[data-i18n-alt]").forEach(node => { node.alt = I18N[node.dataset.i18nAlt]; });
  renderThemeToggle();
  renderMapText();
}
function applyLanguage(value, persist = true) {
  language = Object.hasOwn(i18n, value) ? value : "EN";
  I18N = i18n[language];
  document.documentElement.lang = language.toLowerCase();
  document.documentElement.dataset.language = language;
  $("language-select").value = language;
  translateUI();
  renderSelection(); renderStatus(); renderHistory(); renderCalendar(); renderCoincidenceView(); renderViewer(); renderConnection(); renderOverview();
  window.monitorMotion?.align();
  if (persist) {
    try { localStorage.setItem("language", language); } catch { /* Language still works without storage. */ }
  }
}
function renderMapText() {
  const fallback = $("satellite").getAttribute("src") === CONFIG.satelliteFallback;
  $("satellite").alt = fallback ? I18N.placeholderAlt : I18N.satelliteAlt;
  $("map-caption").textContent = fallback ? I18N.schematic : I18N.satelliteCaption;
}
function renderConnection() {
  $("connection").textContent = state.connectionFailed ? I18N.connectionError : t("autoRefresh", {seconds:CONFIG.refreshMs/1000});
  $("connection").classList.toggle("error", state.connectionFailed);
}

function chartTheme() {
  const styles = getComputedStyle(document.body);
  const color = name => styles.getPropertyValue(name).trim();
  return {surface:color("--surface"), text:color("--ink"), grid:color("--line"),
    scheme:document.body.classList.contains("dark-mode") ? "dark" : "light"};
}
// Also serialized into the sandboxed plot document, which owns its Plotly instance.
function syncPlotlyTheme(targetWindow, theme) {
  if (!targetWindow.Plotly) return;
  targetWindow.document.querySelectorAll(".js-plotly-plot").forEach(chart => {
    if (!chart._fullLayout) return; // Plotly has not finished initializing this node.
    const layout = {paper_bgcolor:theme.surface, plot_bgcolor:theme.surface, "font.color":theme.text};
    Object.keys(chart._fullLayout).filter(key => /^[xy]axis\d*$/.test(key)).forEach(axis => {
      layout[`${axis}.gridcolor`] = theme.grid;
      layout[`${axis}.zerolinecolor`] = theme.grid;
      layout[`${axis}.linecolor`] = theme.grid;
      layout[`${axis}.tickfont.color`] = theme.text;
      layout[`${axis}.title.font.color`] = theme.text;
    });
    targetWindow.Plotly.relayout(chart, layout).catch(error => console.warn("Could not update plot theme", error));
  });
}
function syncCharts() {
  const theme = chartTheme();
  syncPlotlyTheme(window, theme);
  // The iframe has an opaque origin; communicate without granting allow-same-origin.
  $("plot-frame").contentWindow?.postMessage({type:"dashboard-theme", theme}, "*");
}
function applyTheme(dark) {
  window.monitorMotion?.theme(dark);
  document.body.classList.toggle("dark-mode", dark);
  imageWithFallback($("logo"), dark ? CONFIG.logoDarkPath : CONFIG.logoPath, CONFIG.logoFallback, I18N.logoAlt);
  renderThemeToggle();
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue("--paper").trim();
  syncCharts();
}
function renderThemeToggle() {
  const dark = document.body.classList.contains("dark-mode");
  const toggle = $("theme-toggle"), label = I18N[dark ? "useLightMode" : "useDarkMode"];
  toggle.firstElementChild.innerHTML = dark
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>';
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
}
function initializeTheme() {
  applyTheme(document.body.classList.contains("dark-mode"));
  $("theme-toggle").addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");
    applyTheme(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* Theme still works when storage is unavailable. */ }
  });
  $("plot-frame").addEventListener("load", syncCharts);
}
function plotThemeBridge(theme, sync) {
  function apply() {
    document.documentElement.style.backgroundColor = theme.surface;
    document.documentElement.style.colorScheme = theme.scheme;
    if (document.body) {
      document.body.style.backgroundColor = theme.surface;
      document.body.style.color = theme.text;
    }
    sync(window, theme);
  }
  window.addEventListener("message", event => {
    if (event.source !== parent || event.data?.type !== "dashboard-theme") return;
    theme = event.data.theme;
    apply();
  });
  window.addEventListener("load", apply);
  apply();
}
function themedPlotDocument(html, url) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  // srcdoc otherwise resolves the shared Plotly bundle relative to the dashboard.
  const base = doc.createElement("base"); base.href = new URL(url, document.baseURI).href;
  doc.head.prepend(base);
  const bridge = doc.createElement("script");
  bridge.textContent = `(${plotThemeBridge.toString()})(${JSON.stringify(chartTheme())}, ${syncPlotlyTheme.toString()});`;
  base.after(bridge);
  return "<!doctype html>\n" + doc.documentElement.outerHTML;
}

function currentDataset() {
  if (state.mode === "calendar") return archive.manifest;
  return state.mode === "latest" || !state.historyId ? state.history.datasets[0] : state.history.datasets.find(item => item.id === state.historyId);
}
function datasetStartTime(dataset) {
  // Directory names describe wall-clock time at the experiment, not the browser's timezone.
  const parts = /^(\d{2})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})$/.exec(dataset?.id || "");
  if (!parts) return NaN;
  const [,year,month,day,hour,minute,second] = parts;
  const iso = `20${year}-${month}-${day}T${hour}:${minute}:${second}`;
  const wallTime = Date.UTC(2000+Number(year), Number(month)-1, Number(day), Number(hour), Number(minute), Number(second));
  if (new Date(wallTime).toISOString().slice(0,19) !== iso) return NaN;
  // The manifest's explicit offset also disambiguates repeated times around DST changes.
  if (typeof dataset.timestamp === "string" && dataset.timestamp.startsWith(iso) && /(?:Z|[+-]\d{2}:\d{2})$/.test(dataset.timestamp)) {
    const timestamp = Date.parse(dataset.timestamp);
    if (Number.isFinite(timestamp)) return timestamp;
  }
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: state.history.timezone || CONFIG.timezone, hourCycle:"h23",
      year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit"
    });
    let timestamp = wallTime;
    for (let attempt=0; attempt<4; attempt++) {
      const local = Object.fromEntries(formatter.formatToParts(new Date(timestamp)).map(part => [part.type,part.value]));
      const offset = wallTime - Date.UTC(Number(local.year), Number(local.month)-1, Number(local.day), Number(local.hour), Number(local.minute), Number(local.second));
      if (!offset) return timestamp;
      timestamp += offset;
    }
  } catch { /* An invalid timezone cannot produce a reliable selection band. */ }
  return NaN; // Includes nonexistent local times during a DST clock jump.
}
function selectedDatasetInterval() {
  const dataset = currentDataset();
  const start = datasetStartTime(dataset), duration = Number(CONFIG.chunkSizeSeconds)*1000;
  if (!Number.isFinite(start) || !Number.isFinite(duration) || duration <= 0) return null;
  const end = start + duration;
  return Number.isFinite(new Date(end).getTime()) ? {id:dataset.id, start, end} : null;
}

function initialize() {
  initializeTheme();
  const arrayViewTag = document.querySelector('[data-i18n="arrayView"]');
  if (arrayViewTag) {
    if (CONFIG.arrayViewColor) arrayViewTag.style.color = CONFIG.arrayViewColor;
    if (CONFIG.arrayViewBackground) {
      arrayViewTag.style.backgroundColor = CONFIG.arrayViewBackground;
      arrayViewTag.style.padding = "3px 7px";
      arrayViewTag.style.borderRadius = "4px";
    }
    if (CONFIG.arrayViewFont) {
      arrayViewTag.style[/\b\d+(?:\.\d+)?(?:px|pt|em|rem|%|vh|vw)\b/.test(CONFIG.arrayViewFont) ? "font" : "fontFamily"] = CONFIG.arrayViewFont;
    }
  }
  $("satellite").addEventListener("load", renderMapText);
  imageWithFallback($("satellite"), CONFIG.satellitePath, CONFIG.satelliteFallback, I18N.satelliteAlt);
  const mapCaption = $("map-caption");
  if (mapCaption) {
    if (CONFIG.satelliteCaptionColor) mapCaption.style.color = CONFIG.satelliteCaptionColor;
    if (CONFIG.satelliteCaptionBackground) {
      mapCaption.style.backgroundColor = CONFIG.satelliteCaptionBackground;
      mapCaption.style.padding = "3px 7px";
      mapCaption.style.borderRadius = "4px";
      mapCaption.style.left = "50%";
      mapCaption.style.right = "auto";
      mapCaption.style.transform = "translateX(-50%)";
      mapCaption.style.whiteSpace = "nowrap";
    }
    if (CONFIG.satelliteCaptionFont) {
      mapCaption.style[/\b\d+(?:\.\d+)?(?:px|pt|em|rem|%|vh|vw)\b/.test(CONFIG.satelliteCaptionFont) ? "font" : "fontFamily"] = CONFIG.satelliteCaptionFont;
    }
  }
  panels.forEach(panel => {
    const marker = element("button", "panel-marker", panel);
    marker.type = "button";
    marker.style.left = `${CONFIG.panelPositions[panel][0]}%`;
    marker.style.top = `${CONFIG.panelPositions[panel][1]}%`;
    marker.dataset.panel = panel;
    marker.setAttribute("aria-label", t("selectPanel", {panel}));
    marker.addEventListener("click", () => togglePanel(panel));
    $("panel-markers").append(marker);
    const chip = element("button", "chip", panel);
    chip.type = "button"; chip.dataset.panel = panel;
    chip.setAttribute("aria-label", t("selectPanel", {panel}));
    chip.addEventListener("click", () => togglePanel(panel));
    $("selection-chips").append(chip);
  });
  $("select-all").addEventListener("click", () => {
    const available = currentDataset()?.valid_channels?.filter(p => panels.includes(p)) || panels;
    state.selected = new Set(available.every(p => state.selected.has(p)) ? [] : available);
    renderSelection(); renderViewer();
  });
  $("latest-tab").addEventListener("click", () => { leaveCalendar("latest"); state.historyId = null; showHistory(false); renderViewer(); });
  $("summary-toggle").addEventListener("click", () => { state.summaryView = true; renderViewer(); });
  $("detector-mode").addEventListener("click", () => { state.summaryView = false; renderViewer(); });
  $("history-select").addEventListener("change", event => { state.historyId = event.target.value; renderViewer(); });
  $("visualization-select").addEventListener("change", event => {
    state.plotId = event.target.value;
    state.plotChoices[state.summaryView ? "summary" : "detector"] = state.plotId;
    renderViewer();
  });
  $("view-daily-summary").addEventListener("click", viewDatasetDailySummary);
  $("history-tab").addEventListener("click", () => {
    leaveCalendar("history");
    if (!state.historyId) state.historyId = state.history.datasets[0]?.id || null;
    showHistory(true);
    renderViewer();
  });
  $("calendar-tab").addEventListener("click", () => { openCalendar(); });
  document.querySelector(".latest-analysis-link").addEventListener("click", event => {
    if (!state.history.datasets.length) { event.preventDefault(); return; }
    leaveCalendar("latest"); state.historyId = null; state.summaryView = false;
  });
  $("overview-view-today").addEventListener("click", viewTodaySummary);
  initCoincidenceControls();
  $("archive-date").addEventListener("change", event => loadArchiveDay(event.target.value));
  $("archive-version").addEventListener("change", event => chooseArchiveChunk(archive.entry.id, event.target.value));
  $("archive-chunk").addEventListener("change", event => chooseArchiveChunk(event.target.value));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  $("language-select").addEventListener("change", event => applyLanguage(event.target.value));
  window.addEventListener("hashchange", applyRoute);
  applyRoute();
  applyLanguage(language, false);
  document.documentElement.classList.remove("i18n-pending");
  refresh();
  setInterval(refresh, CONFIG.refreshMs);
}

function imageWithFallback(img, desired, fallback, alt, onFallback) {
  img.alt = alt;
  img.dataset.imageSource = desired;
  // Probe first so a missing PNG never leaves a broken-image icon on screen.
  const probe = new Image();
  probe.onload = () => { if (img.dataset.imageSource === desired) img.src = desired; };
  probe.onerror = () => {
    if (img.dataset.imageSource !== desired) return;
    img.src = fallback; if (onFallback) onFallback();
  };
  probe.src = desired;
}
function togglePanel(panel) { state.selected.has(panel) ? state.selected.delete(panel) : state.selected.add(panel); renderSelection(); renderViewer(); }
function renderSelection() {
  const dataset = currentDataset();
  document.querySelectorAll("[data-panel]").forEach(node => {
    const unavailable = Array.isArray(dataset?.valid_channels) && !dataset.valid_channels.includes(node.dataset.panel);
    node.disabled = unavailable;
    node.dataset.unavailable = String(unavailable);
    node.setAttribute("aria-label", `${t("selectPanel", {panel:node.dataset.panel})}${unavailable ? ` · ${I18N.coincStateUnavailable}` : ""}`);
    const selected = state.selected.has(node.dataset.panel);
    node.setAttribute("aria-pressed", String(selected)); node.classList.toggle("selected", selected);
  });
  const available = dataset?.valid_channels?.filter(p => panels.includes(p)) || panels;
  $("select-all").textContent = available.every(p => state.selected.has(p)) ? I18N.clearAll : I18N.selectAll;
  $("selection-summary").textContent = state.selected.size ? t("selectedCombination", {panels:selection(), kind:state.selected.size === 1 ? I18N.single : t("coincidence", {count:state.selected.size})}) : I18N.noSelection;
}
function parseStatusTimestamp(raw) {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? new Date(parsed) : null;
}
function isValidStatusPayload(data) {
  return Boolean(data && typeof data === "object" && !Array.isArray(data) && data.panels && typeof data.panels === "object" && !Array.isArray(data.panels));
}
function statusObservationDate(data) {
  return parseStatusTimestamp(data?.observed_at)
    || parseStatusTimestamp(data?.lifecycle?.observed_at)
    || parseStatusTimestamp(data?.updated_at);
}
function statusStaleAfterMs(data) {
  const sec = Number(data?.freshness?.stale_after_seconds);
  return Number.isFinite(sec) && sec > 0 ? sec * 1000 : DEFAULT_STALE_AFTER_MS;
}
function acceptStatusPayload(data) {
  if (!isValidStatusPayload(data)) {
    state.statusMalformed = true;
    state.status = null;
    return;
  }
  state.statusMalformed = false;
  state.statusError = false;
  const obs = statusObservationDate(data);
  const obsMs = obs ? +obs : null;
  // Reject strictly older cached/out-of-order telemetry responses once a newer timestamp is accepted.
  if (obsMs !== null && state.statusAcceptedAtMs !== null && obsMs < state.statusAcceptedAtMs) {
    return;
  }
  if (obsMs !== null) state.statusAcceptedAtMs = obsMs;
  state.status = data;
}
function renderStatus() {
  $("panel-status").replaceChildren();
  const statusNote = $("status-note");
  $("status-heading").textContent = I18N.overviewDetectors;
  const data = state.status;
  const nowMs = Date.now();
  const obsDate = data ? statusObservationDate(data) : null;
  const pubDate = data ? parseStatusTimestamp(data.updated_at) : null;
  const staleAfterMs = statusStaleAfterMs(data);

  let telemetryProblem = null;
  if (!data) {
    telemetryProblem = state.statusMalformed ? "malformed" : "missing";
  } else if (!obsDate) {
    telemetryProblem = "invalid_timestamp";
  } else if (+obsDate - nowMs > MAX_FUTURE_SKEW_MS) {
    telemetryProblem = "clock_skew";
  }
  const ageMs = obsDate ? nowMs - (+obsDate) : Infinity;
  const isStale = Boolean(!telemetryProblem && ageMs > staleAfterMs);
  const obsTimeStr = obsDate ? formatTime(obsDate, {month:"short", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit"}) : "";

  const effectiveStates = [];
  const rawStates = [];
  panels.forEach(panel => {
    const info = data?.panels?.[panel];
    const rawStatus = typeof info?.status === "string" ? info.status : null;
    const supported = rawStatus !== null && SUPPORTED_STATUSES.has(rawStatus);
    let effective = "unknown";
    let detailKey = info?.detail || null;

    if (telemetryProblem) {
      effective = "unknown";
      detailKey = telemetryProblem === "missing" ? "stale_telemetry" : "invalid_runtime_state";
    } else if (!supported) {
      effective = "unknown";
      detailKey = "unsupported_status";
    } else if (isStale && ["Running", "Waiting", "Stopping"].includes(rawStatus)) {
      effective = "unknown";
      detailKey = "stale_telemetry";
    } else {
      effective = rawStatus.toLowerCase();
    }

    effectiveStates.push(effective);
    if (supported) rawStates.push(rawStatus.toLowerCase());

    const row = element("div", "status-item");
    const detailText = (detailKey && I18N.details[detailKey]) || I18N[effective];
    let tooltip = detailText;
    if (isStale && supported && ["Running", "Waiting", "Stopping"].includes(rawStatus)) {
      tooltip = t("staleStatus", {state: I18N[rawStatus.toLowerCase()], time: obsTimeStr});
    } else if (obsTimeStr) {
      tooltip = `${detailText} · ${t("lastObservedAt", {time: obsTimeStr})}`;
    }
    row.title = tooltip;
    row.dataset.status = effective;
    if (rawStatus) row.dataset.reportedStatus = rawStatus.toLowerCase();
    row.append(element("span", "panel-letter", panel), element("span", `state ${effective}`, I18N[effective]));
    row.setAttribute("aria-label", `${t("panel", {panel})}: ${I18N[effective]}. ${tooltip}`);
    $("panel-status").append(row);
  });

  if (telemetryProblem === "missing") {
    statusNote.textContent = state.statusError ? I18N.statusUnknownMissing : I18N.statusWaiting;
  } else if (telemetryProblem === "malformed") {
    statusNote.textContent = I18N.statusUnknownMalformed;
  } else if (telemetryProblem === "invalid_timestamp" || telemetryProblem === "clock_skew") {
    statusNote.textContent = I18N.statusUnknownClockSkew;
  } else {
    const lifecycleRaw = typeof data.lifecycle?.state === "string" && SUPPORTED_STATUSES.has(data.lifecycle.state)
      ? data.lifecycle.state.toLowerCase()
      : null;
    const allStopped = effectiveStates.every(s => s === "stopped");
    const anyError = effectiveStates.includes("error");
    const anyStopping = effectiveStates.includes("stopping");
    if (isStale && !allStopped) {
      const lastLabel = I18N[lifecycleRaw || rawStates[0] || "unknown"];
      statusNote.textContent = t("staleStatus", {state: lastLabel, time: obsTimeStr});
    } else if (allStopped) {
      statusNote.textContent = isStale
        ? t("statusStoppedOld", {time: obsTimeStr})
        : t("statusStoppedFresh", {time: obsTimeStr});
    } else if (anyStopping) {
      statusNote.textContent = t("statusStopping", {time: obsTimeStr});
    } else if (anyError) {
      statusNote.textContent = t("statusError", {time: obsTimeStr});
    } else if (data.observed_dataset) {
      statusNote.textContent = t("statusObserved", {id: data.observed_dataset});
    } else if (lifecycleRaw) {
      statusNote.textContent = I18N.overviewNoObservedDataset;
    } else {
      statusNote.textContent = I18N.statusWaiting;
    }
  }

  renderAcquisitionStatus({data, telemetryProblem, isStale, obsDate});
  const displayDate = obsDate || pubDate;
  $("updated-at").textContent = displayDate
    ? t("lastUpdated", {time:formatTime(displayDate, {month:"short", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit"})})
    : I18N.notPublished;
}
function plotLabel(id) {
  if (I18N.plotNames[id]) return I18N.plotNames[id];
  const prefix = Object.keys(I18N.plotNames).sort((a,b) => b.length-a.length).find(key => id.startsWith(key + "_"));
  if (prefix) {
    const suffix = id.slice(prefix.length + 1);
    return suffix === "ALL" ? I18N.plotNames[prefix] : `${I18N.plotNames[prefix]} · ${suffix.replace(/^Channel_/, "").replaceAll("_", "-")}`;
  }
  return id; // Unknown filenames are data supplied by the analysis manifest.
}
function showHistory(open) {
  $("history-list").hidden = !open;
  $("history-tab").setAttribute("aria-expanded", String(open));
  if (open) renderHistory();
}
function measurementMs(dataset) {
  const raw = dataset?.timestamp;
  const ms = typeof raw === "string" && /(?:Z|[+-]\d{2}:\d{2})$/.test(raw) ? Date.parse(raw) : NaN;
  return Number.isFinite(ms) ? ms : datasetStartTime(dataset);
}
function measurementLabel(dataset) {
  const ms = measurementMs(dataset);
  if (!Number.isFinite(ms)) return I18N.noDataset;
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {timeZone:"America/Lima", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"}).formatToParts(new Date(ms)).map(p=>[p.type,p.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}
function renderHistory() {
  const select = $("history-select");
  select.replaceChildren(new Option(I18N.recentChunks, ""));
  for (const dataset of state.history.datasets) select.add(new Option(measurementLabel(dataset), dataset.id));
  select.value = state.historyId || "";
  select.disabled = !state.history.datasets.length;
}
function renderViewer() {
  // Hidden telemetry/translation updates must not load or clear the analysis iframe.
  if (state.page !== "analysis") return;
  $("latest-tab").setAttribute("aria-pressed", String(state.mode === "latest"));
  $("history-tab").setAttribute("aria-pressed", String(state.mode === "history"));
  $("calendar-tab").setAttribute("aria-pressed", String(state.mode === "calendar"));
  showHistory(state.mode === "history");
  $("dataset-source-note").textContent = "";
  const dataset = currentDataset();
  const hasSummary = Boolean(dataset?.summary?.plots?.length);
  const showingSummary = Boolean(state.summaryView);
  const key = showingSummary ? "summary" : selection();
  $("summary-toggle").disabled = !hasSummary;
  $("summary-toggle").setAttribute("aria-pressed", String(showingSummary));
  $("detector-mode").setAttribute("aria-pressed", String(!showingSummary));
  $("detector-controls").hidden = showingSummary;
  document.querySelector(".analysis-options").classList.toggle("summary-mode", showingSummary);
  $("analysis-scope-note").hidden = !showingSummary;
  $("plot-frame").title = t("plotFrame", {panels:showingSummary ? I18N.summaryView : key});
  renderSelection();
  renderTemperature();
  const unsupported = !showingSummary && Array.isArray(dataset?.valid_channels) && [...state.selected].some(p => !dataset.valid_channels.includes(p));
  const set = unsupported ? null : showingSummary ? dataset?.summary : dataset?.panel_sets?.[key];
  const plots = (set?.plots || [])
    .filter(plot => /^[\w.-]+\.html$/.test(plot.filename) && plot.id)
    .map(plot => ({...plot, panelKey: key, label: plotLabel(plot.id)}));
  const mode = showingSummary ? "summary" : "detector";
  const previous = state.plotChoices[mode];
  state.plotId = plots.some(p => p.id === previous) ? previous : plots[0]?.id || null;
  state.plotChoices[mode] = state.plotId;
  $("viewer-title").textContent = showingSummary ? I18N.summaryView : !key ? I18N.noSelection : t(state.selected.size === 1 ? "panel" : "panels", {panel:key, panels:key.replaceAll("-", " + ")});
  const identity = dataset || (state.mode === "calendar" ? archive.entry : null);
  $("dataset-label").textContent = identity ? `${measurementLabel(identity)} (America/Lima) | ${identity.id}` : I18N.noDataset;
  $("plot-caption").textContent = plots.length ? t("availablePlots", {count:plots.length}) : I18N.noPlots;
  const selector = $("visualization-select");
  selector.replaceChildren();
  for (const plot of plots) selector.add(new Option(plot.label, plot.id));
  if (!plots.length) selector.add(new Option(I18N.noPlots, ""));
  selector.value = state.plotId || "";
  selector.disabled = !plots.length;
  renderDatasetMetadata(dataset, set, showingSummary);
  if (state.mode === "calendar" && !dataset) return emptyPlot(archive.message || "archiveChoose", archive.message || "archiveChoose");
  if (!key) return emptyPlot("noSelection", "noSelectionDescription");
  if (!dataset) return emptyPlot(state.mode === "history" ? "missingHistory" : "waitingTitle", state.mode === "history" ? "historyExpired" : "waitingDescription");
  if (!set || set.state === "unavailable") {
    const reason = set?.reason === "unverified_calibration" ? "coincUnverified" : set?.reason === "invalid_timing" ? "coincInvalidTiming" : set?.reason === "not_analyzed" ? "unprocessedSet" : "noSetDescription";
    return emptyPlot("resultUnavailable", reason);
  }
  const plot = plots.find(item => item.id === state.plotId);
  if (!plot) return emptyPlot("missingPlotTitle", "missingPlotDescription");
  if (!/^\d{6}_\d{6}$/.test(dataset.id)) return emptyPlot("failedTitle", "failedDescription");
  const plotKey = plot.panelKey || key;
  const url = `${CONFIG.dataRoot}plots/${dataset.id}/${plotKey}/${encodeURIComponent(plot.filename)}`;
  loadPlot(url, plotKey, state.mode === "calendar" ? {entry:archive.entry, dataset, filename:plot.filename} : null);
}
function renderDatasetMetadata(dataset, set, summary) {
  const identity = dataset || (state.mode === "calendar" ? archive.entry : null);
  const analysis = dataset?.analysis || {};
  const acquisition = dataset?.acquisition || {};
  $("view-daily-summary").disabled = !Number.isFinite(measurementMs(identity));
  const provenanceParts = [];
  if (dataset) {
    if (typeof analysis.algorithm_revision === "string") provenanceParts.push(analysis.algorithm_revision);
    else provenanceParts.push(analysis.analyzer_version === "1.0.0rc3" ? I18N.legacyResult : I18N.coincConfigUnknown);
    if (Number.isFinite(analysis.coincidence_window_ns) && analysis.coincidence_window_ns > 0) provenanceParts.push(`±${analysis.coincidence_window_ns} ns`);
    if (typeof analysis.timing_quality === "string" && analysis.timing_quality !== "valid") provenanceParts.push(overviewQuality(analysis.timing_quality));
  }
  $("analysis-provenance").textContent = !identity ? "" : !dataset ? (archive.message === "archiveLoading" ? I18N.loadingTitle : "") : provenanceParts.join(" · ");
  $("analysis-qualification").textContent = dataset && typeof analysis.algorithm_revision !== "string" ? I18N.revisionUnknown : "";
  const statusEl = $("analysis-result-status");
  statusEl.textContent = !dataset ? "" : set?.state === "unavailable"
    ? `${I18N.resultUnavailable} · ${set.reason === "not_analyzed" ? I18N.coincStateNotAnalyzed : availabilityLabel(set.reason)}`
    : !summary && Number.isSafeInteger(set?.events) && set.events >= 0 ? t(set.events === 0 ? "resultZero" : "resultCount", {count:set.events})
    : set?.plots?.length ? I18N.resultReady : I18N.noPlots;
  statusEl.dataset.hasCount = String(Boolean(dataset && set?.state !== "unavailable" && !summary && Number.isSafeInteger(set?.events) && set.events >= 0));
  const list = $("analysis-metadata"); list.replaceChildren();
  if (!identity) return;
  const add = (label, value) => {
    if (value === undefined || value === null || value === "") return;
    list.append(element("dt", "", label), element("dd", "", String(value)));
  };
  const numeric = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
  add(I18N.chunkId, identity.id);
  add(I18N.measurementTime, measurementLabel(identity));
  add(I18N.nominalDuration, numeric(acquisition.configured_chunk_size_seconds));
  add(I18N.measuredDuration, numeric(acquisition.measured_duration_seconds));
  add(I18N.algorithmRevision, analysis.algorithm_revision);
  add(I18N.analyzerVersion, analysis.analyzer_version);
  add(I18N.coincidenceWindow, numeric(analysis.coincidence_window_ns));
  add(I18N.timingQuality, analysis.timing_quality);
  add(I18N.calibrationStatus, analysis.clock_calibration?.quality_state);
  add(I18N.availableChannels, Array.isArray(dataset?.valid_channels) ? dataset.valid_channels.join(" · ") : null);
  add(I18N.baselineSettings, analysis.baseline_mode ? `${analysis.baseline_mode}${analysis.baseline_value_adc !== undefined ? ` · ${analysis.baseline_value_adc}` : ""}` : null);
  add(I18N.publication, state.mode === "calendar" ? `${archive.entry?.storage || ""}${archive.entry?.commit ? ` · ${archive.entry.commit}` : ""}` : state.mode === "latest" ? I18N.latestChunk : I18N.recentChunks);
}

async function viewDatasetDailySummary() {
  const dataset = currentDataset() || (state.mode === "calendar" ? archive.entry : null);
  const ms = measurementMs(dataset);
  if (!Number.isFinite(ms)) return;
  const mod = await getCoincModule();
  coinc.summaryMode = "daily";
  coinc.dailyDate = mod.limaDateString(new Date(ms));
  coinc.bucketFilter = null;
  location.hash = "coincidence-summary";
  loadCoincidencePeriod();
}

function emptyPlot(title, description) {
  $("plot-stage").dataset.loading = String(title === "loadingTitle");
  $("plot-frame").setAttribute("aria-busy", String(title === "loadingTitle"));
  $("plot-stage").classList.add("is-empty");
  if (state.fullPlotUrl) { URL.revokeObjectURL(state.fullPlotUrl); state.fullPlotUrl = null; }
  frameAbort?.abort(); state.frameRequest++;
  state.frameUrl = null; state.pendingFrameUrl = null; $("plot-frame").hidden = true; $("plot-frame").removeAttribute("src");
  $("plot-frame").removeAttribute("srcdoc");
  $("open-plot").hidden = true; $("plot-empty").hidden = false;
  $("empty-title").textContent = I18N[title]; $("empty-description").textContent = I18N[description];
}
async function loadPlot(url, key, historical = null) {
  const identity = historical ? `archive:${historical.entry.commit}:${url}` : url;
  if (identity === state.frameUrl || identity === state.pendingFrameUrl) {
    if (identity === state.pendingFrameUrl) {
      $("empty-title").textContent = I18N.loadingTitle; $("empty-description").textContent = I18N.loadingDescription;
    }
    return;
  }
  emptyPlot("loadingTitle", "loadingDescription");
  const request = ++state.frameRequest;
  state.pendingFrameUrl = identity;
  frameAbort = new AbortController();
  try {
    let html, source = url;
    const signal = AbortSignal.any([frameAbort.signal, AbortSignal.timeout(15000)]);
    if (historical) {
      const loader = await import("./archive_loader.mjs");
      const result = await loader.archivePlot(historical.entry, historical.dataset, key, historical.filename,
        {signal, themedPlotDocument});
      html = result.srcdoc;
      source = result.url;
    } else {
      const response = await fetch(url, {cache:"no-cache", signal});
      if (!response.ok) throw new Error(String(response.status));
      html = themedPlotDocument(await response.text(), url);
    }
    if (request !== state.frameRequest) return;
    state.frameUrl = identity;
    const frame = $("plot-frame");
    frame.title = t("plotFrame", {panels:key === "summary" ? I18N.summaryView : key});
    frame.hidden = false;
    {
      // A sandboxed iframe reports readiness without exposing its DOM to the dashboard.
      const token = crypto.getRandomValues(new Uint32Array(4)).join("-");
      const needsPlotly = html.includes("Plotly.newPlot(");
      const script = `<script>window.addEventListener("load", async () => {
        for (let i = 0; i < 40; i++) {
          if (!${needsPlotly} || (window.Plotly && document.querySelector(".plotly-graph-div")?._fullLayout)) {
            parent.postMessage({archiveReady:${JSON.stringify(token)}}, "*");
            return;
          }
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      });</script>`;
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => finish(new Error("Plotly did not render")), 10000);
        const abort = () => finish(signal.reason);
        function finish(error) {
          clearTimeout(timeout);
          window.removeEventListener("message", ready);
          signal.removeEventListener("abort", abort);
          if (error) reject(error); else resolve();
        }
        function ready(event) {
          if (event.source === frame.contentWindow && event.data?.archiveReady === token) finish();
        }
        window.addEventListener("message", ready);
        signal.addEventListener("abort", abort, {once:true});
        if (signal.aborted) abort();
        else frame.srcdoc = html.replace("</head>", script + "</head>");
      });
      if (request !== state.frameRequest) return;
    }
    state.pendingFrameUrl = null;
    $("plot-stage").dataset.loading = "false";
    $("plot-frame").setAttribute("aria-busy", "false");
    $("plot-stage").classList.remove("is-empty");
    $("plot-empty").hidden = true;
    $("open-plot").href = source;
    // Raw GitHub HTML is text/plain and is displayed through srcdoc.
    if (historical?.entry.storage === "git-history") {
      if (state.fullPlotUrl) URL.revokeObjectURL(state.fullPlotUrl);
      const full = document.implementation.createHTMLDocument(frame.title);
      const meta = full.createElement("meta"); meta.name = "viewport"; meta.content = "width=device-width, initial-scale=1"; full.head.append(meta);
      const isolated = full.createElement("iframe");
      isolated.title = frame.title; isolated.setAttribute("sandbox", "allow-scripts allow-downloads");
      isolated.srcdoc = frame.srcdoc; isolated.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0";
      full.body.append(isolated);
      state.fullPlotUrl = URL.createObjectURL(new Blob([full.documentElement.outerHTML], {type:"text/html"}));
      $("open-plot").href = state.fullPlotUrl;
    }
    $("open-plot").hidden = false;
  } catch (error) {
    if (error.name !== "AbortError" && request === state.frameRequest) emptyPlot("failedTitle", "failedDescription");
  }
}
function svgNode(tag, attributes, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (text !== undefined) node.textContent = text;
  return node;
}
// Keep the same SVG line and point nodes across polls. Only coordinates change.
let temperatureChart;
function getTemperatureChart() {
  if (temperatureChart) return temperatureChart;
  const svg = $("temperature-chart");
  const axes = svgNode("g", {}), dots = svgNode("g", {});
  const yLabels = [], xLabels = [];
  for (let i=0; i<3; i++) {
    const y = 112 - i * 49;
    axes.append(svgNode("line", {class:"temperature-grid",x1:30,y1:y,x2:628,y2:y,"stroke-dasharray":"3 5"}));
    const label = svgNode("text", {x:20,y:y+3,"text-anchor":"end"});
    yLabels.push(label); axes.append(label);
  }
  for (let i=0; i<4; i++) {
    const label = svgNode("text", {x:30+594*i/3,y:139,"text-anchor":i===0?"start":i===3?"end":"middle"});
    xLabels.push(label); axes.append(label);
  }
  const line = svgNode("polyline", {id:"temperature-line",fill:"none",stroke:CONFIG.panelColors.A,"stroke-width":2,"stroke-linejoin":"round"});
  const band = svgNode("rect", {id:"temperature-dataset-band",y:14,height:98,"fill-opacity":0.23,"pointer-events":"none"});
  const bandLabel = svgNode("text", {id:"temperature-dataset-label",y:10,"text-anchor":"middle","pointer-events":"none"});
  bandLabel.style.fontWeight = "600";
  // The duration rectangle sits behind the grid and readings; its label sits above them.
  svg.append(band, axes, line, dots, bandLabel);
  temperatureChart = {axes, line, dots, band, bandLabel, bandPosition:null,
    yLabels, xLabels, nodes:new Map(), positions:new Map(), animation:null, signature:null};
  return temperatureChart;
}
function renderTemperature() {
  const chart = getTemperatureChart(), data = state.temperature;
  const interval = null; // This chart is the published sensor series, not an analysis selection.
  const signature = JSON.stringify([data, state.history.timezone || CONFIG.timezone, interval, language]);
  if (signature === chart.signature) return; // No redraw or animation for identical data.
  chart.signature = signature;
  cancelAnimationFrame(chart.animation);
  const samples = (data?.samples || []).map(row => ({...row, time:+new Date(row.timestamp)}))
    .filter(row => Number.isFinite(row.time) && Number.isFinite(row.celsius)).sort((a,b) => a.time-b.time);
  $("temperature-graph").hidden = samples.length === 0;
  $("temperature-reading-time").textContent = samples.length ? t("temperatureReadingTime", {time:overviewTime(samples.at(-1).timestamp)}) : I18N.temperatureEmpty;
  const mock = data?.source_state === "mock";
  const seriesName = mock ? I18N.mockSensor : I18N.pt100;
  $("temperature-badge").textContent = mock ? I18N.mock : data?.source_state === "error" ? I18N.temperatureError : I18N.sensorData;
  $("temperature-badge").dataset.state = mock || data?.source_state === "error" ? "warning" : "neutral";
  const intervalHasReadings = interval && samples.some(row => row.time >= interval.start && row.time <= interval.end);
  $("temperature-caption").textContent = interval && !intervalHasReadings ? I18N.selectedPeriodEmpty : mock ? I18N.mockCaption : I18N.temperaturePeriod;
  $("chart-empty").textContent = samples.length ? "" : I18N.temperatureEmpty;
  $("temperature-value").textContent = samples.length ? samples.at(-1).celsius.toFixed(1) : "—";
  $("temperature-legend").textContent = samples.length ? seriesName : "";
  chart.band.style.display = chart.bandLabel.style.display = interval ? "" : "none";
  chart.bandLabel.textContent = interval ? t("selectedDataset", {id:interval.id}) : "";
  if (!interval) chart.bandPosition = null;
  chart.axes.style.display = samples.length || interval ? "" : "none";
  if (!samples.length && !interval) {
    chart.line.removeAttribute("points");
    chart.dots.replaceChildren(); chart.nodes.clear(); chart.positions.clear();
    return;
  }
  const minimum = samples.length ? Math.floor(samples.reduce((value,row) => Math.min(value,row.celsius), Infinity) - 1) : 0;
  const maximum = samples.length ? Math.ceil(samples.reduce((value,row) => Math.max(value,row.celsius), -Infinity) + 1) : 1;
  // Include the entire selected interval, even when it extends beyond available readings.
  // This changes only the display range; sensor data retention remains independent.
  const first = Math.min(samples[0]?.time ?? Infinity, interval?.start ?? Infinity);
  const last = Math.max(samples.at(-1)?.time ?? -Infinity, interval?.end ?? -Infinity);
  const x = time => 30 + (time - first) / Math.max(1,last - first) * 594;
  const y = value => 112 - (value - minimum) / (maximum - minimum) * 98;
  chart.yLabels.forEach((label,i) => { label.textContent = samples.length ? Math.round(minimum + (maximum-minimum)*i/2) : ""; });
  const timeLabelOptions = last-first >= 86400000 ? {month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"} : {hour:"2-digit",minute:"2-digit"};
  chart.xLabels.forEach((label,i) => { label.textContent = formatTime(new Date(first+(last-first)*i/3), timeLabelOptions); });
  const previousEnd = [...chart.positions.values()].at(-1);
  const targets = new Map(samples.map(row => [row.time, {x:x(row.time), y:y(row.celsius)}]));
  const starts = new Map();
  for (const [key, node] of chart.nodes) {
    if (!targets.has(key)) { node.remove(); chart.nodes.delete(key); }
  }
  for (const row of samples) {
    starts.set(row.time, chart.positions.get(row.time) || previousEnd || targets.get(row.time));
    let dot = chart.nodes.get(row.time);
    if (!dot) {
      dot = svgNode("circle", {class:"temperature-dot",r:2.5,opacity:.8,"data-time":row.time});
      dot.append(svgNode("title", {})); chart.dots.append(dot); chart.nodes.set(row.time,dot);
    }
    dot.firstChild.textContent = `${seriesName} · ${row.celsius.toFixed(1)} ${I18N.celsius} · ${formatTime(new Date(row.time), {month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"})}`;
  }
  const bandTarget = interval ? {x:x(interval.start), width:x(interval.end)-x(interval.start)} : null;
  const bandStart = chart.bandPosition || bandTarget;
  const labelHalfWidth = interval ? Math.min(chart.bandLabel.getComputedTextLength()/2, 297) : 0;
  const duration = (previousEnd || chart.bandPosition) && !matchMedia("(prefers-reduced-motion: reduce)").matches ? CONFIG.temperatureTransitionMs : 0;
  const began = performance.now();
  function draw(now) {
    const progress = duration ? Math.min(1,(now-began)/duration) : 1;
    const fraction = 1 - (1-progress)**3;
    const points = [];
    chart.positions.clear();
    for (const [key, target] of targets) {
      const start = starts.get(key);
      const point = {x:start.x+(target.x-start.x)*fraction, y:start.y+(target.y-start.y)*fraction};
      chart.positions.set(key,point);
      points.push(`${point.x.toFixed(2)},${point.y.toFixed(2)}`);
      const dot = chart.nodes.get(key);
      dot.setAttribute("cx",point.x); dot.setAttribute("cy",point.y);
    }
    chart.line.setAttribute("points",points.join(" "));
    if (bandTarget) {
      const position = {x:bandStart.x+(bandTarget.x-bandStart.x)*fraction,
        width:bandStart.width+(bandTarget.width-bandStart.width)*fraction};
      chart.bandPosition = position;
      chart.band.setAttribute("x",position.x);
      chart.band.setAttribute("width",position.width);
      chart.bandLabel.setAttribute("x",Math.max(30+labelHalfWidth, Math.min(624-labelHalfWidth, position.x+position.width/2)));
    }
    chart.animation = progress < 1 ? requestAnimationFrame(draw) : null;
  }
  draw(began);
}
let refreshing = false;
async function refresh() {
  if (refreshing || document.hidden) return;
  refreshing = true;
  let historyChanged = false;
  const requests = ["history_index.json", "status.json", "temperature.json"];
  try {
    const results = await Promise.allSettled(requests.map(async file => {
      const response = await fetch(CONFIG.dataRoot + file, {cache:"no-store", signal:AbortSignal.timeout(15000)});
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      if (file === "temperature.json") {
        state.temperature = data;
        renderTemperature();
      }
      return data;
    }));
    const manifest = results[0].status === "fulfilled" ? results[0].value : null;
    // A deployment reset publishes []: clear open dashboards as well as fresh pages.
    const resetHistory = Array.isArray(manifest) && manifest.length === 0;
    const history = resetHistory
      ? {datasets:[], latest:null, timezone:state.history.timezone || CONFIG.timezone} : manifest;
    if (Array.isArray(history?.datasets)) {
      const signature = JSON.stringify(history);
      if (signature !== state.manifestSignature) {
        historyChanged = true;
        state.manifestSignature = signature; state.history = history;
        if (resetHistory && state.mode !== "calendar") {
          state.mode = "latest"; state.historyId = null; state.plotId = null;
          showHistory(false);
        }
        renderHistory(); if (state.mode !== "calendar") renderViewer();
      } else if (!state.frameUrl && state.mode !== "calendar") renderViewer();
    }
    if (results[1].status === "fulfilled") {
      acceptStatusPayload(results[1].value);
    } else {
      state.statusError = true;
    }
    renderStatus();
    if (results[2].status === "fulfilled") renderTemperature(); // Also catch a changed display timezone.
    const failed = results.some(result => result.status === "rejected");
    state.connectionFailed = failed;
    renderConnection();
    overviewDaily.pollReady = true;
    refreshOverview({historyChanged});
  } finally { refreshing = false; }
}
const archive = {calendar:null, date:"", chunks:[], entry:null, manifest:null, message:"archiveChoose", count:null};
let archiveAbort;

function leaveCalendar(mode) {
  if (state.mode === "calendar") {
    archiveAbort?.abort();
    if (archive.message === "archiveLoading") archive.message = "archiveChoose";
  }
  state.mode = mode;
  renderCalendar();
  renderStatus();
}

function archiveRequest() {
  archiveAbort?.abort();
  archiveAbort = new AbortController();
  const request = archiveAbort;
  return {signal:AbortSignal.any([request.signal, AbortSignal.timeout(15000)]),
          active:() => state.mode === "calendar" && archiveAbort === request && !request.signal.aborted};
}

async function archiveJson(path, signal) {
  const response = await fetch(CONFIG.dataRoot + "archive/" + path, {signal, cache:"no-cache"});
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

// Shared records stay in the existing calendar/day caches. Only in-flight work
// and successful fetch timestamps are tracked here; consumers cancel independently.
const archiveFlights = new Map(), archiveFetchedAt = new Map();
function archiveResource(path, signal, {force = false} = {}) {
  if (signal?.aborted) return Promise.reject(signal.reason);
  const date = /^days\/(\d{4}-\d{2}-\d{2})\.json$/.exec(path)?.[1];
  const cached = date ? (coinc.dayCache.has(date) ? {version:1, date, chunks:coinc.dayCache.get(date)} : null) : archive.calendar;
  let flight = archiveFlights.get(path);
  if (!flight && !force && cached) return Promise.resolve(cached);
  if (!flight) {
    const controller = new AbortController();
    flight = {controller, users:0};
    const owner = flight;
    flight.promise = archiveJson(path, AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]))
      .then(data => {
        if (controller.signal.aborted) throw controller.signal.reason;
        if (data.version !== 1 || (date ? data.date !== date || !Array.isArray(data.chunks) : data.timezone !== "America/Lima" || !data.days || typeof data.days !== "object" || Array.isArray(data.days))) throw new Error("Invalid archive index");
        if (date) coinc.dayCache.set(date, data.chunks);
        else { archive.calendar = data; coinc.calendar = data; }
        archiveFetchedAt.set(path, Date.now());
        return data;
      }).finally(() => { if (archiveFlights.get(path) === owner) archiveFlights.delete(path); });
    archiveFlights.set(path, flight);
  }
  flight.users++;
  return new Promise((resolve, reject) => {
    let settled = false;
    function finish(error, data) {
      if (settled) return;
      settled = true;
      signal?.removeEventListener("abort", abort);
      flight.users--;
      if (!flight.users && archiveFlights.get(path) === flight) {
        archiveFlights.delete(path); flight.controller.abort();
      }
      if (error) reject(error); else resolve(data);
    }
    const abort = () => finish(signal.reason);
    signal?.addEventListener("abort", abort, {once:true});
    flight.promise.then(data => finish(null, data), error => finish(error));
  });
}

const overviewDaily = {date:"", agg:null, loading:false, error:null, lastAttempt:0, historySignature:null, requestId:0, abort:null, pollReady:false};
const OVERVIEW_ARCHIVE_REFRESH_MS = 120000;

function overviewTime(value) {
  const date = typeof value === "number" ? new Date(value) : parseStatusTimestamp(value);
  return date && Number.isFinite(+date) ? measurementLabel({timestamp:date.toISOString()}) : I18N.coincStateUnavailable;
}
function overviewQuality(value) {
  if (value === "verified") return I18N.overviewVerified;
  if (value === "partial_invalid") return I18N.overviewPartialTiming;
  if (["unverified", "unverified_calibration", "pending_calibration"].includes(value)) return I18N.overviewUnverified;
  if (["invalid", "invalid_timing", "partial_invalid"].includes(value)) return I18N.overviewInvalid;
  return typeof value === "string" && value ? value : I18N.coincStateUnavailable;
}
function renderAcquisitionStatus({data, telemetryProblem, isStale, obsDate}) {
  const raw = data?.lifecycle?.state;
  const known = SUPPORTED_STATUSES.has(raw);
  const unavailable = Boolean(telemetryProblem || state.statusError);
  const current = !unavailable && !isStale && known ? raw.toLowerCase() : "unknown";
  const label = $("acquisition-state"); label.textContent = I18N[current]; label.dataset.status = current;
  $("telemetry-freshness").textContent = unavailable ? I18N.telemetryUnavailable : isStale ? I18N.telemetryStale : I18N.telemetryFresh;
  $("telemetry-observed").textContent = obsDate ? t("telemetryTimestamp", {time:overviewTime(+obsDate)}) : "";
  $("acquisition-confirmed").textContent = current === "unknown" && known && obsDate
    ? t("lastConfirmed", {state:I18N[raw.toLowerCase()]}) : "";
}
function renderOverviewLatest() {
  const dataset = state.history.datasets[0]; // Existing latest-loader contract, independent of analysis selection.
  const metadata = $("overview-latest-metadata"); metadata.replaceChildren();
  const link = document.querySelector(".latest-analysis-link");
  link.setAttribute("aria-disabled", String(!dataset));
  $("overview-latest-identity").textContent = dataset ? `${measurementLabel(dataset)} · ${dataset.id}` : I18N.noDataset;
  const analysis = dataset?.analysis || {};
  const qualityParts = [];
  if (dataset) {
    if (analysis.algorithm_revision) qualityParts.push(analysis.algorithm_revision);
    else qualityParts.push(analysis.analyzer_version === "1.0.0rc3" ? I18N.legacyResult : I18N.coincConfigUnknown);
    if (Number.isFinite(analysis.coincidence_window_ns) && analysis.coincidence_window_ns > 0) qualityParts.push(`±${analysis.coincidence_window_ns} ns`);
  }
  $("overview-latest-quality").textContent = qualityParts.join(" · ");
  $("overview-latest-qualification").textContent = dataset && !analysis.algorithm_revision ? I18N.revisionUnknown : "";
  if (!dataset) return;
  const add = (label, value) => {
    if (value === undefined || value === null || value === "") return;
    const group = element("div"); group.append(element("dt", "", label), element("dd", "", String(value))); metadata.append(group);
  };
  add(I18N.analyzerVersion, analysis.analyzer_version);
  add(I18N.coincidenceWindow, Number.isFinite(analysis.coincidence_window_ns) && analysis.coincidence_window_ns > 0 ? analysis.coincidence_window_ns : null);
  add(I18N.timingQuality, overviewQuality(analysis.timing_quality));
  add(I18N.calibrationStatus, overviewQuality(analysis.clock_calibration?.quality_state));
  if (parseStatusTimestamp(dataset?.analyzed_at)) add(I18N.analysisCompleted, overviewTime(dataset.analyzed_at));
  // Analysis completion is NOT a per-dataset publication timestamp.
  if (parseStatusTimestamp(dataset?.published_at)) add(I18N.publicationTime, overviewTime(dataset.published_at));
}
function renderOverviewDaily() {
  const date = overviewDaily.date || limaToday();
  $("overview-daily-period").textContent = t("overviewTodayDate", {date});
  const exclusive = $("overview-exclusive"), inclusive = $("overview-inclusive");
  exclusive.replaceChildren(); inclusive.replaceChildren();
  exclusive.setAttribute("aria-busy", String(overviewDaily.loading));
  inclusive.setAttribute("aria-busy", String(overviewDaily.loading));
  $("overview-daily-coverage").textContent = ""; $("overview-daily-config").textContent = ""; $("overview-daily-detail").textContent = "";
  const checked = (coinc.dayCache.has(date) ? archiveFetchedAt.get(`days/${date}.json`) : null) || archiveFetchedAt.get("calendar.json");
  $("overview-archive-freshness").textContent = checked ? t("overviewArchiveChecked", {time:overviewTime(checked)}) : I18N.overviewArchiveUnknown;
  const message = $("overview-daily-status");
  if (overviewDaily.loading) { message.textContent = I18N.coincLoading; return; }
  if (overviewDaily.error) { message.textContent = I18N.overviewArchiveError; return; }
  if (!overviewDaily.agg) { message.textContent = I18N.coincLoading; return; }
  // Re-render from the shared index cache if Summary has refreshed it meanwhile.
  const range = coinc.mod.computePeriodRange("custom", {customStart:date, customEnd:date});
  const agg = coinc.mod.aggregatePeriod(coinc.dayCache.get(date) || [], range);
  overviewDaily.agg = agg;
  message.textContent = !agg.totalChunks ? I18N.coincEmptyNoChunks : !agg.chunksWithAnyAvailable ? I18N.coincUnavailableSummary
    : agg.chunksIncomplete ? I18N.coincPartialCounts : "";
  $("overview-daily-detail").textContent = !agg.totalChunks ? "" : !agg.chunksWithAnyAvailable ? I18N.coincNoIndexedCounts : "";
  const covParts = [
    t("coincPublishedShort", {count:agg.totalChunks}),
    agg.chunksWithAnyAvailable === 0 ? I18N.coincUsableZeroShort : t("coincUsableShort", {avail:agg.chunksWithAnyAvailable})
  ];
  if (agg.chunksWithAnyAvailable > 0 && agg.chunksIncomplete > 0) covParts.push(t("coincIncompleteShort", {incomplete:agg.chunksIncomplete}));
  $("overview-daily-coverage").textContent = covParts.join(" · ");
  const notes = [];
  if (agg.filteredMixedConfig) notes.push(I18N.coincMixedTotal);
  if (agg.chunksWithAnyAvailable > 0 && (agg.filteredUnknownConfig || agg.filteredItems.some(item => item.prov.isIncomplete))) notes.push(I18N.coincUnknownTotal);
  $("overview-daily-config").textContent = notes.length ? notes.join(" · ") : (agg.configurations[0] && !agg.configurations[0].isUnknown ? agg.configurations[0].label : "");
  const decorate = (node, stat) => {
    if (stat.total !== null && stat.availableChunks < agg.totalChunks) node.append(element("small", "", I18N.coincPartialTotal));
    const states = Object.keys(stat.states || {});
    if (states.includes("invalid_timing")) node.append(element("small", "", I18N.coincInvalidTiming));
    if (states.some(s => ["unverified_calibration", "pending_calibration"].includes(s))) node.append(element("small", "", I18N.coincUnverified));
    if (states.includes("malformed")) node.append(element("small", "", I18N.coincStateMalformed));
  };
  const allExclUnavailable = [2,3,4].every(n => agg.exclusiveStats[n].total === null);
  const allExclComplete = agg.totalChunks > 0 && [2,3,4].every(n => agg.exclusiveStats[n].total !== null && agg.exclusiveStats[n].availableChunks === agg.totalChunks && !Object.keys(agg.exclusiveStats[n].states || {}).length);
  for (const n of [2,3,4]) {
    const stat = agg.exclusiveStats[n], card = element("div", "overview-exclusive-card");
    card.dataset.multiplicity = String(n);
    card.append(element("span", "", t("coincExclusiveFold", {n})), element("strong", "", stat.total === null ? "\u2014" : String(stat.total)));
    if (!allExclUnavailable && !allExclComplete) card.append(element("small", "", t("coincAvailCov", {avail:stat.availableChunks, total:agg.totalChunks})));
    if(stat.total===null) { const value=card.querySelector("strong");value.classList.add("unavailable-value");value.setAttribute("aria-label",I18N.coincStateUnavailable); }
    decorate(card, stat); exclusive.append(card);
  }
  const allInclUnavailable = !agg.chunksWithAnyAvailable;
  const allInclComplete = agg.totalChunks > 0 && coinc.mod.ALL_COMBOS.every(c => {
    const s = agg.comboStats[c];
    return s.total !== null && s.availableChunks === agg.totalChunks && !Object.keys(s.states || {}).length;
  });
  for (const combo of coinc.mod.ALL_COMBOS) {
    const stat = agg.comboStats[combo], pair = element("div"); pair.dataset.combo = combo;
    pair.append(element("dt", "", combo), element("dd", "", stat.total === null ? "\u2014" : String(stat.total)));
    if (!allInclUnavailable && !allInclComplete) pair.append(element("small", "", t("coincAvailCov", {avail:stat.availableChunks, total:agg.totalChunks})));
    if(stat.total===null) { const value=pair.querySelector("dd");value.classList.add("unavailable-value");value.setAttribute("aria-label",I18N.coincStateUnavailable); }
    decorate(pair, stat); inclusive.append(pair);
  }
}
function renderOverview() {
  renderOverviewLatest(); renderOverviewDaily(); renderTemperature();
}
async function refreshOverview({historyChanged = false} = {}) {
  if (state.page !== "overview" || !overviewDaily.pollReady) return;
  renderOverviewLatest();
  const date = limaToday(), now = Date.now();
  const changed = Boolean(overviewDaily.lastAttempt && (historyChanged || overviewDaily.historySignature !== state.manifestSignature));
  const rollover = Boolean(overviewDaily.date && overviewDaily.date !== date);
  const due = !overviewDaily.lastAttempt || now - overviewDaily.lastAttempt >= OVERVIEW_ARCHIVE_REFRESH_MS;
  if (overviewDaily.loading && !rollover && !changed) return;
  if (!changed && !rollover && !due) {
    // A successful explicit Summary refresh can also recover the Overview view,
    // without issuing another request or changing the Summary query selection.
    if (overviewDaily.error && coinc.mod && coinc.dayCache.has(date) && archiveFetchedAt.get(`days/${date}.json`) > overviewDaily.lastAttempt) {
      overviewDaily.error = null;
      overviewDaily.agg = coinc.mod.aggregatePeriod(coinc.dayCache.get(date), coinc.mod.computePeriodRange("custom", {customStart:date, customEnd:date}));
    }
    renderOverviewDaily(); return;
  }
  overviewDaily.abort?.abort();
  const controller = new AbortController(), request = ++overviewDaily.requestId;
  Object.assign(overviewDaily, {abort:controller, date, loading:true, error:null, agg:null, lastAttempt:now, historySignature:state.manifestSignature});
  renderOverviewDaily();
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]);
  const active = () => request === overviewDaily.requestId && !signal.aborted;
  try {
    const mod = await getCoincModule();
    if (!active()) return;
    const force = changed || rollover || now - (archiveFetchedAt.get("calendar.json") || 0) >= OVERVIEW_ARCHIVE_REFRESH_MS;
    const calendar = await archiveResource("calendar.json", signal, {force});
    if (!active()) return;
    if (Number(calendar.days[date]) > 0) await archiveResource(`days/${date}.json`, signal, {force:force || now - (archiveFetchedAt.get(`days/${date}.json`) || 0) >= OVERVIEW_ARCHIVE_REFRESH_MS});
    if (!active()) return;
    if (!(Number(calendar.days[date]) > 0)) coinc.dayCache.delete(date);
    const range = mod.computePeriodRange("custom", {customStart:date, customEnd:date});
    overviewDaily.agg = mod.aggregatePeriod(coinc.dayCache.get(date) || [], range);
    overviewDaily.loading = false;
  } catch (error) {
    if (request !== overviewDaily.requestId || controller.signal.aborted) return;
    overviewDaily.loading = false; overviewDaily.error = "coincFailed";
  }
  if (request === overviewDaily.requestId) renderOverviewDaily();
}
async function viewTodaySummary() {
  const mod = await getCoincModule();
  coinc.summaryMode = "daily"; coinc.dailyDate = mod.limaDateString(); coinc.bucketFilter = null;
  location.hash = "coincidence-summary";
  loadCoincidencePeriod();
}

function limaToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"America/Lima", year:"numeric",
    month:"2-digit", day:"2-digit"}).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${date.year}-${date.month}-${date.day}`;
}

function renderCalendar() {
  const enabled = state.mode === "calendar";
  $("archive-controls").hidden = !enabled;
  if (!enabled) return;
  const available = Object.entries(archive.calendar?.days || {}).sort(([a], [b]) => b.localeCompare(a));
  $("archive-date").max = limaToday();
  $("archive-date").value = archive.date;
  const days = $("archive-days");
  days.replaceChildren(new Option(I18N.archiveChoose, ""));
  for (const [date, count] of available) days.append(new Option(`${date} · ${t("archiveCount", {count})}`, date));
  const selector = $("archive-chunk");
  selector.replaceChildren(new Option(I18N.archiveChunk, ""));
  for (const entry of [...archive.chunks].sort((a,b) => Date.parse(a.timestamp)-Date.parse(b.timestamp))) {
    const time = measurementLabel(entry);
    selector.add(new Option(time, entry.id));
  }
  selector.value = archive.entry?.id || "";
  selector.disabled = !archive.chunks.length;
  const version = $("archive-version");
  const selected = archive.chunks.find(entry => entry.id === archive.entry?.id);
  version.parentElement.hidden = !selected?.legacy;
  version.replaceChildren(new Option(I18N.archiveAnalyzer, "current"), new Option(I18N.archiveLegacy, "legacy"));
  version.value = archive.version || "current";
  $("archive-status").textContent = archive.message ? I18N[archive.message]
    : archive.count === null ? "" : t("archiveCount", {count:archive.count});
}

function archiveUpdate() {
  renderCalendar();
  renderViewer();
}

async function openCalendar() {
  state.mode = "calendar";
  showHistory(false);
  renderStatus();
  if (archive.calendar) {
    if (archive.date && !archive.chunks.length) await loadArchiveDay(archive.date);
    else archiveUpdate();
    return;
  }
  const request = archiveRequest();
  archive.message = "archiveLoading";
  archiveUpdate();
  try {
    const calendar = await archiveResource("calendar.json", request.signal);
    if (!request.active()) return;
    if (calendar.version !== 1 || calendar.timezone !== "America/Lima" || !calendar.days) {
      throw new Error("Invalid archive calendar");
    }
    archive.calendar = calendar;
    if (archive.date) await loadArchiveDay(archive.date);
    else {
      archive.message = "archiveChoose";
      archiveUpdate();
    }
  } catch {
    if (request.active()) {
      archive.message = "archiveFailed";
      archiveUpdate();
    }
  }
}

async function loadArchiveDay(date) {
  const request = archiveRequest();
  Object.assign(archive, {date, chunks:[], entry:null, manifest:null, count:null, version:"current"});
  const time = Date.parse(date + "T00:00:00Z");
  if (!date) archive.message = "archiveChoose";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(time)
           || new Date(time).toISOString().slice(0, 10) !== date || date > limaToday()) archive.message = "archiveInvalid";
  else if (!archive.calendar) {
    await openCalendar();
    return;
  } else if (!Object.hasOwn(archive.calendar.days, date)) archive.message = "archiveEmpty";
  else archive.message = "archiveLoading";
  archiveUpdate();
  if (archive.message !== "archiveLoading") return;
  try {
    const day = await archiveResource(`days/${date}.json`, request.signal);
    if (!request.active()) return;
    if (day.version !== 1 || day.date !== date || !Array.isArray(day.chunks)) throw new Error("Invalid archive day");
    archive.chunks = [...day.chunks].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
    archive.count = archive.chunks.length;
    archive.message = archive.count ? null : "archiveEmpty";
  } catch {
    if (request.active()) archive.message = "archiveFailed";
  }
  if (request.active()) archiveUpdate();
}

async function chooseArchiveChunk(id, version = "current") {
  const request = archiveRequest();
  const selected = archive.chunks.find(entry => entry.id === id);
  archive.entry = (version === "legacy" ? selected?.legacy : selected) || null;
  archive.version = version;
  archive.manifest = null;
  archive.message = archive.entry ? "archiveLoading" : "archiveChunk";
  archiveUpdate();
  if (!archive.entry) return;
  try {
    const loader = await import("./archive_loader.mjs");
    const manifest = await loader.archiveManifest(archive.entry, {signal:request.signal});
    if (!request.active()) return;
    archive.manifest = {...manifest, timestamp:archive.entry.timestamp};
    archive.message = null;
  } catch {
    if (request.active()) archive.message = "archiveFailed";
  }
  if (request.active()) archiveUpdate();
}

/* Cross-chunk Coincidence Summary & Event Search */
const coinc = {
  mod: null,
  summaryMode: "daily",
  dailyDate: "",
  preset: "last24h",
  presetStart: "",
  presetEnd: "",
  customStart: "",
  customEnd: "",
  configFilter: "all",
  multiSelect: false,
  matchMode: "any",
  selectedCombos: ["A-D"],
  userSelectedCombo: false,
  showZero: false,
  minCount: 1,
  sortBy: "count_desc",
  granularity: "auto",
  seriesType:"inclusive", exclusiveMultiplicity:2, showUnavailable:false, chartPage:0, chartSeries:[],
  bucketFilter: null,
  calendar: null,
  dayCache: new Map(),
  failedDates: [],
  loadedChunks: [],
  loading: false,
  errorKey: null,
  requestId: 0,
  abort: null,
  lastAgg: null,
  lastRange: null,
};

async function getCoincModule() {
  if (!coinc.mod) coinc.mod = await import("./coincidence_summary.mjs");
  return coinc.mod;
}

function initCoincidenceControls() {
  const today = limaToday();
  coinc.dailyDate = today;
  coinc.customStart = today;
  coinc.customEnd = today;
  $("coinc-start-date").value = today;
  $("coinc-end-date").value = today;
  $("coinc-start-date").max = today;
  $("coinc-end-date").max = today;
  $("coinc-daily-date").value = today;
  $("coinc-modes").addEventListener("click", event => {
    const mode = event.target.closest("[data-summary-mode]")?.dataset.summaryMode;
    if (!mode || mode === coinc.summaryMode) return;
    coinc.summaryMode = mode;
    coinc.bucketFilter = null;
    loadCoincidencePeriod();
  });
  $("coinc-daily-date").addEventListener("change", event => selectCoincidenceDate(event.target.value));
  $("coinc-prev-day").addEventListener("click", () => shiftCoincidenceDate(-1));
  $("coinc-next-day").addEventListener("click", () => shiftCoincidenceDate(1));
  $("coinc-daily-today").addEventListener("click", () => selectCoincidenceDate(limaToday()));
  $("coinc-daily-yesterday").addEventListener("click", () => selectCoincidenceDate(adjacentLimaDate(limaToday(), -1)));

  $("coinc-presets").addEventListener("click", event => {
    const btn = event.target.closest("button[data-preset]");
    if (!btn) return;
    coinc.preset = btn.dataset.preset;
    coinc.bucketFilter = null;
    updateCoincPresetButtons();
    if (coinc.preset !== "custom") loadCoincidencePeriod({ forceRefresh: false });
    else renderCoincidenceView();
  });
  $("coinc-apply-custom").addEventListener("click", () => {
    const startVal = $("coinc-start-date").value;
    const endVal = $("coinc-end-date").value;
    const edited = startVal !== coinc.presetStart || endVal !== coinc.presetEnd;
    if (coinc.preset === "custom" || edited) {
      coinc.preset = "custom";
      coinc.customStart = startVal;
      coinc.customEnd = endVal;
    }
    coinc.bucketFilter = null;
    loadCoincidencePeriod({ forceRefresh: false });
  });
  const onManualPeriodDateEdit = () => {
    coinc.preset = "custom";
    coinc.customStart = $("coinc-start-date").value;
    coinc.customEnd = $("coinc-end-date").value;
    updateCoincPresetButtons();
  };
  $("coinc-start-date").addEventListener("input", onManualPeriodDateEdit);
  $("coinc-start-date").addEventListener("change", onManualPeriodDateEdit);
  $("coinc-end-date").addEventListener("input", onManualPeriodDateEdit);
  $("coinc-end-date").addEventListener("change", onManualPeriodDateEdit);
  $("coinc-refresh").addEventListener("click", () => loadCoincidencePeriod({ forceRefresh: true }));
  $("coinc-config-filter").addEventListener("change", event => {
    coinc.configFilter = event.target.value || "all";
    coinc.bucketFilter = null;
    renderCoincidenceView();
  });
  $("coinc-multi-toggle").addEventListener("change", event => {
    coinc.multiSelect = Boolean(event.target.checked);
    if (!coinc.multiSelect && coinc.selectedCombos.length > 1) {
      coinc.selectedCombos = [coinc.selectedCombos[0]];
    }
    $("coinc-match-mode-wrap").hidden = !coinc.multiSelect;
    renderCoincidenceView();
  });
  $("coinc-match-mode").addEventListener("change", event => {
    coinc.matchMode = event.target.value === "all" ? "all" : "any";
    renderCoincidenceView();
  });
  $("coinc-granularity").addEventListener("change", event => {
    coinc.granularity = event.target.value || "auto";
    coinc.chartPage = 0;
    coinc.bucketFilter = null;
    renderCoincidenceView();
  });
  $("coinc-clear-bucket").addEventListener("click", () => {
    coinc.bucketFilter = null;
    renderCoincidenceView();
  });
  $("coinc-show-zero").addEventListener("change", event => {
    coinc.showZero = Boolean(event.target.checked);
    if (coinc.showZero && Number($("coinc-min-count").value) === 1) {
      coinc.minCount = 0;
      $("coinc-min-count").value = "0";
    } else if (!coinc.showZero && Number($("coinc-min-count").value) === 0) {
      coinc.minCount = 1;
      $("coinc-min-count").value = "1";
    }
    renderCoincidenceView();
  });
  $("coinc-min-count").addEventListener("input", event => {
    const val = Math.max(0, Math.floor(Number(event.target.value) || 0));
    coinc.minCount = val;
    if (val === 0 && !coinc.showZero) {
      coinc.showZero = true;
      $("coinc-show-zero").checked = true;
    }
    renderCoincidenceView();
  });
  $("coinc-sort").addEventListener("change", event => {
    coinc.sortBy = event.target.value || "count_desc";
    renderCoincidenceView();
  });
  $("coinc-export-csv").addEventListener("click", exportCoincidenceCsv);
  $("coinc-export-records").addEventListener("click", () => exportScientificCsv("records"));
  $("coinc-export-chart").addEventListener("click", () => exportScientificCsv("chart"));
  const exportMenu = $("coinc-export-menu");
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && exportMenu.open) { exportMenu.open = false; exportMenu.querySelector("summary").focus(); }
  });
  document.addEventListener("click", event => { if (exportMenu.open && !exportMenu.contains(event.target)) exportMenu.open = false; });
  $("coinc-series-type").addEventListener("change", event => {
    coinc.seriesType = event.target.value === "exclusive" ? "exclusive" : "inclusive";
    coinc.bucketFilter = null; coinc.chartPage = 0; renderCoincidenceView();
  });
  $("coinc-exclusive-series").addEventListener("change", event => {
    coinc.exclusiveMultiplicity = [2,3,4].includes(Number(event.target.value)) ? Number(event.target.value) : 2;
    coinc.bucketFilter = null; coinc.chartPage = 0; renderCoincidenceView();
  });
  $("coinc-show-unavailable").addEventListener("change", event => { coinc.showUnavailable = event.target.checked; renderCoincidenceView(); });
  $("coinc-metric").addEventListener("change", () => { $("coinc-metric").value = "counts"; renderCoincidenceView(); });
  $("coinc-chart-prev").addEventListener("click", () => { coinc.chartPage = Math.max(0,coinc.chartPage-1); renderCoincidenceChart(coinc.lastAgg); });
  $("coinc-chart-next").addEventListener("click", () => { coinc.chartPage++; renderCoincidenceChart(coinc.lastAgg); });
  window.addEventListener("resize", () => { if (state.page === "coincidence-summary" && coinc.lastAgg) renderCoincidenceChart(coinc.lastAgg); });
}

function adjacentLimaDate(date, delta) {
  const ms = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(ms) ? new Date(ms + delta * 86400000).toISOString().slice(0, 10) : "";
}
function shiftCoincidenceDate(delta) {
  const date = adjacentLimaDate(coinc.dailyDate, delta);
  if (date && date <= limaToday()) selectCoincidenceDate(date);
}
function selectCoincidenceDate(date) {
  coinc.dailyDate = date;
  coinc.bucketFilter = null;
  loadCoincidencePeriod();
}

function renderCoincidenceDates() {
  const daily = coinc.summaryMode === "daily";
  $("coinc-daily-controls").hidden = !daily;
  $("coinc-period-controls").hidden = daily;
  $("coinc-custom-dates").hidden = false;
  document.querySelectorAll("[data-summary-mode]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.summaryMode === coinc.summaryMode)));
  const today = limaToday();
  $("coinc-daily-date").max = today;
  $("coinc-daily-date").value = coinc.dailyDate;
  $("coinc-next-day").disabled = !coinc.dailyDate || coinc.dailyDate >= today;
  $("coinc-prev-day").disabled = !coinc.dailyDate;
  const range = coinc.lastRange;
  $("coinc-selected-heading").textContent = daily
    ? `${I18N.coincDaily} · ${coinc.dailyDate || "—"}`
    : `${I18N.coincPeriod} · ${range?.valid ? `${range.startDate} – ${range.endDate}` : "—"}${range?.kind === "rolling" ? ` · ${I18N.coincLast24h}` : ""}`;
  const dates = $("coinc-published-dates");
  dates.replaceChildren();
  for (const date of Object.keys(coinc.calendar?.days || {}).sort()) dates.append(new Option(date, date));
  const count = coinc.calendar?.days?.[coinc.dailyDate];
  $("coinc-date-availability").hidden = !daily || !coinc.calendar || count > 0;
  $("coinc-date-availability").textContent = count > 0 ? t("coincPublishedDate", {count}) : I18N.coincNoPublishedDate;
}

function updateCoincPresetButtons() {
  document.querySelectorAll("#coinc-presets .coinc-preset").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.preset === coinc.preset));
  });
}

// Dataset mode belongs only to Chunk Analysis; routing never changes it.
function applyRoute() {
  const route = location.hash.slice(1);
  const page = ["overview", "analysis", "coincidence-summary"].includes(route) ? route : "overview";
  if (route !== page) history.replaceState(null, "", `${location.pathname}${location.search}#${page}`);
  const previous = state.page;
  state.page = page;
  document.querySelectorAll("[data-primary-view]").forEach(view => { view.hidden = view.dataset.primaryView !== page; });
  document.querySelectorAll(".primary-nav [data-page]").forEach(link => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  showHistory(false);
  if (page === "analysis") { renderCalendar(); renderViewer(); }
  if (page === "overview") { renderOverview(); refreshOverview(); }
  if (page === "coincidence-summary") openCoincidenceSummary();
  // Move focus out of the view that has just become hidden.
  if (previous !== page && document.activeElement?.closest("[data-primary-view][hidden]")) {
    document.querySelector(`.primary-nav [data-page="${page}"]`).focus();
  }
  window.monitorMotion?.route(page, previous !== page);
}

async function openCoincidenceSummary() {
  renderCoincidenceView();
  if (!coinc.loading && !coinc.lastRange) await loadCoincidencePeriod();
}

async function loadCoincidencePeriod({ forceRefresh = false } = {}) {
  const reqId = ++coinc.requestId;
  coinc.abort?.abort();
  coinc.loading = true;
  coinc.errorKey = null;
  coinc.loadedChunks = [];
  coinc.lastRange = null;
  coinc.lastAgg = null;
  renderCoincidenceView();
  let mod;
  try { mod = await getCoincModule(); }
  catch {
    if (reqId !== coinc.requestId) return;
    coinc.loading = false;
    coinc.errorKey = "coincFailed";
    renderCoincidenceView();
    return;
  }
  if (reqId !== coinc.requestId) return;
  coinc.abort?.abort();
  const controller = new AbortController();
  coinc.abort = controller;
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]);
  const isActive = () => coinc.requestId === reqId && !controller.signal.aborted;

  const today = mod.limaDateString();
  $("coinc-start-date").max = today;
  $("coinc-end-date").max = today;

  const daily = coinc.summaryMode === "daily";
  const range = mod.computePeriodRange(daily ? "custom" : coinc.preset, {
    nowMs: Date.now(),
    customStart: daily ? coinc.dailyDate : coinc.customStart,
    customEnd: daily ? coinc.dailyDate : coinc.customEnd,
  });
  if (!daily && coinc.preset !== "custom" && range.valid) {
    coinc.presetStart = range.startDate;
    coinc.presetEnd = range.endDate;
    $("coinc-start-date").value = range.startDate;
    $("coinc-end-date").value = range.endDate;
  }
  coinc.lastRange = range;
  coinc.errorKey = null;
  coinc.failedDates = [];

  if (!range.valid) {
    coinc.loading = false;
    coinc.loadedChunks = [];
    coinc.errorKey = range.errorKey;
    if (state.page === "coincidence-summary") renderCoincidenceView();
    return;
  }

  coinc.loading = true;
  if (state.page === "coincidence-summary") renderCoincidenceView();

  try {
    if (!coinc.calendar && archive.calendar) coinc.calendar = archive.calendar;
    if (forceRefresh || !coinc.calendar) {
      const cal = await archiveResource("calendar.json", signal, {force:forceRefresh});
      if (!isActive()) return;
      if (cal.version !== 1 || cal.timezone !== "America/Lima" || !cal.days) {
        throw new Error("Invalid archive calendar");
      }
      coinc.calendar = cal;
      archive.calendar = cal;
      if (forceRefresh) {
        for (const d of range.candidateDates) coinc.dayCache.delete(d);
      }
    }

    const datesToLoad = mod.filterCalendarDates(range.candidateDates, coinc.calendar.days);
    const missingDates = datesToLoad.filter(d => !coinc.dayCache.has(d));

    if (missingDates.length) {
      const outcomes = await mod.mapWithConcurrency(missingDates, 4, async date => {
        const day = await archiveResource(`days/${date}.json`, signal, {force:forceRefresh});
        if (day.version !== 1 || day.date !== date || !Array.isArray(day.chunks)) {
          throw new Error(`Invalid archive day: ${date}`);
        }
        return { date, chunks: day.chunks };
      });
      if (!isActive()) return;
      outcomes.forEach((res, idx) => {
        if (res.status === "fulfilled") {
          coinc.dayCache.set(res.value.date, res.value.chunks);
        } else {
          coinc.failedDates.push(missingDates[idx]);
        }
      });
    }

    const combined = [];
    for (const d of datesToLoad) {
      const list = coinc.dayCache.get(d);
      if (Array.isArray(list)) combined.push(...list);
    }
    coinc.loadedChunks = combined;
    coinc.loading = false;

    // On first non-user-selected load, default to the combination with the most hits if A-D has 0.
    if (!coinc.userSelectedCombo && combined.length) {
      const preview = mod.aggregatePeriod(combined, range, { configFilter: coinc.configFilter });
      const currentStat = preview.comboStats[coinc.selectedCombos[0]];
      if (!currentStat || (currentStat.total ?? 0) === 0) {
        const best = mod.ALL_COMBOS
          .map(c => preview.comboStats[c])
          .filter(s => s && (s.total ?? 0) > 0)
          .sort((a, b) => b.total - a.total)[0];
        if (best) coinc.selectedCombos = [best.combo];
      }
    }

    if (coinc.failedDates.length && coinc.failedDates.length === datesToLoad.length && !combined.length) {
      coinc.errorKey = "coincFailed";
    }
    if (state.page === "coincidence-summary") renderCoincidenceView();
  } catch (error) {
    if (!isActive()) return;
    if (error?.name === "AbortError") return;
    coinc.loading = false;
    coinc.errorKey = "coincFailed";
    if (state.page === "coincidence-summary") renderCoincidenceView();
  }
}

function toggleCoincCombo(combo) {
  coinc.userSelectedCombo = true;
  coinc.seriesType = "inclusive"; coinc.chartPage = 0;
  if (!coinc.multiSelect) {
    coinc.selectedCombos = [combo];
  } else {
    const idx = coinc.selectedCombos.indexOf(combo);
    if (idx >= 0) {
      if (coinc.selectedCombos.length > 1) coinc.selectedCombos.splice(idx, 1);
    } else {
      coinc.selectedCombos.push(combo);
    }
  }
  coinc.bucketFilter = null;
  renderCoincidenceView();
}

function availabilityLabel(stateName) {
  if (stateName === "no_data") return I18N.noIndexedRecords;
  if (stateName === "archive_unavailable") return I18N.archiveDataUnavailable;
  if (stateName === "partial") return I18N.coincPartialTotal;
  if (stateName === "unverified_calibration" || stateName === "pending_calibration") return I18N.coincUnverified;
  if (stateName === "invalid_timing") return I18N.coincInvalidTiming;
  if (stateName === "not_analyzed") return I18N.coincStateNotAnalyzed;
  if (stateName === "malformed") return I18N.coincStateMalformed;
  return I18N.coincStateUnavailable;
}

function renderCoincidenceView() {
  if (state.page !== "coincidence-summary") return;
  updateCoincPresetButtons();
  renderCoincidenceDates();
  $("coinc-multi-toggle").checked = coinc.multiSelect;
  $("coinc-match-mode-wrap").hidden = !coinc.multiSelect;
  $("coinc-match-mode").value = coinc.matchMode;
  $("coinc-show-zero").checked = coinc.showZero;
  $("coinc-series-type").value = coinc.seriesType;
  $("coinc-exclusive-selector").hidden = coinc.seriesType !== "exclusive";
  $("coinc-exclusive-series").value = String(coinc.exclusiveMultiplicity);
  $("coinc-show-unavailable").checked = coinc.showUnavailable;
  $("coinc-metric").value = "counts";
  $("coinc-min-count").value = String(coinc.minCount);
  $("coinc-sort").value = coinc.sortBy;
  $("coinc-granularity").value = coinc.granularity;
  $("coinc-boundary-note").textContent = I18N.coincBoundaryNote;

  const banner = $("coinc-banner");
  $("coinc-combo-groups").setAttribute("aria-busy", String(coinc.loading));
  const warning = $("coinc-mixed-warning");
  banner.className = "coinc-banner";
  if (coinc.loading) {
    banner.classList.add("loading");
    banner.hidden = false;
    banner.textContent = I18N.coincLoading;
  } else if (coinc.errorKey) {
    banner.hidden = false;
    banner.classList.add("error");
    banner.textContent = I18N[coinc.errorKey] || coinc.errorKey;
  } else if (coinc.failedDates.length) {
    banner.hidden = false;
    banner.classList.add("partial");
    banner.textContent = t("coincPartial", { count: coinc.failedDates.length, dates: coinc.failedDates.join(", ") });
  } else {
    banner.hidden = true;
  }

  if (!coinc.mod || !coinc.lastRange?.valid || coinc.loading || coinc.errorKey) {
    warning.hidden = true;
    $("coinc-overview").replaceChildren();
    $("coinc-combo-groups").replaceChildren();
    $("coinc-table-body").replaceChildren();
    $("coinc-exclusive-totals").replaceChildren();
    $("coinc-time-chart").replaceChildren();
    for (const id of ["coinc-chart-title", "coinc-chart-subtitle", "coinc-table-title", "coinc-table-subtitle"]) $(id).textContent = "";
    $("coinc-chart-empty").hidden = true;
    $("coinc-table-empty").hidden = true;
    $("coinc-data-state").hidden = true;
    $("coinc-config-bar").hidden = true;
    $("coinc-scientific-detail-note").textContent = "";
    $("coinc-export-csv").disabled = true;
    $("coinc-export-records").disabled = true;
    $("coinc-export-chart").disabled = true;
    for (const id of ["coinc-chart-stats","coinc-chart-legend","coinc-point-detail"]) $(id).replaceChildren();
    $("coinc-chart-paging").hidden = true;
    $("coinc-timestamp-warning").hidden = true;
    coinc.chartSeries = [];
    coinc.lastAgg = null;
    return;
  }

  const mod = coinc.mod;
  const agg = mod.aggregatePeriod(coinc.loadedChunks, coinc.lastRange, {
    configFilter: coinc.configFilter,
    selectedCombos: coinc.selectedCombos,
    matchMode: coinc.matchMode,
    showZero: coinc.showZero,
    minCount: coinc.minCount,
    sortBy: coinc.sortBy,
    bucketRange: coinc.bucketFilter,
    seriesType:coinc.seriesType,
    selectedMultiplicities:[coinc.exclusiveMultiplicity],
    showUnavailable:coinc.showUnavailable,
  });
  coinc.lastAgg = agg;

  // Populate configuration filter while keeping user selection valid.
  const cfgSelect = $("coinc-config-filter");
  const availableKeys = new Set(agg.configurations.map(c => c.key));
  cfgSelect.replaceChildren(new Option(t("coincConfigAll", { count: agg.periodChunkCount }), "all"));
  for (const cfg of agg.configurations) {
    const label = cfg.isUnknown ? I18N.coincConfigUnknown : cfg.label;
    cfgSelect.add(new Option(`${label} (${cfg.count})`, cfg.key));
  }
  if (coinc.configFilter !== "all" && !availableKeys.has(coinc.configFilter)) {
    cfgSelect.add(new Option(I18N.coincFilterAbsent, coinc.configFilter));
  }
  cfgSelect.value = coinc.configFilter;
  $("coinc-config-bar").hidden = agg.configurations.length <= 1 && coinc.configFilter === "all";

  // Mixed / unknown configuration warning banner (concise; avoid stacking on unavailable historical datasets).
  const warnParts = [];
  if (agg.filteredMixedConfig) {
    const cfgList = agg.configurations
      .map(c => (c.isUnknown ? I18N.coincConfigUnknown : c.label))
      .join(" | ");
    warnParts.push(t("coincMixedWarning", { configs: cfgList }));
  }
  if (agg.filteredUnknownConfig && agg.chunksWithAnyAvailable > 0) {
    warnParts.push(I18N.coincUnknownWarning);
  }
  warning.hidden = !warnParts.length;
  warning.textContent = warnParts.join(" ");

  const detailNotes = [];
  if (agg.totalChunks > 0 && !agg.chunksWithAnyAvailable) detailNotes.push(I18N.coincNoIndexedCounts);
  if (agg.filteredUnknownConfig) detailNotes.push(I18N.coincUnknownWarning);
  $("coinc-scientific-detail-note").textContent = detailNotes.join(" ");

  // Compact coverage strip with explicit spacing/separators.
  const ov = $("coinc-overview");
  ov.replaceChildren();
  const cfgSummary = agg.totalChunks === 0
    ? ""
    : agg.filteredMixedConfig
      ? t("coincMixedBadge", { count: agg.configurations.length })
      : agg.filteredUnknownConfig
        ? I18N.coincConfigUnknown
        : (agg.configurations.find(c => coinc.configFilter === "all" || c.key === coinc.configFilter)?.label || "");
  ov.setAttribute("aria-label", I18N.coincCoverage);
  const pubText = `${t("coincPublishedShort", {count:agg.periodChunkCount})}${coinc.configFilter !== "all" ? ` · ${t("coincFiltered", {count:agg.totalChunks})}` : ""}${coinc.failedDates.length ? ` · ${I18N.coincPartialTotal}` : ""}`;
  const usableText = agg.chunksWithAnyAvailable === 0
    ? I18N.coincUsableZeroShort
    : `${t("coincUsableShort", {avail:agg.chunksWithAnyAvailable})}${agg.chunksIncomplete > 0 ? ` · ${t("coincIncompleteShort", {incomplete:agg.chunksIncomplete})}` : ""}`;
  const sep = () => { const s = element("span", "coinc-cov-sep", " · "); s.setAttribute("aria-hidden", "true"); return s; };
  ov.append(element("span", "coinc-coverage-published", pubText), sep(), element("span", "coinc-coverage-usable", usableText));
  if (cfgSummary) ov.append(sep(), element("span", "coinc-coverage-config", cfgSummary));
  const dataState = $("coinc-data-state");
  dataState.textContent = !agg.totalChunks ? (agg.periodChunkCount ? I18N.coincFilterAbsent : I18N.coincEmptyNoChunks)
    : !agg.chunksWithAnyAvailable ? I18N.coincUnavailableSummary
    : agg.chunksIncomplete || coinc.failedDates.length ? I18N.coincPartialCounts : "";
  dataState.hidden = !dataState.textContent;

  // Combination cards grouped into Double, Triple, Quadruple.
  const groupsWrap = $("coinc-combo-groups");
  groupsWrap.replaceChildren();
  const allInclUnavailable = !agg.chunksWithAnyAvailable;
  const allInclComplete = agg.totalChunks > 0 && !coinc.failedDates.length && mod.ALL_COMBOS.every(c => {
    const s = agg.comboStats[c];
    return s.total !== null && s.availableChunks === agg.totalChunks && !s.unavailableChunks && !s.notAnalyzedChunks && !Object.keys(s.states || {}).length;
  });
  const groupDefs = [
    [I18N.coincGroupDouble, mod.DOUBLE_COMBOS],
    [I18N.coincGroupTriple, mod.TRIPLE_COMBOS],
    [I18N.coincGroupQuadruple, mod.QUADRUPLE_COMBOS],
  ];
  for (const [groupTitle, combos] of groupDefs) {
    const groupBox = element("div", "coinc-group");
    groupBox.append(element("div", "coinc-group-label", groupTitle));
    const grid = element("div", "coinc-combo-grid");
    for (const combo of combos) {
      const st = agg.comboStats[combo];
      const selected = coinc.seriesType === "inclusive" && coinc.selectedCombos.includes(combo);
      const btn = element("button", `coinc-combo-card${(st.total ?? 0) > 0 ? " has-events" : ""}`);
      btn.type = "button";
      btn.dataset.combo = combo;
      btn.setAttribute("aria-pressed", String(selected));
      btn.addEventListener("click", () => toggleCoincCombo(combo));

      const head = element("div", "coinc-combo-head");
      head.append(element("span", "coinc-combo-name", combo));
      const totalEl = element("span", `coinc-combo-total${st.total === null ? " unavail" : ""}`,
        st.total === null ? "\u2014" : String(st.total));
      if (st.total === null) totalEl.setAttribute("aria-label", I18N.coincStateUnavailable);
      btn.append(head, totalEl);
      if (!allInclUnavailable && !allInclComplete) {
        btn.append(element("span", "coinc-combo-meta", t("coincAvailCov", { avail: st.availableChunks, total: agg.totalChunks })));
      }
      if (!allInclUnavailable) {
        if (st.total === null) btn.append(element("span", "coinc-combo-cov", I18N.coincStateUnavailable));
        appendCoincidenceResultNotes(btn, st, agg);
        if (st.unavailableChunks > 0 || st.notAnalyzedChunks > 0) {
          const covParts = [];
          if (st.unavailableChunks > 0) covParts.push(t("coincUnavailCov", { unavail: st.unavailableChunks }));
          if (st.notAnalyzedChunks > 0) covParts.push(t("coincNotAnalyzedCov", { na: st.notAnalyzedChunks }));
          btn.append(element("span", "coinc-combo-cov", covParts.join(" · ")));
        }
      }
      grid.append(btn);
    }
    groupBox.append(grid);
    groupsWrap.append(groupBox);
  }

  const exclusive = $("coinc-exclusive-totals");
  exclusive.replaceChildren();
  const allExclUnavailable = [2, 3, 4].every(n => agg.exclusiveStats[n].total === null);
  const allExclComplete = agg.totalChunks > 0 && !coinc.failedDates.length && [2, 3, 4].every(n => {
    const s = agg.exclusiveStats[n];
    return s.total !== null && s.availableChunks === agg.totalChunks && !Object.keys(s.states || {}).length;
  });
  for (const n of [2, 3, 4]) {
    const st = agg.exclusiveStats[n];
    const card = element("div", "coinc-exclusive-card");
    card.dataset.multiplicity = String(n);
    const totalNode = element("strong", `coinc-combo-total${st.total === null ? " unavail" : ""}`, st.total === null ? "\u2014" : String(st.total));
    if (st.total === null) totalNode.setAttribute("aria-label", I18N.coincStateUnavailable);
    card.append(element("span", "coinc-combo-name", t("coincExclusiveFold", {n})), totalNode);
    if (!allExclUnavailable && !allExclComplete) {
      card.append(element("span", "coinc-combo-meta", t("coincAvailCov", {avail:st.availableChunks, total:agg.totalChunks})));
    }
    if (!allExclUnavailable) appendCoincidenceResultNotes(card, st, agg);
    exclusive.append(card);
  }

  // Every selected series uses the same configuration-scoped publication inventory.
  const primaryCombo = coinc.seriesType === "exclusive" ? `exclusive:${coinc.exclusiveMultiplicity}` : coinc.selectedCombos[0] || "A-D";
  renderCoincidenceChart(agg);

  // Matching chunks table.
  $("coinc-table-title").textContent = t("coincTableTitle", { chunks: agg.matchingChunkCount, rows: agg.rows.length });
  const ruleText = coinc.matchMode === "all" ? I18N.coincMatchAll : I18N.coincMatchAny;
  let tableSub = coinc.seriesType === "inclusive" && coinc.selectedCombos.length > 1
    ? t("coincTableSubMulti", { combos: coinc.selectedCombos.join(", "), rule: ruleText })
    : t("coincTableSubSingle", { combo: statisticalSeriesLabel(primaryCombo) });
  if (coinc.bucketFilter) tableSub += ` · ${t("coincBucketFiltered", { label: coinc.bucketFilter.label })}`;
  $("coinc-table-subtitle").textContent = tableSub;

  const tbody = $("coinc-table-body");
  tbody.replaceChildren();
  const emptyEl = $("coinc-table-empty");
  $("coinc-export-csv").disabled = agg.rows.length === 0 || coinc.seriesType !== "inclusive";
  $("coinc-export-records").disabled = agg.rows.length === 0;
  $("coinc-export-chart").disabled = !coinc.chartSeries.some(s=>s.points.length);

  if (!agg.rows.length) {
    emptyEl.hidden = false;
    emptyEl.textContent = agg.totalChunks === 0
      ? I18N.coincEmptyNoChunks
      : !agg.chunksWithAnyAvailable ? I18N.coincUnavailableSummary
      : t("coincEmptyZeroEvents", { count: agg.totalChunks });
    return;
  }
  emptyEl.hidden = true;

  for (const row of agg.rows) {
    const tr = document.createElement("tr");
    const timeStr = row.timestamp.slice(0, 19).replace("T", " ");
    const timeCell = element("td", "", timeStr);
    timeCell.dataset.measurement = row.timestamp;
    if (row.timestampConflict) timeCell.append(element("small", "coinc-result-notes", I18N.timestampIdConflict));
    tr.append(timeCell);

    const tdChunk = document.createElement("td");
    tdChunk.textContent = row.chunkId;
    if (row.entry.storage === "git-history") {
      tdChunk.append(element("span", "coinc-tag", I18N.coincArchiveBadge));
    }
    tr.append(tdChunk);

    tr.append(element("td", "", statisticalSeriesLabel(row.combination)));

    const tdCount = document.createElement("td");
    if (row.availability === "available") {
      tdCount.append(element("span", `coinc-count-pill${row.count === 0 ? " zero" : ""}`, String(row.count)));
    } else {
      tdCount.append(element("span", "coinc-count-pill unavail", availabilityLabel(row.availability)));
    }
    tr.append(tdCount);

    const cfgText = row.provenance.isUnknown ? I18N.coincConfigUnknown : row.provenance.label;
    const cfgCell = element("td");
    const details = element("details");
    const brief = element("summary", "", row.provenance.isUnknown ? I18N.coincConfigUnknown : `${row.provenance.analyzer_version || "?"} | ${row.provenance.coincidence_window_ns ?? "?"} ns`);
    brief.title = cfgText;
    details.append(brief,element("p", "", cfgText),element("p", "", row.publicationIdentity),element("p", "", `${I18N.sourceMeasurementTime}: ${row.sourceTimestamp || row.timestampSource}`));
    cfgCell.append(details); tr.append(cfgCell);

    const tdAct = document.createElement("td");
    const openBtn = element("button", "coinc-open-btn", row.seriesType === "exclusive" ? I18N.inspectDataset : I18N.coincOpenPlot);
    openBtn.type = "button";
    openBtn.dataset.chunkId = row.chunkId;
    openBtn.dataset.combo = row.combination;
    openBtn.addEventListener("click", () => openStatisticalPublication(row.entry, row.combination));
    tdAct.append(openBtn);
    tr.append(tdAct);

    tbody.append(tr);
  }
}

function appendCoincidenceResultNotes(node, stat, agg) {
  const labels = [];
  if (stat.total !== null && (stat.availableChunks < agg.totalChunks || coinc.failedDates.length)) labels.push(I18N.coincPartialTotal);
  if (agg.filteredMixedConfig) labels.push(I18N.coincMixedTotal);
  else if (stat.total !== null && (agg.filteredUnknownConfig || agg.filteredItems.some(item => item.prov.isIncomplete))) labels.push(I18N.coincUnknownTotal);
  for (const [state, count] of Object.entries(stat.states)) {
    if (!["unavailable", "not_analyzed"].includes(state)) labels.push(`${availabilityLabel(state)}: ${count}`);
  }
  if (labels.length) node.append(element("span", "coinc-result-notes", labels.join(" · ")));
}

function statisticalSeriesLabel(series) {
  return /^exclusive:[234]$/.test(series) ? t("coincExclusiveFold", {n:series.split(":")[1]}) : series;
}
function openStatisticalPublication(entry, series) {
  return openCoincidenceChunkPlot(entry, series, {datasetSummary:/^exclusive:[234]$/.test(series)});
}
function describeChartPoint(point, series) {
  if (!point) return I18N.coincChartEmpty;
  const times = `${coinc.mod.limaIsoFromMs(point.startMs)}${point.startMs!==point.endMs ? ` / ${coinc.mod.limaIsoFromMs(point.endMs)}` : ""}`;
  const config = point.configurations.length>1 ? I18N.coincMixedTotal : point.configurations[0]?.isUnknown || point.configurations[0]?.isIncomplete ? I18N.coincUnknownTotal : point.configurations[0]?.label || I18N.coincConfigUnknown;
  const quality = [point.status!=="available" ? availabilityLabel(point.status) : "", ...Object.keys(point.states).map(state=>`${availabilityLabel(state)}: ${point.states[state]}`),config].filter(Boolean).join(" | ");
  return t("chartPointDetail", {time:times, series:statisticalSeriesLabel(series), count:point.value===null?I18N.coincStateUnavailable:point.value, avail:point.availableCount,total:point.chunkCount,unavail:point.unavailableCount,quality});
}
function renderCoincidenceChart(agg) {
  if (!agg || !coinc.mod) return;
  const mod=coinc.mod, svg=$("coinc-time-chart"), empty=$("coinc-chart-empty");
  svg.replaceChildren(); svg.setAttribute("role","group");
  $("coinc-clear-bucket").hidden=!coinc.bucketFilter;
  const ids=coinc.seriesType==="exclusive" ? [`exclusive:${coinc.exclusiveMultiplicity}`] : coinc.selectedCombos;
  const list=ids.map(id=>mod.buildTimeSeries(agg.filteredItems,id,coinc.lastRange,coinc.granularity,{failedDates:coinc.failedDates}));
  coinc.chartSeries=list;
  const resolution=list[0]?.granularity || "chunk";
  const unit=resolution==="chunk"?I18N.coincGranChunk:resolution==="hour"?I18N.coincGranHour:I18N.coincGranDay;
  $("coinc-chart-title").textContent=`${I18N.coincidenceCounts} · ${ids.map(statisticalSeriesLabel).join(", ")}`;
  $("coinc-chart-subtitle").textContent=`${unit} · America/Lima${coinc.seriesType==="exclusive" ? ` · ${I18N.exclusivePlotNote}` : ""}`;
  const timestampWarning=$("coinc-timestamp-warning");
  timestampWarning.hidden=!agg.timestampConflicts&&!agg.invalidTimestampRecords;
  timestampWarning.textContent=t("timestampWarning",{conflicts:agg.timestampConflicts,invalid:agg.invalidTimestampRecords});
  const stats=$("coinc-chart-stats"),legend=$("coinc-chart-legend");stats.replaceChildren();legend.replaceChildren();
  const colors=Array.from({length:11},(_,i)=>`var(--series-${i+1})`);
  const number = value=>value===null?I18N.coincStateUnavailable:new Intl.NumberFormat(locales[language],{maximumFractionDigits:2}).format(value);
  list.forEach((series,i)=>{
    const card=element("div","series-statistics");
    card.append(element("h4","",statisticalSeriesLabel(series.combo)));
    const metrics=element("dl","series-metrics");
    const addMetric=(label,value,detail="")=>{
      const group=element("div");group.append(element("dt","",label),element("dd","",value));
      if(detail) group.append(element("small","",detail));metrics.append(group);
    };
    addMetric(I18N.metricTotal,number(series.total));
    addMetric(I18N.metricMaximum,series.validBuckets?number(series.maxVal):I18N.coincStateUnavailable);
    addMetric(I18N.metricMean,number(series.mean),t("validBucketCount",{n:series.validBuckets,unit}));
    addMetric(I18N.metricCoverage,`${series.availableChunks}/${series.availableChunks+series.unavailableChunks}`,t("metricCoverageDetail",{available:series.availableChunks,unavailable:series.unavailableChunks}));
    card.append(metrics);
    const qualifications=[];
    if (series.partial || coinc.failedDates.length) qualifications.push(I18N.coincPartialTotal);
    if (agg.filteredMixedConfig) qualifications.push(I18N.coincMixedTotal);
    else if (agg.filteredUnknownConfig || agg.filteredItems.some(item=>item.prov.isIncomplete)) qualifications.push(I18N.coincUnknownTotal);
    if(qualifications.length) card.append(element("p","",qualifications.join(" | ")));
    stats.append(card);
    const label=element("span","coinc-series-label",statisticalSeriesLabel(series.combo));
    label.style.setProperty("--series-color",colors[i%colors.length]);legend.append(label);
  });
  const availabilityLegend=$("coinc-availability-legend");availabilityLegend.replaceChildren();
  for(const [symbol,key] of [["0","legendZero"],["\u00d7","legendMissing"],["?","legendUnavailable"],["T","legendTiming"],["C","legendCalibration"],["--","legendPartial"]]) {
    const item=element("span");item.append(element("b","",symbol),element("span","",I18N[key]));availabilityLegend.append(item);
  }
  const all=list[0]?.points || [], pageSize=120, pages=Math.max(1,Math.ceil(all.length/pageSize));
  coinc.chartPage=Math.min(Math.max(0,coinc.chartPage),pages-1);
  const start=coinc.chartPage*pageSize, points=all.slice(start,start+pageSize);
  $("coinc-chart-paging").hidden=pages<=1;
  $("coinc-chart-prev").disabled=coinc.chartPage===0;
  $("coinc-chart-next").disabled=coinc.chartPage===pages-1;
  $("coinc-chart-window").textContent=t("chartWindow",{first:start+1,last:start+points.length,total:all.length});
  $("coinc-point-detail").textContent=coinc.bucketFilter
    ? describeChartPoint(all.find(p=>p.key===coinc.bucketFilter.key) || points[0],ids[0]) : "";
  if (!points.length) {svg.hidden=true;empty.hidden=false;empty.textContent=I18N.coincChartEmpty;return;}
  svg.hidden=false;
  empty.hidden=list.some(series=>series.validBuckets>0);
  empty.textContent=agg.totalChunks ? I18N.coincStateUnavailable : I18N.coincEmptyNoChunks;
  const left=Math.max(48,String(Math.max(1,...list.map(series=>series.maxVal))).length*8+16),top=30,bottom=212,rightPad=18,height=274;
  const viewWidth=Math.max(300,svg.parentElement.clientWidth || 760);
  const width=Math.max(viewWidth,left+rightPad+points.length*Math.max(14,ids.length*10));
  svg.setAttribute("viewBox",`0 0 ${width} ${height}`);svg.style.width=`${width}px`;svg.style.height=`${height}px`;
  const right=width-rightPad,plotW=right-left,plotH=bottom-top;
  const max=Math.max(1,...list.map(series=>series.maxVal));
  for (const tick of [...new Set([0,Math.ceil(max/2),max])]) {
    const y=bottom-tick/max*plotH;
    svg.append(svgNode("line",{class:"coinc-grid",x1:left,y1:y,x2:right,y2:y,"stroke-dasharray":"3 4"}));
    svg.append(svgNode("text",{x:left-7,y:y+4,"text-anchor":"end","data-count-tick":tick},new Intl.NumberFormat(locales[language],{maximumFractionDigits:0}).format(tick)));
  }
  svg.append(svgNode("text",{x:left,y:16},I18N.coincidenceCounts));
  const slot=plotW/points.length,barW=Math.max(2,Math.min(26,slot*.78/ids.length));
  list.forEach((series,seriesIndex)=>series.points.slice(start,start+pageSize).forEach((point,index)=>{
    const cx=left+slot*(index+.5)+(seriesIndex-(ids.length-1)/2)*(barW+1);
    const unavailable=point.value===null, marker=unavailable?(point.status==="no_data"?"×":point.states.invalid_timing?"T":point.states.unverified_calibration||point.states.pending_calibration?"C":"?"):point.value===0?"0":"";
    const h=unavailable||point.value===0?4:Math.max(2,point.value/max*plotH), y=bottom-h;
    const rect=svgNode("rect",{class:`coinc-bar ${unavailable?"unavailable":point.value===0?"zero":""}${point.status==="partial"?" partial":""}${coinc.bucketFilter?.key===point.key?" active-bucket":""}`,x:cx-barW/2,y,width:barW,height:h,tabindex:0,role:"button","data-key":point.key,"data-series":series.combo});
    rect.style.setProperty("--series-color",colors[seriesIndex%colors.length]);
    const detail=describeChartPoint(point,series.combo);
    rect.setAttribute("aria-label",detail);rect.append(svgNode("title",{},detail));
    const inspect=()=>{$("coinc-point-detail").textContent=detail;};
    rect.addEventListener("focus",inspect);rect.addEventListener("mouseenter",inspect);
    const activate=()=>{
      if (point.kind==="chunk"&&point.entry) openStatisticalPublication(point.entry,series.combo);
      else {
        coinc.bucketFilter=coinc.bucketFilter?.key===point.key?null:{key:point.key,label:`${mod.limaIsoFromMs(point.startMs)} / ${mod.limaIsoFromMs(point.endMs)}`,startMs:point.startMs,endMs:point.endMs};
        renderCoincidenceView();
        [...svg.querySelectorAll(".coinc-bar")].find(node=>node.dataset.key===point.key&&node.dataset.series===series.combo)?.focus();
      }
    };
    if(point.kind!=="chunk") rect.setAttribute("aria-pressed",String(coinc.bucketFilter?.key===point.key));
    rect.addEventListener("click",activate);rect.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();activate();}});
    svg.append(rect);
    if (marker) svg.append(svgNode("text",{x:cx,y:bottom-8,"text-anchor":"middle","pointer-events":"none"},marker));
  }));
  const every=Math.max(1,Math.ceil(105/slot));
  points.forEach((point,i)=>{
    if (i%every && i!==points.length-1) return;
    const x=left+slot*(i+.5),anchor=i===0?"start":i===points.length-1?"end":"middle";
    const label=svgNode("text",{x,y:bottom+24,"text-anchor":anchor});
    label.append(svgNode("tspan",{x,dy:0},mod.limaIsoFromMs(point.startMs).slice(5,10)));
    if (resolution!=="day") label.append(svgNode("tspan",{x,dy:16},mod.limaIsoFromMs(point.startMs).slice(11,19)));
    svg.append(label);
  });
}

async function openCoincidenceChunkPlot(entry, combo, {datasetSummary=false} = {}) {
  if (!entry || !entry.id) return;
  const mod = await getCoincModule();
  const tsMs = mod.parseChunkTimestampMs(entry);
  const date = Number.isFinite(tsMs) ? mod.limaDateString(new Date(tsMs)) : (entry.timestamp || "").slice(0, 10);

  // Select exact detector combination and switch cleanly to archive viewer.
  if (!datasetSummary) state.selected = new Set(combo.split("-").filter(ch => panels.includes(ch)));
  state.summaryView = datasetSummary;
  state.plotId = null;
  archiveAbort?.abort();
  state.mode = "calendar";
  renderSelection();

  if (coinc.calendar) archive.calendar = coinc.calendar;
  archive.date = date;
  const cachedDay = coinc.dayCache.get(date);
  if (Array.isArray(cachedDay) && cachedDay.length) {
    // Use the exact publication chosen by aggregation, even if another storage
    // reference for this chunk appears earlier in the cached index.
    archive.chunks = [entry, ...cachedDay.filter(c => c.id !== entry.id)]
      .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
    archive.count = archive.chunks.length;
    archive.message = null;
  } else {
    archive.chunks = [entry];
    archive.count = 1;
    archive.message = null;
  }
  const loading = chooseArchiveChunk(entry.id, "current");
  location.hash = "analysis";
  applyRoute();
  await loading;
}

function exportCoincidenceCsv() {
  if (!coinc.mod || !coinc.lastAgg || !coinc.lastAgg.rows.length || coinc.seriesType !== "inclusive") return;
  const csv = coinc.mod.buildCoincidenceCsv(coinc.lastAgg.rows);
  downloadStatisticalCsv(csv,"coincidences");
}
function exportScientificCsv(format) {
  if (!coinc.mod || !coinc.lastAgg) return;
  const options={range:coinc.lastRange,failedDates:coinc.failedDates};
  const csv=format==="chart"?coinc.mod.buildTimeSeriesCsv(coinc.chartSeries,options):coinc.mod.buildChunkRecordsCsv(coinc.lastAgg.rows,options);
  downloadStatisticalCsv(csv,`${format}-v2-${coinc.seriesType}`);
}
function downloadStatisticalCsv(csv,kind) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const rangeTag = coinc.lastRange?.valid
    ? `${coinc.lastRange.startDate}_to_${coinc.lastRange.endDate}`
    : coinc.preset;
  link.href = url;
  link.download = `tambo4-${kind}-${rangeTag}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

initialize();
