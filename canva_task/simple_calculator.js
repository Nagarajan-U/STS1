// simple_calculator.js

// PURE MATH FUNCTIONS
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}

// DOM INTERACTION HANDLER (For when it's used in the browser)
function handleUI(operation) {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("output").innerText = "Please enter valid numbers.";
        return;
    }

    if (operation === 'add') result = add(num1, num2);
    else if (operation === 'subtract') result = subtract(num1, num2);
    else if (operation === 'multiply') result = multiply(num1, num2);
    else if (operation === 'divide') result = divide(num1, num2);

    if (typeof result === "string") {
        document.getElementById("output").innerText = result;
    } else {
        document.getElementById("output").innerText = "Result: " + result;
    }
}

// Export the math functions cleanly so Jest can find them
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { add, subtract, multiply, divide };
}