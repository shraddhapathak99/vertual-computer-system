import { assemble } from "./assembler.js";
import { systemState } from "./state.js";

export const DEFAULT_PROGRAM = `; Add two values and store the result
        MOV R0, 7
        MOV R1, 5
        ADD R0, R1
        STORE R0, 32
        HALT`;

export function assembleProgram(source) {
  const result = assemble(source);
  systemState.lastError = null;
  return result;
}

export function loadProgram(program) {
  if (!program || !Array.isArray(program.words)) throw new Error("Assemble a program before loading it");
  systemState.ram.load(0, program.words);
  systemState.cpu.reset();
  systemState.cpu.registers.write("PC", 0);
  systemState.cache.clear();
  systemState.history = [];
  systemState.program = program;
  systemState.running = false;
  systemState.lastError = null;
  return program;
}

export function stepProgram() {
  try {
    const result = systemState.engine.step();
    if (result) {
      systemState.history.unshift(result);
      systemState.performance.record(result);
      if (result.instruction.op === "HALT") systemState.running = false;
    }
    systemState.lastError = null;
    return result;
  } catch (error) {
    systemState.lastError = error instanceof Error ? error.message : String(error);
    systemState.running = false;
    throw error;
  }
}

export async function runProgram(maxInstructions = 1000, onStep = () => {}) {
  if (systemState.running) throw new Error("The processor is already running");
  systemState.running = true;
  const results = [];
  let lastRender = Date.now();
  try {
    while (systemState.running && !systemState.cpu.halted && results.length < maxInstructions) {
      const result = stepProgram();
      if (!result) break;
      results.push(result);
      if (Date.now() - lastRender >= 250) {
        onStep();
        lastRender = Date.now();
      }
      await new Promise((resolve) => setTimeout(resolve, 16));
    }
    if (!systemState.cpu.halted && results.length === maxInstructions) throw new Error(`Execution limit reached (${maxInstructions} instructions)`);
    return results;
  } finally {
    systemState.running = false;
    onStep();
  }
}

export function pauseProgram() {
  systemState.running = false;
}
