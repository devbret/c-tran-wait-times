export function loadStops() {
  return d3.csv("wait_time_per_stop.csv").then((raw) => {
    const data = raw
      .map((d) => ({
        stop_id: d.stop_id ?? `${d.stop_lat},${d.stop_lon}`,
        lat: +d.stop_lat,
        lon: +d.stop_lon,
        wait: +d.wait_time,
      }))
      .filter(
        (d) =>
          Number.isFinite(d.lat) &&
          Number.isFinite(d.lon) &&
          Number.isFinite(d.wait),
      );

    const waits = data.map((d) => d.wait).sort((a, b) => a - b);
    const stats = {
      min: d3.min(waits),
      max: d3.max(waits),
      mean: d3.mean(waits),
      median: d3.median(waits),
    };

    return { data, waits, stats };
  });
}
