import { decodeInstruction } from "./instructionDecoder.js";

const isRegister = (name) => ["ACC", "R0", "R1", "R2", "R3"].includes(name);

export class ExecutionCycle {
  constructor({ cpu, memory, alu, controlUnit, bus, clock, pipeline, interrupts }) {
    Object.assign(this, { cpu, memory, alu, controlUnit, bus, clock, pipeline, interrupts });
  }

  step() {
    if (this.cpu.halted) return null;
    const registers = this.cpu.registers;
    const startPC = registers.read("PC");
    const busSequence = this.bus.sequence;
    registers.write("MAR", startPC);
    this.controlUnit.set({ fetch: true, decode: false, memoryRead: true, memoryWrite: false, aluOp: "IDLE", registerWrite: false, branch: false, halt: false });
    const word = this.memory.read(startPC, "FETCH");
    registers.write("MDR", word);
    registers.write("IR", word);
    registers.write("PC", startPC + 1);
    this.clock.tick();

    const instruction = decodeInstruction(word);
    this.controlUnit.set({ fetch: false, decode: true, memoryRead: false });
    this.clock.tick();
    const before = registers.snapshot();
    this.controlUnit.reset();
    this.controlUnit.set({ decode: true });
    let aluResult = null;
    let memoryAccess = null;
    let controlSignals;
    const operandB = instruction.mode === "register" ? registers.read(instruction.b) : instruction.imm;

    switch (instruction.op) {
      case "LOAD":
        registers.write("MAR", instruction.imm);
        registers.write("MDR", this.memory.read(instruction.imm));
        memoryAccess = { type: "READ", address: instruction.imm, value: registers.read("MDR") };
        registers.write(instruction.a, registers.read("MDR"));
        controlSignals = { memoryRead: true, registerWrite: true, aluOp: "PASS" };
        break;
      case "STORE": {
        const value = registers.read(instruction.a);
        registers.write("MAR", instruction.imm);
        registers.write("MDR", value);
        this.memory.write(instruction.imm, value);
        memoryAccess = { type: "WRITE", address: instruction.imm, value };
        controlSignals = { memoryWrite: true, registerWrite: false, aluOp: "IDLE" };
        break;
      }
      case "MOV":
        aluResult = this.alu.execute("MOV", instruction.mode === "register" ? registers.read(instruction.b) : instruction.imm, 0, registers.flags);
        registers.write(instruction.a, aluResult);
        controlSignals = { registerWrite: true, aluOp: "MOV" };
        break;
      case "NOT":
        aluResult = this.alu.execute("NOT", registers.read(instruction.a), 0, registers.flags);
        registers.write(instruction.a, aluResult);
        controlSignals = { registerWrite: true, aluOp: "NOT" };
        break;
      case "ADD": case "SUB": case "MUL": case "DIV": case "AND": case "OR": case "XOR":
        aluResult = this.alu.execute(instruction.op, registers.read(instruction.a), operandB, registers.flags);
        registers.write(instruction.a, aluResult);
        registers.write("ACC", aluResult);
        controlSignals = { registerWrite: true, aluOp: instruction.op };
        break;
      case "CMP":
        aluResult = this.alu.execute("CMP", registers.read(instruction.a), operandB, registers.flags);
        controlSignals = { registerWrite: false, aluOp: "CMP" };
        break;
      case "JMP":
        registers.write("PC", instruction.imm);
        controlSignals = { branch: true, registerWrite: false, aluOp: "IDLE" };
        break;
      case "JZ":
        if (registers.flags.zero) registers.write("PC", instruction.imm);
        controlSignals = { branch: registers.flags.zero, registerWrite: false, aluOp: "IDLE" };
        break;
      case "JNZ":
        if (!registers.flags.zero) registers.write("PC", instruction.imm);
        controlSignals = { branch: !registers.flags.zero, registerWrite: false, aluOp: "IDLE" };
        break;
      case "HALT":
        this.cpu.halted = true;
        controlSignals = { halt: true, registerWrite: false, aluOp: "IDLE" };
        break;
      default:
        throw new Error(`Execution is not implemented for ${instruction.op}`);
    }

    this.clock.tick();
    this.cpu.instructionsExecuted += 1;
    this.pipeline.advance(instruction.op);
    const interrupt = this.interrupts.handleNext();
    this.controlUnit.reset();
    controlSignals = this.controlUnit.set(controlSignals);
    const result = {
      pc: startPC,
      instruction,
      opcode: instruction.opcode,
      address: instruction.imm,
      machineCode: word,
      before,
      registers: registers.snapshot(),
      aluResult,
      memoryAccess,
      controlSignals,
      busActivity: this.bus.history.filter((event) => event.sequence > busSequence),
      clockCycles: 3,
      totalCycles: this.clock.cycles,
      interrupt
    };
    this.cpu.lastExecution = result;
    return result;
  }
}
