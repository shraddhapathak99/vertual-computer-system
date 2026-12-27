export class Cache {
  constructor({ lineCount = 8, blockSize = 1, mode = "direct", ways = 2 } = {}) {
    this.lineCount = lineCount;
    this.blockSize = blockSize;
    this.mode = mode;
    this.ways = ways;
    this.lines = Array.from({ length: lineCount }, () => ({ valid: false, tag: -1, data: [], lastUsed: 0 }));
    this.clock = 0;
    this.hits = 0;
    this.misses = 0;
  }

  configure(mode, ways = this.ways) {
    if (!["direct", "associative", "set-associative"].includes(mode)) throw new Error(`Unknown cache mapping: ${mode}`);
    this.mode = mode;
    this.ways = Math.max(1, Math.min(this.lineCount, Number(ways) || 1));
    this.clear();
  }

  access(address, readWord, writeWord, writeValue) {
    if (!Number.isInteger(address) || address < 0) throw new Error("Invalid cache address");
    const block = Math.floor(address / this.blockSize);
    const offset = address % this.blockSize;
    let candidates;
    let tag;
    if (this.mode === "associative") {
      candidates = this.lines.map((_, index) => index);
      tag = block;
    } else if (this.mode === "set-associative") {
      const sets = Math.max(1, Math.floor(this.lineCount / this.ways));
      const set = block % sets;
      candidates = Array.from({ length: this.ways }, (_, way) => set * this.ways + way).filter((index) => index < this.lineCount);
      tag = Math.floor(block / sets);
    } else {
      const index = block % this.lineCount;
      candidates = [index];
      tag = Math.floor(block / this.lineCount);
    }
    let lineIndex = candidates.find((index) => this.lines[index].valid && this.lines[index].tag === tag);
    let hit = lineIndex !== undefined;
    if (!hit) {
      this.misses += 1;
      lineIndex = candidates.find((index) => !this.lines[index].valid);
      if (lineIndex === undefined) lineIndex = candidates.reduce((oldest, index) =>
        this.lines[index].lastUsed < this.lines[oldest].lastUsed ? index : oldest, candidates[0]);
      const start = block * this.blockSize;
      const data = Array.from({ length: this.blockSize }, (_, index) => readWord(start + index));
      this.lines[lineIndex] = { valid: true, tag, data, lastUsed: 0 };
    } else {
      this.hits += 1;
    }
    const line = this.lines[lineIndex];
    line.lastUsed = ++this.clock;
    if (writeValue !== undefined) {
      line.data[offset] = Number(writeValue) >>> 0;
      writeWord(address, writeValue);
    }
    return { value: line.data[offset] >>> 0, hit, line: lineIndex, block };
  }

  clear() {
    this.lines = Array.from({ length: this.lineCount }, () => ({ valid: false, tag: -1, data: [], lastUsed: 0 }));
    this.hits = 0;
    this.misses = 0;
    this.clock = 0;
  }
}
