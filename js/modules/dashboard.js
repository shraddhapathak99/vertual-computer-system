import { systemState } from "../state.js";
import { DEFAULT_PROGRAM } from "../simulator.js";
import { escapeHtml, hex, metric, pageHeading, registerGrid, table } from "../utils.js";

export function render() {
  const { cpu, clock, cache, performance, history, program, lastError } = systemState;
  const latest = history[0];
  const source = program?.source || DEFAULT_PROGRAM;
  const codeRows = (program?.instructions || []).map((item) => [
    `<span class="mono">${hex(item.address, 2)}</span>`,
    `<span class="mono">${escapeHtml(item.op)}</span>`,
    `<span class="mono">${item.opcode}</span>`,
    `<span class="mono">${hex(item.imm, 5)}</span>`,
    `<span class="mono">${item.machineHex}</span>`
  ]);
  return `${pageHeading("System overview", "Virtual Computer System", "A hands-on model of a von Neumann computer, from instruction encoding to execution.")}
    ${lastError ? `<div class="alert" role="alert">${escapeHtml(lastError)}</div>` : ""}
    <div class="grid grid-4" style="margin-bottom:15px">
      ${metric("INSTRUCTIONS", cpu.instructionsExecuted, "executed since load")}
      ${metric("CLOCK CYCLES", clock.cycles, "3-cycle instruction model")}
      ${metric("CACHE HIT RATE", `${cache.hits + cache.misses ? Math.round(cache.hits * 100 / (cache.hits + cache.misses)) : 0}%`, `${cache.hits} hits / ${cache.misses} misses`)}
      ${metric("AVERAGE CPI", performance.cpi.toFixed(2), "cycles per instruction")}
    </div>
    <div class="simulator-layout">
      <section class="card">
        <div class="card-title"><span>Assembly workspace</span><small>256-word RAM · 32-bit machine words</small></div>
        <textarea class="code-editor" data-input="assembly" spellcheck="false" aria-label="Assembly program">${escapeHtml(source)}</textarea>
        <div class="sim-controls" style="margin-top:12px">
          <button class="button primary" data-action="assemble">ASSEMBLE</button>
          <button class="button" data-action="load">LOAD PROGRAM</button>
          <button class="button success" data-action="run">RUN</button>
          <button class="button" data-action="step">STEP</button>
          <button class="button" data-action="pause">PAUSE</button>
          <button class="button danger" data-action="reset">RESET</button>
        </div>
        <hr class="divider">
        <div class="split"><span class="card-title" style="margin:0">Machine code</span><span class="tag">${program ? `${program.instructions.length} WORDS` : "NOT ASSEMBLED"}</span></div>
        ${table(["ADDRESS", "INSTRUCTION", "OPCODE", "ADDRESS FIELD", "MACHINE CODE"], codeRows)}
      </section>
      <div class="grid">
        <section class="card">
          <div class="card-title"><span>CPU registers</span><small>${cpu.halted ? "HALTED" : systemState.running ? "RUNNING" : "READY"}</small></div>
          ${registerGrid(cpu)}
        </section>
        <section class="card">
          <div class="card-title"><span>Last instruction trace</span><small>${latest ? `PC ${hex(latest.pc, 2)}` : "AWAITING EXECUTION"}</small></div>
          ${latest ? `<div class="status-box">
            <div>OPCODE <b>${escapeHtml(latest.instruction.op)}</b> · ADDRESS <b>${hex(latest.address, 5)}</b> · WORD <b>${hex(latest.machineCode, 8)}</b></div>
            <div style="margin-top:8px">ALU <b>${latest.aluResult === null ? "—" : hex(latest.aluResult, 8)}</b> · CYCLES <b>${latest.totalCycles}</b></div>
            <div style="margin-top:8px">MEMORY <b>${latest.memoryAccess ? `${latest.memoryAccess.type} ${hex(latest.memoryAccess.address)} = ${hex(latest.memoryAccess.value, 8)}` : "NONE"}</b></div>
            <div style="margin-top:8px">CONTROL <b>${escapeHtml(Object.entries(latest.controlSignals).filter(([, value]) => value && value !== "IDLE").map(([key, value]) => `${key}:${value}`).join(" · ") || "IDLE")}</b></div>
            <div style="margin-top:8px">BUS <b>${latest.busActivity.map((event) => `${event.type}@${hex(event.address)}`).join(" · ") || "IDLE"}</b></div>
          </div>` : `<div class="empty-state">Assemble and execute to see a live instruction trace.</div>`}
        </section>
        <section class="card"><div class="card-title"><span>Execution history</span><small>${history.length} events</small></div>
          <div class="execution-log">${history.slice(0, 8).map((item) => `<details class="log-item"><summary><strong>PC ${hex(item.pc, 2)}</strong> · ${escapeHtml(item.instruction.op)} · IR ${hex(item.machineCode, 8)} · ${item.clockCycles} cycles</summary><div style="padding:8px 0">OPCODE ${item.opcode} · ADDRESS ${hex(item.address, 5)} · MACHINE ${hex(item.machineCode, 8)}<br>MAR ${hex(item.registers.MAR)} · MDR ${hex(item.registers.MDR, 8)} · ALU ${item.aluResult === null ? "—" : hex(item.aluResult, 8)}<br>REGISTERS ${["ACC", "R0", "R1", "R2", "R3"].map((name) => `${name}=${hex(item.registers[name])}`).join(" · ")}<br>MEMORY ${item.memoryAccess ? `${item.memoryAccess.type}@${hex(item.memoryAccess.address)}=${hex(item.memoryAccess.value, 8)}` : "NONE"}<br>CONTROL ${escapeHtml(Object.entries(item.controlSignals).map(([key, value]) => `${key}:${value}`).join(" · "))}<br>BUS ${item.busActivity.map((event) => `${event.type}@${hex(event.address)}`).join(" · ")}</div></details>`).join("") || `<div class="empty-state">No instructions executed</div>`}</div>
        </section>
      </div>
    </div>`;
}
