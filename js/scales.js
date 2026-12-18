export function createScales(stats, map) {
  const color = d3
    .scaleLinear()
    .domain([stats.min, stats.mean, stats.max])
    .range(["#3fb950", "#eec331", "#d73a49"])
    .clamp(true);

  const baseRadius = d3
    .scaleSqrt()
    .domain([stats.min, stats.max])
    .range([3, 33]);

  function zoomRadius(wait) {
    return baseRadius(wait) * Math.pow(2, map.getZoom() - 12);
  }

  function project(lat, lon) {
    const p = map.latLngToLayerPoint([lat, lon]);
    return { x: p.x, y: p.y };
  }

  return { color, baseRadius, zoomRadius, project };
}
