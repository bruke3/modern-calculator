// GRAB OUR HTML ELEMENTS
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const equalButton = document.querySelector(".equals");
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');

const currentDisplay = document.querySelector(".current-display");
const previousDisplay = document.querySelector(".previous-display");


// CREATE STATE
let currentValue = "0";
let previousValue = "";
let operator = null;


// CREATE THE DISPLAY FUNCTION
function updateDisplay(){
    currentDisplay.textContent = currentValue;

    if (previousValue && operator) {
        previousDisplay.textContent = 
        `${previousValue} ${operator}`;
    } else {
        previousDisplay.textContent = "";
    }
}


// HANDLE BUTTONS
numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "."  && currentValue.includes(".")) {
            return;
        }

        if ( currentValue === "0" && value !== ".") {
            currentValue = value;
        } else {
            currentValue += value;
        }

        updateDisplay();
    });

});

// HANDLE OPERATORS
operatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (operator !== null) {
            calculate();
        }

        previousValue = currentValue;

        operator = button.dataset.operator;

        currentValue = "0";

        updateDisplay();
    });
});

// THE ACTUAL CALCULATOR ENGINE
function calculate() {

    const previous = Number(previousValue);
    const current = Number(currentValue);

    let result;

    switch (operator) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":
            if (current === 0) {
                result = "Error";
            } else {
                result = previous / current;
            }
            break;

        default:
                return;
    }

    currentValue = String(result);
    previousValue = "";
    operator = null;

    updateDisplay();
}


// HANDLE EQUALS
equalButton.addEventListener("click", () => {

    if (operator === null || previousValue === "") {
        return;
    }

    calculate();

});

// ADD CLEAR
clearButton.addEventListener("click", () => {

    currentValue = "0";
    previousValue = "";
    operator = null;

    updateDisplay();

});

// ADD DELETE
deleteButton.addEventListener("click", () => {

    if (currentValue.length === 1) {
        currentValue = "0";
    } else {
        currentValue = currentValue.slice(0, -1);
    }

    updateDisplay();

});