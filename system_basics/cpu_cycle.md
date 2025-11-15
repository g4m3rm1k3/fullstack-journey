# CPU Fetch-Decode-Execute Cycle

1. **Fetch** - Get next instruction from memory.
2. **Decode** - Determine what kind of operation it is (add, store, jump);
3. **Execute** - Perform the operation using registers and ALU

## Example (JavaScript -> CPU)

`let x = 5 + 3`

- JS Engine (V8) converts this into bytecode.
- CUP:
  1. Fetch instruction (add)
  2. Decode operands (5, 3)
  3. Execute addition
  4. Store result in memory