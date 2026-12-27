export class DMAController {
  constructor(memory, bus, clock) {
    this.memory = memory;
    this.bus = bus;
    this.clock = clock;
    this.busy = false;
    this.transfers = 0;
    this.lastTransfer = null;
  }

  transfer(source, destination, length) {
    if (this.busy) throw new Error("DMA controller is already busy");
    if (![source, destination, length].every(Number.isInteger) || source < 0 || destination < 0 || length < 1) {
      throw new Error("DMA source, destination and length must be valid non-negative integers");
    }
    this.busy = true;
    try {
      const words = Array.from({ length }, (_, offset) => this.memory.read(source + offset, "DMA_READ"));
      words.forEach((word, offset) => {
        this.memory.write(destination + offset, word, "DMA_WRITE");
        this.clock.tick(1);
      });
      this.transfers += 1;
      this.lastTransfer = { source, destination, length, words };
      return this.lastTransfer;
    } finally {
      this.busy = false;
    }
  }

  reset() {
    this.busy = false;
    this.transfers = 0;
    this.lastTransfer = null;
  }
}
