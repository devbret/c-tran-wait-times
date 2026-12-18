export function createMap() {
  const map = L.map("map").setView([45.64, -122.55], 12);

  const light = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution: "© CARTO, © OpenStreetMap contributors",
      maxZoom: 20,
    },
  );

  const street = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    },
  ).addTo(map);

  const dark = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution: "© CARTO, © OpenStreetMap contributors",
      maxZoom: 20,
    },
  );

  L.control.layers({ Street: street, Light: light, Dark: dark }).addTo(map);
  map.on("baselayerchange", (e) =>
    document.body.classList.toggle("dark", e.name === "Dark"),
  );

  const svgLayer = L.svg({ clickable: true }).addTo(map);
  const g = d3.select(svgLayer._container).select("g");

  return { map, g };
}
