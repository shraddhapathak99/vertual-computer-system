export const GATES = Object.freeze({
  AND: (a, b) => Number(Boolean(a) && Boolean(b)),
  OR: (a, b) => Number(Boolean(a) || Boolean(b)),
  XOR: (a, b) => Number(Boolean(a) !== Boolean(b)),
  NAND: (a, b) => Number(!(Boolean(a) && Boolean(b))),
  NOR: (a, b) => Number(!(Boolean(a) || Boolean(b))),
  NOT: (a) => Number(!Boolean(a))
});

export function truthTable(gate) {
  const operation = GATES[String(gate).toUpperCase()];
  if (!operation) throw new Error(`Unknown logic gate: ${gate}`);
  return gate.toUpperCase() === "NOT"
    ? [0, 1].map((a) => ({ a, output: operation(a) }))
    : [0, 1].flatMap((a) => [0, 1].map((b) => ({ a, b, output: operation(a, b) })));
}
