let display = document.getElementById('display');

/**
 * Appends a number to the display
 */
function appendNumber(num) {
    if (display.value === '0' && num !== '.') {
        display.value = num;
    } else if (num === '.' && display.value.includes('.')) {
        return;
    } else {
        display.value += num;
    }
}

/**
 * Appends an operator to the display
 */
function appendOperator(op) {
    let lastChar = display.value.slice(-1);
    
    // Prevent multiple operators in a row
    if (['+', '-', '×', '/', '%'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + op;
    } else {
        display.value += op;
    }
}

/**
 * Clears the display
 */
function clearDisplay() {
    display.value = '0';
}

/**
 * Deletes the last character
 */
function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

/**
 * Calculates the result
 */
function calculate() {
    try {
        let expression = display.value;
        
        // Replace display operators with JavaScript operators
        expression = expression.replace(/×/g, '*');
        expression = expression.replace(/−/g, '-');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Check if result is a valid number
        if (isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
            setTimeout(() => {
                display.value = '0';
            }, 1500);
        } else {
            // Round to 10 decimal places to avoid floating point errors
            result = Math.round(result * 10000000000) / 10000000000;
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            display.value = '0';
        }, 1500);
    }
}

/**
 * Handle keyboard input
 */
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.') {
        appendNumber('.');
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        e.preventDefault();
        if (e.key === '*') {
            appendOperator('×');
        } else if (e.key === '-') {
            appendOperator('−');
        } else {
            appendOperator(e.key);
        }
    } else if (e.key === '%') {
        appendOperator('%');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});
