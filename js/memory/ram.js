export class RAM {
  constructor(size = 256) {
    if (!Number.isInteger(size) || size < 1) throw new Error("RAM size must be a positive integer");
    this.size = size;
    this.bytes = new Uint32Array(size);
  }

  read(address) {
    this.assertAddress(address);
    return this.bytes[address] >>> 0;
  }

  write(address, value) {
    this.assertAddress(address);
    this.bytes[address] = Number(value) >>> 0;
    return this.bytes[address];
  }

  load(address, words) {
    if (!Array.isArray(words) || address < 0 || address + words.length > this.size) throw new Error("Program does not fit in RAM");
    words.forEach((word, offset) => this.write(address + offset, word));
  }

  clear() {
    this.bytes.fill(0);
  }

  assertAddress(address) {
    if (!Number.isInteger(address) || address < 0 || address >= this.size) throw new Error(`RAM address out of range: ${address}`);
  }
}
