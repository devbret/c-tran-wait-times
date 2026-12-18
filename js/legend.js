export function addLegend(map, stats, baseRadius) {
  const Legend = L.Control.extend({
    options: { position: "bottomleft" },
    onAdd: function () {
      const div = L.DomUtil.create("div", "legend leaflet-control");
      div.innerHTML = `
            <h4>Wait time</h4>
            <div class="ramp"></div>
            <div class="labels">
              <span>${stats.min.toFixed(1)}m</span>
              <span>avg ${stats.mean.toFixed(1)}m</span>
              <span>${stats.max.toFixed(1)}m</span>
            </div>
            <div class="sizes">
              <div style="text-align:center;">
                <span class="dot" style="width:${
                  baseRadius(stats.min) * 2
                }px;height:${baseRadius(stats.min) * 2}px;"></span>
                <div class="lab">${stats.min.toFixed(1)}m</div>
              </div>
              <div style="text-align:center;">
                <span class="dot" style="width:${
                  baseRadius(stats.median) * 2
                }px;height:${baseRadius(stats.median) * 2}px;"></span>
                <div class="lab">${stats.median.toFixed(1)}m</div>
              </div>
              <div style="text-align:center;">
                <span class="dot" style="width:${
                  baseRadius(stats.max) * 2
                }px;height:${baseRadius(stats.max) * 2}px;"></span>
                <div class="lab">${stats.max.toFixed(1)}m</div>
              </div>
            </div>
          `;
      L.DomEvent.disableClickPropagation(div);
      return div;
    },
  });
  map.addControl(new Legend());
}
