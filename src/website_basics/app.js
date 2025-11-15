console.log("App loaded successfully!");

// Query DOM elements by ID (DOM API)

const btn = document.getElementById("demoBtn");
const out = document.getElementById("output");

// Add an event listener (Observer pattern)
btn.addEventListener("click", () => {
  out.innerText = "Button clicked!";
});

// Pure function: deterministic transformation
function formatMessage(text) {
  return `Result: ${text}`;
}

btn.addEventListener("click", () => {
    const msg = formatMessage("Button clicked!");
    out.innerText = msg;
})