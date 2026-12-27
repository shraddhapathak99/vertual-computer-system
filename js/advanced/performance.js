export class Performance {
  constructor() {
    this.reset();
  }

  record(cycle) {
    this.instructions += 1;
    this.cycles += cycle.clockCycles ?? 3;
    this.history.unshift({ pc: cycle.pc, op: cycle.instruction.op, cycles: cycle.clockCycles ?? 3 });
    this.history.length = Math.min(32, this.history.length);
  }

  get cpi() {
    return this.instructions ? this.cycles / this.instructions : 0;
  }

  reset() {
    this.instructions = 0;
    this.cycles = 0;
    this.history = [];
  }
}
