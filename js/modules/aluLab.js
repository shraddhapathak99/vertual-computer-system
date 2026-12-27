import { systemState } from "../state.js";
import { hex, pageHeading } from "../utils.js";

export function render() {
  const result = systemState.alu.last;
  return `${pageHeading("Execution unit", "ALU laboratory", "Evaluate integer arithmetic and bitwise operations using the shared ALU.")}
    <div class="grid grid-2">
      <section class="card"><div class="card-title">ALU input controls</div>
        <div class="grid grid-2"><label class="metric-label">Operation<select class="field" data-input="alu-operation"><option>ADD</option><option>SUB</option><option>MUL</option><option>DIV</option><option>AND</option><option>OR</option><option>XOR</option><option>NOT</option></select></label>
        <label class="metric-label">Operand A<input class="field" type="number" data-input="alu-left" value="12"></label><label class="metric-label">Operand B<input class="field" type="number" data-input="alu-right" value="4"></label></div>
        <button class="button primary" data-action="alu-test" style="margin-top:14px">EXECUTE ALU</button>
      </section>
      <section class="card"><div class="card-title">Latest ALU result</div><div class="alu-flow"><div class="alu-box">${hex(result.a, 8)}</div><b>${result.operation}</b><div class="alu-box">${hex(result.b, 8)}</div><span>→</span><div class="alu-box alu-result">${hex(result.result, 8)}</div></div>
        <div class="status-box">ZERO <b>${result.result === 0}</b> · NEGATIVE <b>${Boolean(result.result & 0x80000000)}</b></div>
      </section>
    </div>`;
}
