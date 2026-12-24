// The package's `updated` date: the newest retrieval it holds, so no script
// can leave it older than a date another script wrote (#688).
export function packageDate(meta) {
  const dates = [meta.updated, meta.road_works_retrieved, meta.national_roads_retrieved, ...(meta.sources ?? []).map((s) => s.retrieved)];
  return dates.filter(Boolean).sort().at(-1);
}
