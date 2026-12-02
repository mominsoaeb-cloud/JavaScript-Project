const Calculator = {
    Display_Value: "0",
    First_Operand: null,
    Wait_Second_Operand: false,
    operator: null
};

function Update_Display() {
    document.querySelector(".calculator-screen").value = Calculator.Display_Value;
}

function Input_Digit(digit) {
    if (Calculator.Wait_Second_Operand) {
        Calculator.Display_Value = digit;
        Calculator.Wait_Second_Operand = false;
    } else {
        Calculator.Display_Value =
            Calculator.Display_Value === "0"
                ? digit
                : Calculator.Display_Value + digit;
    }
}

function Input_Decimal() {
    if (Calculator.Wait_Second_Operand) {
        Calculator.Display_Value = "0.";
        Calculator.Wait_Second_Operand = false;
    } else if (!Calculator.Display_Value.includes(".")) {
        Calculator.Display_Value += ".";
    }
}

function Calculate(firstOperand, secondOperand, operator) {
    if (operator === "+") return firstOperand + secondOperand;
    if (operator === "-") return firstOperand - secondOperand;
    if (operator === "*") return firstOperand * secondOperand;
    if (operator === "/") {
        if (secondOperand === 0) return "Cannot divide by zero";
        return firstOperand / secondOperand;
    }
}

function Handle_Operator(nextOperator) {
    const inputValue = parseFloat(Calculator.Display_Value);

    if (Calculator.operator && Calculator.Wait_Second_Operand) {
        Calculator.operator = nextOperator;
        return;
    }

    if (Calculator.First_Operand === null) {
        Calculator.First_Operand = inputValue;
    } else if (Calculator.operator) {
        const result = Calculate(
            Calculator.First_Operand,
            inputValue,
            Calculator.operator
        );

        Calculator.Display_Value =
            typeof result === "number"
                ? String(Number(result.toFixed(9)))
                : result;
        Calculator.First_Operand =
            typeof result === "number" ? result : null;
    }

    if (Calculator.Display_Value === "Cannot divide by zero") {
        Calculator.operator = null;
        Calculator.First_Operand = null;
        Calculator.Wait_Second_Operand = false;
        return;
    }

    Calculator.Wait_Second_Operand = true;
    Calculator.operator = nextOperator;
}

function Handle_Equals() {
    if (Calculator.operator === null || Calculator.First_Operand === null) return;

    const secondOperand = parseFloat(Calculator.Display_Value);
    const result = Calculate(
        Calculator.First_Operand,
        secondOperand,
        Calculator.operator
    );

    Calculator.Display_Value =
        typeof result === "number"
            ? String(Number(result.toFixed(9)))
            : result;
    Calculator.First_Operand = null;
    Calculator.operator = null;
    Calculator.Wait_Second_Operand = false;
}

function Calculator_Reset() {
    Calculator.Display_Value = "0";
    Calculator.First_Operand = null;
    Calculator.Wait_Second_Operand = false;
    Calculator.operator = null;
}

Update_Display();

document.querySelector(".calculator-keys").addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.value === "=") {
        Handle_Equals();
    } else if (target.classList.contains("operator")) {
        Handle_Operator(target.value);
    } else if (target.classList.contains("decimal")) {
        Input_Decimal();
    } else if (target.classList.contains("all-clear")) {
        Calculator_Reset();
    } else {
        Input_Digit(target.value);
    }

    Update_Display();
});
