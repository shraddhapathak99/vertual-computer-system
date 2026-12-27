export class MemoryController {
  constructor(ram, rom, cache, bus) {
    this.ram = ram;
    this.rom = rom;
    this.cache = cache;
    this.bus = bus;
    this.romBase = 0xf000;
    this.lastAccess = null;
  }

  read(address, type = "READ") {
    if (address >= this.romBase && address < this.romBase + this.rom.size) {
      const value = this.rom.read(address - this.romBase);
      this.bus.transact(type, address, value);
      this.lastAccess = { operation: type, address, value, region: "ROM", hit: false };
      return value;
    }
    const result = this.cache.access(address, (location) => this.ram.read(location), (location, word) => this.ram.write(location, word));
    const value = result.value;
    this.bus.transact(type, address, value);
    this.lastAccess = { operation: type, address, value, region: "RAM", hit: result.hit, line: result.line };
    return value;
  }

  write(address, value, type = "WRITE") {
    this.ram.assertAddress(address);
    const result = this.cache.access(address, (location) => this.ram.read(location), (location, word) => this.ram.write(location, word), value);
    this.bus.transact(type, address, value);
    this.lastAccess = { operation: type, address, value: Number(value) >>> 0, region: "RAM", hit: result.hit, line: result.line };
    return Number(value) >>> 0;
  }
}
