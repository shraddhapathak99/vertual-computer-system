import * as dashboard from "./modules/dashboard.js";
import * as cpuLab from "./modules/cpuLab.js";
import * as aluLab from "./modules/aluLab.js";
import * as instructionLab from "./modules/instructionLab.js";
import * as memoryLab from "./modules/memoryLab.js";
import * as cacheLab from "./modules/cacheLab.js";
import * as logicLab from "./modules/logicLab.js";
import * as circuitLab from "./modules/circuitLab.js";
import * as busLab from "./modules/busLab.js";
import * as dmaLab from "./modules/dmaLab.js";
import * as interruptLab from "./modules/interruptLab.js";
import * as pipelineLab from "./modules/pipelineLab.js";
import * as performanceLab from "./modules/performanceLab.js";

export const routes = [
  { id: "dashboard", label: "Dashboard", icon: "▦", view: dashboard },
  { id: "cpu", label: "CPU & Registers", icon: "◈", view: cpuLab },
  { id: "alu", label: "ALU Lab", icon: "∑", view: aluLab },
  { id: "instruction", label: "Instruction Set", icon: "⌘", view: instructionLab },
  { id: "memory", label: "Memory & ROM", icon: "▤", view: memoryLab },
  { id: "cache", label: "Cache Mapping", icon: "▧", view: cacheLab },
  { id: "logic", label: "Logic Gates", icon: "⌁", view: logicLab },
  { id: "circuit", label: "Digital Circuits", icon: "⌬", view: circuitLab },
  { id: "bus", label: "System Bus", icon: "↔", view: busLab },
  { id: "dma", label: "DMA Controller", icon: "⇢", view: dmaLab },
  { id: "interrupt", label: "Interrupts", icon: "⚡", view: interruptLab },
  { id: "pipeline", label: "Pipeline", icon: "≋", view: pipelineLab },
  { id: "performance", label: "Performance", icon: "◫", view: performanceLab }
];

export function currentRoute() {
  const routeName = window.location.hash.slice(1) || "dashboard";
  return routes.find((route) => route.id === routeName) || routes[0];
}

export function renderRoute(container) {
  const route = currentRoute();
  container.innerHTML = route.view.render();
  return route;
}
