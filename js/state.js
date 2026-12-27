import { CPU } from "./cpu/cpu.js";
import { ControlUnit } from "./cpu/controlUnit.js";
import { RAM } from "./memory/ram.js";
import { ROM } from "./memory/rom.js";
import { Cache } from "./memory/cache.js";
import { Memory } from "./memory/memory.js";
import { ALU } from "./alu/alu.js";
import { SystemBus } from "./bus/bus.js";
import { DMAController } from "./io/dma.js";
import { InterruptController } from "./io/interrupt.js";
import { IOController } from "./io/ioController.js";
import { Clock } from "./advanced/clock.js";
import { Pipeline } from "./advanced/pipeline.js";
import { Performance } from "./advanced/performance.js";
import { ExecutionEngine } from "./executionEngine.js";

const cpu = new CPU();
const ram = new RAM(256);
const rom = new ROM(256);
const cache = new Cache({ lineCount: 8, blockSize: 1, mode: "direct" });
const bus = new SystemBus();
const clock = new Clock();
const memory = new Memory(ram, rom, cache, bus);
const alu = new ALU();
const controlUnit = new ControlUnit();
const interrupts = new InterruptController();
const dma = new DMAController(memory, bus, clock);
const io = new IOController(dma, interrupts);
const pipeline = new Pipeline();
const performance = new Performance();
const engine = new ExecutionEngine({ cpu, memory, alu, controlUnit, bus, clock, pipeline, interrupts });

export const systemState = {
  cpu, ram, rom, cache, memory, alu, bus, dma, interrupts, io, clock, pipeline, performance, controlUnit, engine,
  program: null,
  history: [],
  running: false,
  lastError: null
};

export function resetSystem() {
  cpu.reset();
  ram.clear();
  cache.clear();
  bus.reset();
  alu.reset();
  memory.lastAccess = null;
  clock.reset();
  pipeline.reset();
  performance.reset();
  dma.reset();
  interrupts.reset();
  controlUnit.reset();
  systemState.program = null;
  systemState.history = [];
  systemState.running = false;
  systemState.lastError = null;
}
