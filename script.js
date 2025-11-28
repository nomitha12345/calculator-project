// ========================================
// CALCULATOR JAVASCRIPT - MINOR PROJECT
// Author: Your Name
// Date: November 2024
// ========================================

// Wait for DOM to fully load before executing
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all DOM elements using getElementById and querySelectorAll
    const display = document.getElementById('display');
    const previousOperation = document.getElementById('previousOperation');
    const numberButtons = document.querySelectorAll('[data-number]');
    const operatorButtons = document.querySelectorAll('[data-operation]');
    const clearButton = document.getElementById('clearBtn');
    const equalsButton = document.getElementById('equalsBtn');
    const decimalButton = document.getElementById('decimalBtn');
    const squareButton = document.getElementById('squareBtn');

    // Calculator state variables
    let currentValue = '0';
    let previousValue = null;
    let operation = null;
    let waitingForOperand = false;

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    /**
     * Updates the calculator display with current values
     * Uses innerText to update the display
     */
    function updateDisplay() {
        // Update main display
        display.innerText = currentValue;
        
        // Update previous operation display
        if (previousValue !== null && operation) {
            previousOperation.innerText = `${previousValue} ${operation}`;
        } else {
            previousOperation.innerText = '';
        }
    }

    /**
     * Handles number button input
     * @param {string} num - The number clicked (0-9)
     */
    function handleNumberInput(num) {
        // If waiting for new operand, replace display
        if (waitingForOperand) {
            currentValue = String(num);
            waitingForOperand = false;
        } else {
            // Append number to display (replace if currently showing '0')
            if (currentValue === '0') {
                currentValue = String(num);
            } else {
                currentValue = currentValue + num;
            }
        }
        updateDisplay();
    }

    /**
     * Handles decimal point button click
     * Prevents multiple decimal points
     */
    function handleDecimal() {
        // Start new number with '0.' if waiting for operand
        if (waitingForOperand) {
            currentValue = '0.';
            waitingForOperand = false;
        } else {
            // Only add decimal if there isn't one already
            if (currentValue.indexOf('.') === -1) {
                currentValue = currentValue + '.';
            }
        }
        updateDisplay();
    }

    /**
     * Performs mathematical calculation
     * @param {number} firstValue - First number
     * @param {number} secondValue - Second number
     * @param {string} operator - Mathematical operator (+, -, *, /, %)
     * @returns {number|string} - Result or 'Error'
     */
    function performCalculation(firstValue, secondValue, operator) {
        // Convert string values to numbers
        const first = parseFloat(firstValue);
        const second = parseFloat(secondValue);
        
        // Use if/else statements to perform operations
        if (operator === '+') {
            return first + second;
        } else if (operator === '-') {
            return first - second;
        } else if (operator === '*') {
            return first * second;
        } else if (operator === '/') {
            // Check for division by zero
            if (second === 0) {
                return 'Error';
            }
            return first / second;
        } else if (operator === '%') {
            // Modulo operation
            return first % second;
        } else {
            return second;
        }
    }

    /**
     * Handles operator button clicks (+, -, *, /, %)
     * @param {string} nextOperation - The operator clicked
     */
    function handleOperation(nextOperation) {
        const inputValue = parseFloat(currentValue);
        
        // Store first value or calculate if there's already an operation
        if (previousValue === null) {
            previousValue = inputValue;
        } else if (operation) {
            // Perform calculation with previous values
            const result = performCalculation(previousValue, inputValue, operation);
            
            // Handle error case (like division by zero)
            if (result === 'Error') {
                currentValue = 'Error';
                previousValue = null;
                operation = null;
                updateDisplay();
                return;
            }
            
            currentValue = String(result);
            previousValue = result;
        }
        
        // Set up for next operand
        waitingForOperand = true;
        operation = nextOperation;
        updateDisplay();
    }

    /**
     * Handles equals button (=)
     * Completes the calculation
     */
    function handleEquals() {
        const inputValue = parseFloat(currentValue);
        
        // Only calculate if we have all necessary values
        if (previousValue !== null && operation) {
            const result = performCalculation(previousValue, inputValue, operation);
            
            // Handle error case
            if (result === 'Error') {
                currentValue = 'Error';
            } else {
                currentValue = String(result);
            }
            
            // Reset calculator state
            previousValue = null;
            operation = null;
            waitingForOperand = true;
            updateDisplay();
        }
    }

    /**
     * Handles square button (x²)
     * Calculates the square of current number
     */
    function handleSquare() {
        const inputValue = parseFloat(currentValue);
        // Calculate square by multiplying number by itself
        const result = inputValue * inputValue;
        
        currentValue = String(result);
        waitingForOperand = true;
        updateDisplay();
    }

    /**
     * Handles AC (All Clear) button
     * Resets calculator to initial state
     */
    function handleClear() {
        currentValue = '0';
        previousValue = null;
        operation = null;
        waitingForOperand = false;
        updateDisplay();
    }

    // ========================================
    // EVENT LISTENERS
    // ========================================

    // Add click event listeners for all number buttons
    // Using forEach loop to iterate through NodeList
    numberButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const number = button.getAttribute('data-number');
            handleNumberInput(number);
        });
    });

    // Add click event listeners for all operator buttons
    operatorButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const operator = button.getAttribute('data-operation');
            handleOperation(operator);
        });
    });

    // Event listener for clear button (AC)
    clearButton.addEventListener('click', handleClear);

    // Event listener for equals button (=)
    equalsButton.addEventListener('click', handleEquals);

    // Event listener for decimal button (.)
    decimalButton.addEventListener('click', handleDecimal);

    // Event listener for square button (x²)
    squareButton.addEventListener('click', handleSquare);

    // ========================================
    // KEYBOARD SUPPORT (BONUS FEATURE)
    // ========================================

    // Add keyboard support for better user experience
    document.addEventListener('keydown', function(event) {
        const key = event.key;
        
        // Handle number keys (0-9)
        if (key >= '0' && key <= '9') {
            handleNumberInput(key);
        } 
        // Handle operator keys
        else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            handleOperation(key);
        }
        // Handle Enter or = key as equals
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            handleEquals();
        }
        // Handle Escape or 'c' key for clear
        else if (key === 'Escape' || key.toLowerCase() === 'c') {
            handleClear();
        }
        // Handle decimal point
        else if (key === '.') {
            handleDecimal();
        }
        // Handle Backspace to delete last digit
        else if (key === 'Backspace') {
            if (currentValue.length > 1) {
                currentValue = currentValue.slice(0, -1);
            } else {
                currentValue = '0';
            }
            updateDisplay();
        }
    });

    // Initialize display when page loads
    updateDisplay();

    // Console log to confirm script loaded successfully
    console.log('Calculator initialized successfully!');
    console.log('Try clicking buttons or using your keyboard!');
});