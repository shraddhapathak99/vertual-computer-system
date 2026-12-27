import { OPCODES, REGISTER_IDS } from "./cpu/instructionSet.js";
import { encodeInstruction, encodeHex } from "./cpu/instructionEncoder.js";

const parseNumber = (value, labels, lineNumber) => {
  const token = value.trim();
  if (Object.prototype.hasOwnProperty.call(labels, token.toUpperCase())) return labels[token.toUpperCase()];
  const parsed = /^-?0x[0-9a-f]+$/i.test(token) ? Number.parseInt(token, 16) : Number(token);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 0x1ffff) throw new Error(`Line ${lineNumber}: invalid address/immediate "${token}"`);
  return parsed;
};

const parseLines = (source) => source.split(/\r?\n/).map((raw, index) => {
  const cleaned = raw.replace(/;.*/, "").replace(/#.*/, "").trim();
  if (!cleaned) return null;
  const match = cleaned.match(/^(?:(\w+):\s*)?(.*)$/);
  return { line: index + 1, label: match[1]?.toUpperCase() ?? null, code: match[2].trim() };
}).filter(Boolean);

export function assemble(source) {
  const lines = parseLines(String(source ?? ""));
  if (!lines.some((entry) => entry.code)) throw new Error("Assembly program is empty");
  const labels = {};
  let address = 0;
  for (const entry of lines) {
    if (entry.label) {
      if (Object.prototype.hasOwnProperty.call(labels, entry.label)) throw new Error(`Line ${entry.line}: duplicate label ${entry.label}`);
      labels[entry.label] = address;
    }
    if (entry.code) address += 1;
  }
  const instructions = [];
  address = 0;
  for (const entry of lines) {
    if (!entry.code) continue;
    const [mnemonic, ...operandParts] = entry.code.split(/\s+/);
    const op = mnemonic.toUpperCase();
    if (!OPCODES[op]) throw new Error(`Line ${entry.line}: unknown instruction "${mnemonic}"`);
    const operands = operandParts.join(" ").split(",").map((part) => part.trim()).filter(Boolean);
    const instruction = { op, opcode: OPCODES[op], address, line: entry.line, a: null, b: null, imm: 0, mode: "immediate" };
    const need = (count) => {
      if (operands.length !== count) throw new Error(`Line ${entry.line}: ${op} expects ${count} operand${count === 1 ? "" : "s"}`);
    };
    const reg = (value) => {
      const name = value.toUpperCase();
      if (!(name in REGISTER_IDS)) throw new Error(`Line ${entry.line}: invalid register "${value}"`);
      return name;
    };
    if (["LOAD", "STORE"].includes(op)) {
      need(2);
      instruction.a = reg(operands[0]);
      instruction.imm = parseNumber(operands[1], labels, entry.line);
    } else if (["ADD", "SUB", "MUL", "DIV", "AND", "OR", "XOR", "CMP"].includes(op)) {
      need(2);
      instruction.a = reg(operands[0]);
      if (REGISTER_IDS[operands[1].toUpperCase()] !== undefined) {
        instruction.b = reg(operands[1]);
        instruction.mode = "register";
      } else {
        instruction.imm = parseNumber(operands[1], labels, entry.line);
      }
    } else if (op === "MOV") {
      need(2);
      instruction.a = reg(operands[0]);
      if (REGISTER_IDS[operands[1].toUpperCase()] !== undefined) {
        instruction.b = reg(operands[1]);
        instruction.mode = "register";
      } else instruction.imm = parseNumber(operands[1], labels, entry.line);
    } else if (op === "NOT") {
      need(1);
      instruction.a = reg(operands[0]);
    } else if (["JMP", "JZ", "JNZ"].includes(op)) {
      need(1);
      instruction.imm = parseNumber(operands[0], labels, entry.line);
    } else {
      need(0);
    }
    instruction.machineCode = encodeInstruction(instruction);
    instruction.machineHex = encodeHex(instruction);
    instructions.push(instruction);
    address += 1;
  }
  return { instructions, words: instructions.map((instruction) => instruction.machineCode), labels, source: String(source ?? "") };
}
