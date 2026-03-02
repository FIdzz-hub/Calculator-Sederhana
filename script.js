// const display = document.getElementById("display");
// const buttons = document.getElementById(".btn")

// let current = "";
// let previous = "";
// let operator = null;

// function updateDisplay(value) {
//     display.textContent = value || "0";
// }

// function clearAll() {
//     let current = "";
//     let previous = "";
//     let operator = null;
//     updateDisplay("0");
// }

// function appendNumber(number) {
//     if (number === "0" && current === "0") return;

//     current += number;
//     updateDisplay(current);
// }

// function chooseOperator(op) {
//     if (current === "") return;

//     if (previous !== "") {
//         calculate();
//     }

//     operator = op;
//     previous = current;
//     current = "";
// }

// function calculate() {
//     if(!operator || current === "" || previous === "");

//     let result;
//     const prev = parseFloat(previous);
//     const curr = parseFloat(current);

//     switch (operator) {
//         case "+":
//             result = prev + curr;
//             break;
//         case "-":
//             result = prev - curr
//             break;
//         case "*":
//             result = prev * curr
//             break
//         case "/":
//             result = curr === 0 ? "error" : prev / curr;
//             break;
//         default:
//             break;
//     }

//     current = result.toString();
//     operator = null;
//     previous = "";
//     updateDisplay(current);
// }

// buttons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//         const value = btn.dataset.value;
//         const action = btn.dataset.action;

//         if(btn.classList.contains("btn-number")) {
//             appendNumber(value);
//         }

//         if(action === "operator") {
//             chooseOperator(value);
//         }

//         if (action === "clear") {
//             clearAll();
//         }

//         if(action === "calculate") {
//             calculate();
//         }
//     });
// });

// updateDisplay("0");

//ai
const display = document.querySelector(".display-text");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

// Update tampilan
function updateDisplay() {
    display.textContent = currentInput;
}

// Event klik semua tombol
buttons.addEventListener("click", function (e) {
    const button = e.target;

    if (!button.matches("button")) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    // ======================
    // ANGKA
    // ======================
    if (button.classList.contains("btn-number")) {
        if (waitingForSecondValue) {
            currentInput = value;
            waitingForSecondValue = false;
        } else {
            currentInput =
                currentInput === "0" ? value : currentInput + value;
        }
        updateDisplay();
        return;
    }

    // ======================
    // OPERATOR
    // ======================
    if (action === "operator") {
        if (operator && waitingForSecondValue) {
            operator = value;
            return;
        }

        if (firstValue === null) {
            firstValue = parseFloat(currentInput);
        } else if (operator) {
            const result = calculate(firstValue, parseFloat(currentInput), operator);
            currentInput = String(result);
            firstValue = result;
            updateDisplay();
        }

        operator = value;
        waitingForSecondValue = true;
        return;
    }

    // ======================
    // EQUAL (=)
    // ======================
    if (action === "calculate") {
        if (operator === null || waitingForSecondValue) return;

        const result = calculate(firstValue, parseFloat(currentInput), operator);
        currentInput = String(result);
        firstValue = null;
        operator = null;
        updateDisplay();
        return;
    }

    // ======================
    // CLEAR (AC)
    // ======================
    if (action === "clear") {
        currentInput = "0";
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
        updateDisplay();
        return;
    }
});

// ======================
// FUNCTION HITUNG
// ======================
function calculate(first, second, operator) {
    switch (operator) {
        case "+":
            return first + second;
        case "-":
            return first - second;
        case "*":
            return first * second;
        case "/":
            return second === 0 ? 0 : first / second;
        default:
            return second;
    }
}
