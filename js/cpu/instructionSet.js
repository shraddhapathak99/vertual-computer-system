export const OPCODES = Object.freeze({
  LOAD: 1, STORE: 2, ADD: 3, SUB: 4, MUL: 5, DIV: 6, MOV: 7,
  AND: 8, OR: 9, XOR: 10, NOT: 11, JMP: 12, JZ: 13, JNZ: 14,
  CMP: 15, HALT: 16
});

export const MNEMONICS = Object.freeze(Object.fromEntries(Object.entries(OPCODES).map(([name, code]) => [code, name])));
export const REGISTER_NAMES = Object.freeze(["ACC", "R0", "R1", "R2", "R3"]);
export const REGISTER_IDS = Object.freeze(Object.fromEntries(REGISTER_NAMES.map((name, index) => [name, index])));
export const REGISTER_FOR_ID = Object.freeze(Object.fromEntries(REGISTER_NAMES.map((name, index) => [index, name])));
export const INSTRUCTION_BYTES = 4;
