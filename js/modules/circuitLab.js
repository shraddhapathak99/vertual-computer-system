import { fullAdder, halfAdder, multiplexer } from "../logic/circuits.js";
import { systemState } from "../state.js";
import { pageHeading } from "../utils.js";

export function render() {
  const inputs = systemState.circuitInputs || { a: 1, b: 1, carry: 1, select: 1 };
  const ha = halfAdder(inputs.a, inputs.b);
  const fa = fullAdder(inputs.a, inputs.b, inputs.carry);
  const mux = multiplexer(inputs.a, inputs.b, inputs.select);
  return `${pageHeading("Digital logic", "Circuit laboratory", "Compose primitive gates into adders and a 2:1 multiplexer.")}
    <section class="card" style="margin-bottom:15px"><div class="card-title">Circuit inputs</div><div class="grid grid-4">${[["A","a"],["B","b"],["Carry in","carry"],["Mux select","select"]].map(([label,key]) => `<label class="metric-label">${label}<select class="field" data-input="circuit-${key}"><option value="0" ${inputs[key] === 0 ? "selected" : ""}>0</option><option value="1" ${inputs[key] === 1 ? "selected" : ""}>1</option></select></label>`).join("")}</div><button class="button primary" data-action="circuit-test" style="margin-top:12px">EVALUATE CIRCUITS</button></section>
    <div class="circuit-board"><div class="circuit-node" style="left:8%;top:25%">A · B</div><div class="circuit-wire" style="left:19%;top:34%;width:24%"></div><div class="circuit-node" style="left:43%;top:20%">XOR</div><div class="circuit-wire" style="left:57%;top:29%;width:18%"></div><div class="circuit-node" style="left:76%;top:20%">SUM</div><div class="circuit-node" style="left:43%;top:59%">AND</div><div class="circuit-wire" style="left:57%;top:68%;width:18%"></div><div class="circuit-node" style="left:76%;top:59%">CARRY</div></div>
    <div class="grid grid-3" style="margin-top:15px">
      <section class="card"><div class="card-title">Half adder <span class="tag">A=${inputs.a} · B=${inputs.b}</span></div><div class="status-box">SUM <b>${ha.sum}</b> · CARRY <b>${ha.carry}</b></div></section>
      <section class="card"><div class="card-title">Full adder <span class="tag">A=${inputs.a} · B=${inputs.b} · CIN=${inputs.carry}</span></div><div class="status-box">SUM <b>${fa.sum}</b> · CARRY OUT <b>${fa.carry}</b></div></section>
      <section class="card"><div class="card-title">2:1 multiplexer <span class="tag">SELECT=${inputs.select}</span></div><div class="status-box">OUTPUT <b>${mux}</b> (selected input ${inputs.select ? "B" : "A"})</div></section>
    </div>`;
}
