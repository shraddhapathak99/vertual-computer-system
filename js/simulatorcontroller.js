import { assembleProgram, loadProgram, runProgram, stepProgram, pauseProgram, DEFAULT_PROGRAM } from "./simulator.js";
import { systemState, resetSystem } from "./state.js";

export function attachSimulatorControls(onUpdate) {
  if (window.__simulatorControlsAttached) return;
  window.__simulatorControlsAttached = true;
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const input = (name) => document.querySelector(`[data-input="${name}"]`);
    try {
      if (action === "assemble") {
        const editor = input("assembly");
        const result = assembleProgram(editor ? editor.value : DEFAULT_PROGRAM);
        systemState.program = result;
      } else if (action === "load") {
        if (!systemState.program) {
          const editor = input("assembly");
          systemState.program = assembleProgram(editor ? editor.value : DEFAULT_PROGRAM);
        }
        loadProgram(systemState.program);
      } else if (action === "run") {
        if (!systemState.program) {
          const editor = input("assembly");
          loadProgram(assembleProgram(editor ? editor.value : DEFAULT_PROGRAM));
        }
        await runProgram(1000, onUpdate);
      } else if (action === "step") {
        if (!systemState.program) {
          const editor = input("assembly");
          loadProgram(assembleProgram(editor ? editor.value : DEFAULT_PROGRAM));
        }
        stepProgram();
      } else if (action === "pause") pauseProgram();
      else if (action === "reset") resetSystem();
      else if (action === "dma") {
        const source = Number(input("dma-source")?.value ?? 0);
        const destination = Number(input("dma-destination")?.value ?? 40);
        const length = Number(input("dma-length")?.value ?? 4);
        systemState.dma.transfer(source, destination, length);
      } else if (action === "interrupt") {
        systemState.interrupts.request(input("interrupt-source")?.value || "EXTERNAL", { message: "Manual interrupt request" });
      } else if (action === "memory-write") {
        systemState.memory.write(Number(input("memory-address")?.value), Number(input("memory-value")?.value));
      } else if (action === "memory-read") {
        systemState.memory.read(Number(input("memory-read-address")?.value), "READ");
      } else if (action === "cache-mode") {
        const mode = input("cache-mode")?.value || "direct";
        const ways = Number(input("cache-ways")?.value || 2);
        systemState.cache.configure(mode, ways);
      } else if (action === "cache-read") {
        systemState.memory.read(Number(input("cache-address")?.value || 0));
      } else if (action === "alu-test") {
        const operation = input("alu-operation")?.value || "ADD";
        const left = Number(input("alu-left")?.value || 0);
        const right = Number(input("alu-right")?.value || 0);
        systemState.alu.execute(operation, left, right, {});
      } else if (action === "gate-test") {
        const left = Number(input("gate-left")?.value || 0) ? 1 : 0;
        const right = Number(input("gate-right")?.value || 0) ? 1 : 0;
        systemState.logicInputs = { left, right };
      } else if (action === "circuit-test") {
        systemState.circuitInputs = {
          a: Number(input("circuit-a")?.value || 0) ? 1 : 0,
          b: Number(input("circuit-b")?.value || 0) ? 1 : 0,
          carry: Number(input("circuit-carry")?.value || 0) ? 1 : 0,
          select: Number(input("circuit-select")?.value || 0) ? 1 : 0
        };
      }
      systemState.lastError = null;
    } catch (error) {
      systemState.lastError = error instanceof Error ? error.message : String(error);
    }
    onUpdate();
  });
}
