export class ALU {
  constructor() {
    this.last = { operation: "IDLE", a: 0, b: 0, result: 0 };
  }

  reset() {
    this.last = { operation: "IDLE", a: 0, b: 0, result: 0 };
  }

  execute(operation, a, b = 0, flags = {}) {
    const left = Number(a) >>> 0;
    const right = Number(b) >>> 0;
    let result;
    switch (operation) {
      case "ADD": result = (left + right) >>> 0; flags.carry = left + right > 0xffffffff; break;
      case "SUB": result = (left - right) >>> 0; flags.carry = left >= right; break;
      case "MUL": result = Math.imul(left, right) >>> 0; break;
      case "DIV":
        if (right === 0) throw new Error("Division by zero");
        result = Math.floor(left / right) >>> 0;
        break;
      case "AND": result = left & right; break;
      case "OR": result = left | right; break;
      case "XOR": result = left ^ right; break;
      case "NOT": result = ~left >>> 0; break;
      case "CMP": result = (left - right) >>> 0; break;
      case "MOV": result = left; break;
      default: throw new Error(`Unsupported ALU operation: ${operation}`);
    }
    flags.zero = result === 0;
    flags.negative = Boolean(result & 0x80000000);
    this.last = { operation, a: left, b: right, result };
    return result;
  }
}
