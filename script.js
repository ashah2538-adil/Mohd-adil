// Basic calculator logic functions (exported for testing)
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return 'Error';
    return a / b;
}

// UI Interaction code (only runs in browser)
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const display = document.getElementById('display');
        const buttons = document.querySelectorAll('.btn');
        let currentInput = '';
        let previousInput = '';
        let operation = null;

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                if (button.classList.contains('number')) {
                    handleNumber(button.innerText);
                } else if (button.classList.contains('operator')) {
                    handleOperator(button.dataset.action);
                } else if (button.classList.contains('clear')) {
                    handleClear();
                } else if (button.classList.contains('equals')) {
                    handleEquals();
                }
                updateDisplay();
            });
        });

        function handleNumber(number) {
            if (number === '.' && currentInput.includes('.')) return;
            currentInput += number;
        }

        function handleOperator(op) {
            if (currentInput === '') return;
            if (previousInput !== '') {
                handleEquals();
            }
            operation = op;
            previousInput = currentInput;
            currentInput = '';
        }

        function handleClear() {
            currentInput = '';
            previousInput = '';
            operation = null;
        }

        function handleEquals() {
            let result;
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);

            if (isNaN(prev) || isNaN(current)) return;

            switch (operation) {
                case 'add':
                    result = add(prev, current);
                    break;
                case 'subtract':
                    result = subtract(prev, current);
                    break;
                case 'multiply':
                    result = multiply(prev, current);
                    break;
                case 'divide':
                    result = divide(prev, current);
                    break;
                default:
                    return;
            }

            currentInput = result.toString();
            operation = null;
            previousInput = '';
        }

        function updateDisplay() {
            display.innerText = currentInput || previousInput || '0';
        }
    });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { add, subtract, multiply, divide };
}
