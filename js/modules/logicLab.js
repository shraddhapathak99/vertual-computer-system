import { truthTable } from "../logic/logicGates.js";
import { systemState } from "../state.js";
import { pageHeading, table } from "../utils.js";

export function render() {
  const inputs = systemState.logicInputs || { left: 1, right: 0 };
  const gates = ["AND", "OR", "XOR", "NAND", "NOR"];
  const rows = gates.map((gate) => [gate, ...truthTable(gate).map((item) => `${item.a}${item.b} → ${item.output}`)]);
  return `${pageHeading("Digital logic", "Logic gate simulator", "Evaluate common Boolean gates and inspect their truth tables.")}
    <section class="card" style="margin-bottom:15px"><div class="card-title">Input signals</div><div class="grid grid-2"><label class="metric-label">Input A (0 or 1)<input class="field" type="number" min="0" max="1" data-input="gate-left" value="${inputs.left}"></label><label class="metric-label">Input B (0 or 1)<input class="field" type="number" min="0" max="1" data-input="gate-right" value="${inputs.right}"></label></div><button class="button primary" data-action="gate-test" style="margin-top:12px">EVALUATE GATES</button></section>
    <div class="gate-grid">${gates.map((gate) => `<div class="gate-card"><b>${gate}</b><output>${truthTable(gate).find((item) => item.a === inputs.left && item.b === inputs.right)?.output ?? 0}</output></div>`).join("")}</div>
    <section class="card" style="margin-top:15px"><div class="card-title">Truth table</div>${table(["GATE", "INPUT COMBINATIONS → OUTPUT"], rows)}</section>`;
}
