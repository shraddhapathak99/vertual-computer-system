import { systemState } from "../state.js";
import { escapeHtml, pageHeading } from "../utils.js";

export function render() {
  const { interrupts } = systemState;
  return `${pageHeading("Input / output", "Interrupt controller", "Queue hardware interrupt requests and service pending events at instruction boundaries.")}
    <div class="grid grid-2"><section class="card"><div class="card-title">Request interrupt</div><label class="metric-label">Interrupt source<input class="field" data-input="interrupt-source" value="KEYBOARD" maxlength="32"></label><button class="button primary" data-action="interrupt" style="margin-top:12px">RAISE INTERRUPT</button><hr class="divider"><div class="card-title">Pending requests <span class="tag">${interrupts.pending.length}</span></div>
      ${interrupts.pending.map((item) => `<div class="interrupt-vector"><i class="interrupt-dot pending"></i><b>${escapeHtml(item.source)}</b><span class="muted">pending service</span></div>`).join("") || `<div class="empty-state">No pending interrupt requests</div>`}</section>
      <section class="card"><div class="card-title">Serviced interrupts</div>${interrupts.history.map((item) => `<div class="interrupt-vector"><i class="interrupt-dot"></i><b>${escapeHtml(item.source)}</b><span class="muted">${new Date(item.handledAt).toLocaleTimeString()}</span></div>`).join("") || `<div class="empty-state">Interrupts are serviced after the next CPU instruction.</div>`}</section></div>`;
}
