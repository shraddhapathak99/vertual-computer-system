export class ControlUnit {
  constructor() {
    this.signals = { fetch: false, decode: false, memoryRead: false, memoryWrite: false, aluOp: "IDLE", registerWrite: false, branch: false, halt: false };
  }

  set(signals) {
    this.signals = { ...this.signals, ...signals };
    return { ...this.signals };
  }

  reset() {
    this.signals = { fetch: false, decode: false, memoryRead: false, memoryWrite: false, aluOp: "IDLE", registerWrite: false, branch: false, halt: false };
  }
}
