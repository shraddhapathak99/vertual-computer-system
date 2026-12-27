export class IOController {
  constructor(dma, interrupts) {
    this.dma = dma;
    this.interrupts = interrupts;
    this.devices = new Map();
  }

  attach(name, device) {
    if (!name || !device) throw new Error("A device name and device are required");
    this.devices.set(String(name), device);
  }

  requestInterrupt(name, payload) {
    this.interrupts.request(name, payload);
  }
}
