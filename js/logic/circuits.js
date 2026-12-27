import { GATES } from "./logicGates.js";

export function halfAdder(a, b) {
  return { sum: GATES.XOR(a, b), carry: GATES.AND(a, b) };
}

export function fullAdder(a, b, carryIn = 0) {
  const first = halfAdder(a, b);
  const second = halfAdder(first.sum, carryIn);
  return { sum: second.sum, carry: GATES.OR(first.carry, second.carry) };
}

export function multiplexer(a, b, select) {
  return select ? Number(Boolean(b)) : Number(Boolean(a));
}
