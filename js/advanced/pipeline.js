export class Pipeline {
  constructor() {
    this.stages = ["IF", "ID", "EX", "MEM", "WB"].map((name) => ({ name, instruction: null }));
    this.history = [];
  }

  advance(instruction) {
    this.stages = this.stages.map((stage, index) => ({
      ...stage,
      instruction: index === 0 ? instruction : this.stages[index - 1].instruction
    }));
    this.history.unshift(this.stages.map((stage) => ({ ...stage })));
    this.history.length = Math.min(12, this.history.length);
    return this.stages;
  }

  reset() {
    this.stages = this.stages.map(({ name }) => ({ name, instruction: null }));
    this.history = [];
  }
}
