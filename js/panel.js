export function createPanel() {
  const tooltip = d3.select("#tooltip");
  const panelEl = document.getElementById("panel");
  const panelTitle = document.getElementById("panelTitle");
  const panelWait = document.getElementById("panelWait");
  const panelRank = document.getElementById("panelRank");
  const panelPct = document.getElementById("panelPct");
  const panelMeter = document.getElementById("panelMeter");
  document.getElementById("panelClose").onclick = closePanel;

  function openPanel() {
    panelEl.classList.add("open");
  }

  function closePanel() {
    panelEl.classList.remove("open");
  }

  function showTooltip(event, d) {
    tooltip
      .style("left", event.pageX + "px")
      .style("top", event.pageY - 10 + "px")
      .style("opacity", 1)
      .html(
        `<strong>Stop ${
          d.stop_id
        }</strong><br/>Avg wait: <strong>${d.wait.toFixed(1)} min</strong>`,
      );
  }

  function hideTooltip() {
    tooltip.style("opacity", 0);
  }

  function showStopStats(d, waits) {
    const rankIndex = d3.bisectLeft(waits, d.wait);
    const rank = rankIndex + 1;
    const pct = 100 * (rankIndex / (waits.length - 1));
    panelTitle.textContent = `Stop ${d.stop_id}`;
    panelWait.textContent = `${d.wait.toFixed(2)} min`;
    panelRank.textContent = `${rank} of ${waits.length}`;
    panelPct.textContent = `${pct.toFixed(1)}%`;
    panelMeter.style.width = `${pct}%`;
    openPanel();
  }

  return { closePanel, showTooltip, hideTooltip, showStopStats };
}
