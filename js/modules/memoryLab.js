import { systemState } from "../state.js";
import { escapeHtml, hex, pageHeading, table } from "../utils.js";

export function render() {
  const { ram, memory } = systemState;
  const cells = Array.from({ length: 64 }, (_, address) => `<div class="memory-cell ${ram.read(address) ? "filled" : ""}"><span>${hex(address, 2)}</span>${hex(ram.read(address), 4)}</div>`).join("");
  const rows = systemState.bus.history.filter((event) => event.type.includes("READ") || event.type.includes("WRITE") || event.type === "FETCH").slice(0, 8).map((event) => [
    `<span class="mono">${event.type}</span>`, `<span class="mono">${hex(event.address)}</span>`, `<span class="mono">${hex(event.data, 8)}</span>`
  ]);
  return `${pageHeading("Memory hierarchy", "RAM & ROM", "Inspect 256-word RAM, read-only boot ROM and the latest memory transactions.")}
    <div class="grid grid-2" style="margin-bottom:15px"><section class="card"><div class="card-title">Memory read / RAM write</div><div class="grid grid-2"><label class="metric-label">Read address<input class="field" type="number" data-input="memory-read-address" min="0" max="${memory.romBase + memory.rom.size - 1}" value="0"></label><label class="metric-label">RAM write address<input class="field" type="number" data-input="memory-address" min="0" max="${ram.size - 1}" value="48"></label><label class="metric-label">Write value<input class="field" type="number" data-input="memory-value" value="42"></label></div><div class="button-row" style="margin-top:12px"><button class="button primary" data-action="memory-read">READ ADDRESS</button><button class="button" data-action="memory-write">WRITE RAM</button></div><p class="metric-label">ROM base: ${hex(memory.romBase)} · ${memory.rom.size} read-only words</p></section>
    <section class="card"><div class="card-title">Memory transaction log</div>${table(["OPERATION", "ADDRESS", "DATA"], rows)}</section></div>
    <section class="card"><div class="card-title">RAM address space <small>Showing addresses 0–63 of ${ram.size}</small></div><div class="memory-grid">${cells}</div></section>
    <div class="status-box" style="margin-top:12px">Last access: ${memory.lastAccess ? `${escapeHtml(memory.lastAccess.operation)} ${hex(memory.lastAccess.address)} → ${hex(memory.lastAccess.value, 8)} (${memory.lastAccess.region})` : "none"}</div>`;
}
