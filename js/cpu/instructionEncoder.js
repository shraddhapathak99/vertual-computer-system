import { OPCODES, REGISTER_IDS } from "./instructionSet.js";

const field = (value, max, label) => {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > max) throw new Error(`${label} is out of range`);
  return n;
};

export function encodeInstruction(instruction) {
  const opcode = OPCODES[instruction.op];
  if (!opcode) throw new Error(`Unknown instruction: ${instruction.op}`);
  const a = instruction.a ? REGISTER_IDS[String(instruction.a).toUpperCase()] : 0;
  const b = instruction.b && typeof instruction.b === "string" ? REGISTER_IDS[instruction.b.toUpperCase()] : 0;
  if (instruction.a && a === undefined) throw new Error(`Unknown register: ${instruction.a}`);
  if (instruction.b && typeof instruction.b === "string" && b === undefined) throw new Error(`Unknown register: ${instruction.b}`);
  const immediate = field(instruction.imm ?? 0, 0x1ffff, "Immediate");
  const mode = instruction.mode === "register" ? 1 : 0;
  return (((opcode & 0x3f) << 26) | ((a & 0xf) << 22) | ((b & 0xf) << 18) | ((mode & 1) << 17) | immediate) >>> 0;
}

export const encodeHex = (instruction) => encodeInstruction(instruction).toString(16).toUpperCase().padStart(8, "0");
