import { ExecutionCycle } from "./cpu/executionCycle.js";

export class ExecutionEngine extends ExecutionCycle {
  run(maxInstructions = 1000) {
    const results = [];
    while (!this.cpu.halted && results.length < maxInstructions) {
      const result = this.step();
      if (!result) break;
      results.push(result);
    }
    if (!this.cpu.halted && results.length === maxInstructions) throw new Error(`Execution limit reached (${maxInstructions} instructions)`);
    return results;
  }
}
