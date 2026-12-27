import { RegisterBank } from "./registers.js";

export class CPU {
  constructor() {
    this.registers = new RegisterBank();
    this.halted = false;
    this.instructionsExecuted = 0;
    this.lastExecution = null;
  }

  reset() {
    this.registers.reset();
    this.halted = false;
    this.instructionsExecuted = 0;
    this.lastExecution = null;
  }
}
