export class Clock {
  constructor() {
    this.cycles = 0;
    this.frequency = 1_000_000;
  }

  tick(count = 1) {
    if (!Number.isInteger(count) || count < 0) throw new Error("Clock tick count must be a non-negative integer");
    this.cycles += count;
    return this.cycles;
  }

  reset() {
    this.cycles = 0;
  }
}
