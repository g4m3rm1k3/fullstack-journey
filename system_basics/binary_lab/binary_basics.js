// Binary and ASCII Playground

// --- Converting decimal -> binary ---
function toBinary(num) {
  return num.toString(2); // built in base-2 conversion
}

// --- Converting binary -> decimal ---
function toDecimal(binStr) {
  return parseInt(binStr, 2);
}

// --- ASCII encoding ---
function charToAscii(char) {
  return char.charCodeAt(0);
}

function asciiToChar(code) {
  return String.fromCharCode(code);
}

// Tests (TDD mindset)
console.log("Decimal 42 ->  Binary:", toBinary(42));
console.log("Binary 101010 -> Decimal:", toDecimal("101010"));
console.log("'A' -> ASCII:", charToAscii("A"));
console.log("65 -> Char:", asciiToChar(65));

// Add two 4-digit binary strings
function addBinary(a, b) {
  const sum = parseInt(a, 2)+parseInt(b, 2);
  return sum.toString(2).padStart(4, "0");
}

// Test
console.log("1010 + 0101 =", addBinary("1010", "0101"));
