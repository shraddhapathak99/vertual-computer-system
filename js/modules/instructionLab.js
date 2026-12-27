import { systemState } from "../state.js";
import { DEFAULT_PROGRAM } from "../simulator.js";
import { escapeHtml, pageHeading, table } from "../utils.js";

const operandsFor = (instruction) => {
  if (instruction.op === "HALT") return "—";
  if (["JMP", "JZ", "JNZ"].includes(instruction.op)) return String(instruction.imm);
  if (instruction.op === "NOT") return instruction.a;
  return `${instruction.a}, ${instruction.mode === "register" ? instruction.b : instruction.imm}`;
};

export function render() {
  const program = systemState.program;
  const rows = (program?.instructions || []).map((item) => [
    `<span class="mono">${item.address}</span>`, `<b class="mono">${escapeHtml(item.op)}</b>`, `<span class="mono">${item.opcode}</span>`,
    `<span class="mono">${escapeHtml(operandsFor(item))}</span>`, `<span class="mono">${item.machineHex}</span>`
  ]);
  return `${pageHeading("Instruction set", "Instruction assembler", "Translate assembly mnemonics into encoded 32-bit instructions.")}
    <div class="grid grid-2"><section class="card"><div class="card-title">Program source</div><textarea class="code-editor" data-input="assembly" spellcheck="false">${escapeHtml(program?.source || DEFAULT_PROGRAM)}</textarea>
      <div class="button-row" style="margin-top:12px"><button class="button primary" data-action="assemble">ASSEMBLE</button><button class="button" data-action="load">LOAD PROGRAM</button><button class="button success" data-action="run">RUN</button></div></section>
      <section class="card"><div class="card-title">Encoded instructions <span class="tag">${rows.length} INSTRUCTIONS</span></div>${table(["WORD", "MNEMONIC", "OPCODE", "OPERANDS", "MACHINE CODE"], rows)}</section></div>`;
}
