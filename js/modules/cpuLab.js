import { systemState } from "../state.js";
import { hex, pageHeading, registerGrid, metric } from "../utils.js";

export function render() {
  const { cpu, controlUnit, clock, pipeline } = systemState;
  return `${pageHeading("Processor", "CPU laboratory", "Inspect processor registers, control signals and the current execution stage.")}
    <div class="grid grid-3" style="margin-bottom:15px">${metric("PROGRAM COUNTER", hex(cpu.registers.read("PC")), "next instruction address")}${metric("INSTRUCTIONS", cpu.instructionsExecuted, "completed")}${metric("CLOCK", clock.cycles, "total cycles")}</div>
    <div class="grid grid-2">
      <section class="card"><div class="card-title"><span>Register bank</span><span class="tag">32-BIT</span></div>${registerGrid(cpu)}</section>
      <section class="card"><div class="card-title"><span>Processor datapath</span><small>${cpu.halted ? "HALTED" : "ACTIVE"}</small></div><div class="cpu-visual"><div class="cpu-core"><div><strong>CPU</strong><small>FETCH · DECODE · EXECUTE</small></div></div></div></section>
      <section class="card"><div class="card-title">Control unit signals</div><div class="status-box">${Object.entries(controlUnit.signals).map(([key, value]) => `<div style="padding:4px 0">${key.toUpperCase()} <b>${value}</b></div>`).join("")}</div></section>
      <section class="card"><div class="card-title">Pipeline snapshot</div><div class="pipeline-stages">${pipeline.stages.map((stage) => `<div class="pipeline-stage"><b>${stage.name}</b><small>${stage.instruction || "—"}</small></div>`).join("")}</div></section>
    </div>`;
}
