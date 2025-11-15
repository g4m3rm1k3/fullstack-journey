// Simple Memory Simulation
// Concept: RAM is an array of memory cells storing values

const MEMORY_SIZE = 8; // pretend we have 8 bytes of RAM
const memory = new Array(MEMORY_SIZE).fill(0); // intialize with zeros

// Write a value
function write(address, value) {
  if (address < 0 || address >= MEMORY_SIZE) {
    throw new Error("Memory address out of range");
  }
  memory[address] = value;
  console.log(`Wrote ${value} to address ${address}`);
}

// Read a value
function read(address) {
  if (address < 0 || address >= MEMORY_SIZE) {
    throw new Error("Memory address out of range");
  }
  console.log(`Read from ${address}: ${memory[address]}`);
  return memory[address];4525
  
}

// Mini test (TDD test)
write(2, 42);
read(2);

function assertEqual(actual, expected, desc) {
  if (actual === expected) {
    console.log(`PASS: ${desc}`);
  } else {
    console.error(`FAIL: ${desc} - Expected ${expected}, got ${actual}`);
  }
}

// Test: Memory should return what was written
write(3, 99);
assertEqual(read(3), 99, "Memory cell 3 should contain 99");;
