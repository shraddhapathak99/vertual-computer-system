export class RegisterBank {
  constructor() {
    this.reset();
  }

  reset() {
    this.values = { PC: 0, IR: 0, MAR: 0, MDR: 0, ACC: 0, R0: 0, R1: 0, R2: 0, R3: 0 };
    this.flags = { zero: false, negative: false, carry: false, overflow: false };
  }

  read(name) {
    const key = String(name).toUpperCase();
    if (!(key in this.values)) throw new Error(`Unknown register: ${name}`);
    return this.values[key] >>> 0;
  }

  write(name, value) {
    const key = String(name).toUpperCase();
    if (!(key in this.values)) throw new Error(`Unknown register: ${name}`);
    this.values[key] = Number(value) >>> 0;
  }

  snapshot() {
    return { ...this.values, flags: { ...this.flags } };
  }
}
