# Virtual Computer System

A browser-based, modular computer-architecture simulator built with native JavaScript ES modules. It models a shared CPU, RAM/ROM, cache, ALU, bus, DMA controller, interrupt controller, clock, pipeline, and performance counters. No build step or external runtime dependency is required.

## Run

Open `index.html` in a modern browser. For browsers that restrict ES modules on `file://`, start a local static server from this directory, for example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Using the simulator

1. On Dashboard, edit the assembly program and choose **ASSEMBLE**.
2. Review the generated word addresses, opcodes, address fields, and 32-bit machine words.
3. Choose **LOAD PROGRAM**, then **STEP** or **RUN**. **PAUSE** stops continuous execution and **RESET** clears CPU/RAM/cache/history/cycle state.
4. Use the specialist labs to inspect registers, ALU results, RAM, cache behavior, bus traffic, DMA copies, interrupts, pipeline stages, logic gates, circuits, and performance.

The default program computes `7 + 5` and stores the result at RAM address 32. Assembly instructions occupy one 32-bit word each. The instruction format stores a six-bit opcode, four-bit destination/source register fields, an operand mode bit, and a 17-bit immediate/address. Available general registers are `ACC`, `R0`, `R1`, `R2`, and `R3`; the visible `PC`, `IR`, `MAR`, and `MDR` are maintained by the CPU.

### Assembly syntax

```asm
MOV R0, 7
MOV R1, 5
ADD R0, R1
STORE R0, 32
HALT
```

Labels are supported for branches:

```asm
        MOV R0, 3
LOOP:   SUB R0, 1
        JNZ LOOP
        HALT
```

Supported instructions: `LOAD`, `STORE`, `ADD`, `SUB`, `MUL`, `DIV`, `MOV`, `AND`, `OR`, `XOR`, `NOT`, `JMP`, `JZ`, `JNZ`, `CMP`, and `HALT`. Use `;` or `#` for line comments. Addresses and immediates may be decimal or hexadecimal (`0x...`).

## Architecture

- `js/state.js` creates the single shared machine instance used by every page.
- `js/cpu/` contains registers, encoding/decoding, the control unit, and fetch/decode/execute cycle.
- `js/memory/` contains RAM, ROM, cache mapping, and the memory controller.
- `js/modules/` contains the 13 routed simulator pages.
- `css/` contains shared and feature-specific stylesheets.

The clock counts three ticks per completed instruction (fetch, decode, execute). Cache writes are write-through. RAM is 256 words; the ROM is read-only and mapped at address `0xF000`. DMA copies actual RAM words and consumes one cycle per transferred word. Interrupts queue as hardware requests and are serviced after the next completed CPU instruction.
