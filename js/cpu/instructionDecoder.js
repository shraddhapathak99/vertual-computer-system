import { MNEMONICS, REGISTER_FOR_ID } from "./instructionSet.js";

export function decodeInstruction(machineCode) {
  const word = Number(machineCode) >>> 0;
  const opcode = (word >>> 26) & 0x3f;
  const name = MNEMONICS[opcode];
  if (!name) throw new Error(`Invalid opcode: ${opcode}`);
  return {
    op: name,
    opcode,
    a: REGISTER_FOR_ID[(word >>> 22) & 0xf] ?? "ACC",
    b: REGISTER_FOR_ID[(word >>> 18) & 0xf] ?? "ACC",
    mode: (word >>> 17) & 1 ? "register" : "immediate",
    imm: word & 0x1ffff,
    machineCode: word
  };
}
