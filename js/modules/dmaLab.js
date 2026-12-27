import { systemState } from "../state.js";
import { escapeHtml, hex, pageHeading } from "../utils.js";

export function render() {
  const { dma } = systemState;
  const transfer = dma.lastTransfer;
  return `${pageHeading("Input / output", "DMA controller", "Transfer words between RAM regions without using CPU instruction execution.")}
    <div class="grid grid-2"><section class="card"><div class="card-title">Configure transfer <span class="tag">${dma.busy ? "BUSY" : "IDLE"}</span></div>
      <div class="grid"><label class="metric-label">Source address<input class="field" type="number" data-input="dma-source" value="0" min="0" max="255"></label><label class="metric-label">Destination address<input class="field" type="number" data-input="dma-destination" value="40" min="0" max="255"></label><label class="metric-label">Word count<input class="field" type="number" data-input="dma-length" value="4" min="1" max="256"></label></div><button class="button primary" data-action="dma" style="margin-top:13px">START DMA TRANSFER</button>
      ${transfer ? `<div class="metric-label" style="margin-top:15px">Transferred ${transfer.length} words · ${hex(transfer.source)} → ${hex(transfer.destination)}</div><div class="transfer-progress" style="margin-top:8px"><span style="width:100%"></span></div>` : ""}</section>
      <section class="card"><div class="card-title">Transfer result</div>${transfer ? `<div class="status-box">${transfer.words.map((word, index) => `<div style="padding:4px 0">[${hex(transfer.destination + index)}] = ${hex(systemState.ram.read(transfer.destination + index), 8)}</div>`).join("")}</div>` : `<div class="empty-state">A DMA transfer request will appear here.</div>`}<p class="metric-label">Completed transfers: ${dma.transfers} · cycles: ${transfer?.length ?? 0}</p></section></div>`;
}
