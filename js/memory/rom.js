export class ROM {
  constructor(size = 256) {
    this.size = size;
    this.words = new Uint32Array(size);
    this.words[0] = 0x56435331;
  }

  read(address) {
    if (!Number.isInteger(address) || address < 0 || address >= this.size) throw new Error(`ROM address out of range: ${address}`);
    return this.words[address] >>> 0;
  }

  write() {
    throw new Error("ROM is read-only");
  }
}
