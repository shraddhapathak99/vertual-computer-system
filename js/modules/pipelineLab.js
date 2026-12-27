import { systemState } from "../state.js";
import { pageHeading } from "../utils.js";

export function render() {
  const stages = systemState.pipeline.stages;
  const recent = systemState.pipeline.history.slice(0, 8);
  return `${pageHeading("Advanced architecture", "Instruction pipeline", "Visualize five pipeline stages as instructions advance through the processor.")}
    <section class="card"><div class="card-title">Current pipeline registers <span class="tag">5 STAGES</span></div><div class="pipeline-stages">${stages.map((stage) => `<div class="pipeline-stage"><b>${stage.name}</b><small>${stage.instruction || "EMPTY"}</small></div>`).join("")}</div></section>
    <section class="card" style="margin-top:15px"><div class="card-title">Recent pipeline snapshots</div>${recent.length ? `<div class="execution-log">${recent.map((snapshot, index) => `<div class="log-item"><strong>Cycle ${systemState.clock.cycles - index * 3}</strong> · ${snapshot.map((stage) => `${stage.name}:${stage.instruction || "—"}`).join(" | ")}</div>`).join("")}</div>` : `<div class="empty-state">Step or run an assembly program to populate the pipeline.</div>`}</section>`;
}
