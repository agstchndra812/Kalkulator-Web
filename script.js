const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";   // angka yang sedang diketik
let expression = "";     // seluruh ekspresi yang ditampilkan
let operator = "";
let firstNumber = null;

function clearOperatorIndicator() {
  document.querySelectorAll(".btn.operator").forEach(btn => btn.classList.remove("active"));
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const num = btn.getAttribute("data-num");
    const op = btn.getAttribute("data-op");

    if (btn.id === "clear") {
      currentInput = "";
      expression = "";
      firstNumber = null;
      operator = "";
      display.textContent = "0";
      clearOperatorIndicator();
    } else if (btn.id === "equals") {
      if (firstNumber !== null && operator && currentInput !== "") {
        const result = operate(firstNumber, operator, parseFloat(currentInput));
        display.textContent = result;
        currentInput = result.toString();
        expression = result.toString();
        firstNumber = null;
        operator = "";
        clearOperatorIndicator();
      }
    } else if (num !== null) {
      if (num === "." && currentInput.includes(".")) return;
      currentInput += num;
      expression += num;
      display.textContent = expression;
    } else if (op !== null) {
      if (currentInput === "" && firstNumber === null) return;

      if (firstNumber === null) {
        firstNumber = parseFloat(currentInput);
      } else if (operator) {
        firstNumber = operate(firstNumber, operator, parseFloat(currentInput));
      }

      operator = op;
      currentInput = "";
      expression += ` ${op} `;
      display.textContent = expression;

      // indikator operator aktif
      clearOperatorIndicator();
      btn.classList.add("active");
    }
  });
});

function operate(a, op, b) {
  switch(op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "Error";
    default: return b;
  }
}
