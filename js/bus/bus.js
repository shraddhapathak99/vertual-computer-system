export class SystemBus {
  constructor() {
    this.history = [];
    this.address = 0;
    this.data = 0;
    this.control = "IDLE";
    this.sequence = 0;
  }

  transact(type, address, data = 0) {
    this.address = Number(address) >>> 0;
    this.data = Number(data) >>> 0;
    this.control = String(type).toUpperCase();
    const event = { type: this.control, address: this.address, data: this.data, sequence: ++this.sequence, time: Date.now() };
    this.history.unshift(event);
    this.history.length = Math.min(this.history.length, 40);
    return event;
  }

  reset() {
    this.history = [];
    this.address = 0;
    this.data = 0;
    this.control = "IDLE";
    this.sequence = 0;
  }
}
