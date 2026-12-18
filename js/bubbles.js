import { debounce } from "./utils.js";

export function createBubbles({ map, g, data, waits, scales, panel }) {
  const groups = g
    .selectAll("g.stop")
    .data(data, (d) => d.stop_id)
    .join((enter) => {
      const s = enter.append("g").attr("class", "stop");
      s.append("circle").attr("class", "bubble");
      s.append("circle").attr("class", "hit");
      s.append("text")
        .attr("class", "stop-label")
        .text((d) => d.stop_id);
      return s;
    });

  function render() {
    const labelsVisible = map.getZoom() >= 15;
    g.classed("labels-visible", labelsVisible);

    groups.each(function (d) {
      const p = scales.project(d.lat, d.lon);
      const r = scales.zoomRadius(d.wait);

      d3.select(this)
        .select(".bubble")
        .attr("cx", p.x)
        .attr("cy", p.y)
        .attr("r", r)
        .attr("fill", scales.color(d.wait));

      d3.select(this)
        .select(".hit")
        .attr("cx", p.x)
        .attr("cy", p.y)
        .attr("r", Math.max(14, r * 0.8));

      d3.select(this)
        .select(".stop-label")
        .attr("x", p.x)
        .attr("y", p.y - (r + 6));
    });
  }

  const debouncedRender = debounce(render, 30);
  map.on("move", debouncedRender);
  map.on("zoom", debouncedRender);
  map.on("resize", debouncedRender);
  render();

  groups
    .select(".hit")
    .on("mouseenter", function () {
      d3.select(this.parentNode).classed("hovered", true);
    })
    .on("mousemove", (event, d) => panel.showTooltip(event, d))
    .on("mouseleave", function () {
      panel.hideTooltip();
      d3.select(this.parentNode).classed("hovered", false);
    })
    .on("click", function (event, d) {
      event.stopPropagation();
      panel.showStopStats(d, waits);
    });
}
