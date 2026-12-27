export class InterruptController {
  constructor() {
    this.pending = [];
    this.history = [];
    this.enabled = true;
  }

  request(source, payload = null) {
    if (!source) throw new Error("Interrupt source is required");
    this.pending.push({ source: String(source), payload, requestedAt: Date.now() });
  }

  handleNext() {
    if (!this.enabled || !this.pending.length) return null;
    const interrupt = this.pending.shift();
    const handled = { ...interrupt, handledAt: Date.now() };
    this.history.unshift(handled);
    this.history.length = Math.min(this.history.length, 30);
    return handled;
  }

  reset() {
    this.pending = [];
    this.history = [];
    this.enabled = true;
  }
}
