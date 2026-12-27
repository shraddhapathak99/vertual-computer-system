import { systemState } from "../state.js";
import { pageHeading, metric } from "../utils.js";

export function render() {
  const { performance, clock, cpu, cache } = systemState;
  const history = performance.history.slice(0, 16).reverse();
  const peak = Math.max(1, ...history.map((item) => item.cycles));
  return `${pageHeading("Advanced architecture", "Performance analysis", "Review cycle counts, CPI, cache effectiveness and recent instruction costs.")}
    <div class="grid grid-4" style="margin-bottom:15px">${metric("INSTRUCTIONS", performance.instructions, "recorded")}${metric("TOTAL CYCLES", clock.cycles, "clock ticks")}${metric("CPI", performance.cpi.toFixed(2), "average cycles / instruction")}${metric("CACHE HIT RATE", `${cache.hits + cache.misses ? Math.round(cache.hits * 100 / (cache.hits + cache.misses)) : 0}%`, `${cache.hits} hits`)}</div>
    <div class="grid grid-2"><section class="card"><div class="card-title">Instruction cycle profile</div><div class="bar-chart">${history.map((item) => `<span title="${item.op} · ${item.cycles} cycles" style="height:${Math.max(12, item.cycles / peak * 100)}%"></span>`).join("") || `<div class="empty-state">Run a program to display performance data.</div>`}</div><div class="metric-label">Recent instruction cycles (oldest → newest)</div></section>
      <section class="card"><div class="card-title">Execution summary</div><div class="status-box">CPU instruction counter <b>${cpu.instructionsExecuted}</b><br><br>History records <b>${performance.history.length}</b><br><br>Model <b>3 clock ticks per instruction</b></div></section></div>`;
}
