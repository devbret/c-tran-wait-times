import { createMap } from "./map.js";
import { createPanel } from "./panel.js";
import { loadStops } from "./data.js";
import { createScales } from "./scales.js";
import { createBubbles } from "./bubbles.js";
import { addLegend } from "./legend.js";

const { map, g } = createMap();
const panel = createPanel();
map.on("click", panel.closePanel);

loadStops()
  .then(({ data, waits, stats }) => {
    document.getElementById("loading").style.display = "none";

    const scales = createScales(stats, map);
    createBubbles({ map, g, data, waits, scales, panel });
    addLegend(map, stats, scales.baseRadius);
  })
  .catch((err) => {
    const el = document.getElementById("loading");
    el.textContent = "Failed to load data";
    console.error(err);
  });
