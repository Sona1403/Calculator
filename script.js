// Function to append a character to the display
function add(value) {
    // Directly append the value to the display
    document.getElementById('display').value += value;
}

// Clear the display
function clearDisplay() {
    document.getElementById('display').value = '';
}

// Backspace function: remove the last character
function backspace() {
    let currentDisplay = document.getElementById('display').value;
    document.getElementById('display').value = currentDisplay.slice(0, -1);
}

// Calculate result based on the expression
function calculateResult() {
    let expression = document.getElementById('display').value;

    // Replace scientific functions like sin, cos, etc., with Math functions for evaluation
    expression = expression.replace(/\bsin\b/g, 'Math.sin')   // Replace sin with Math.sin
                           .replace(/\bcos\b/g, 'Math.cos')   // Replace cos with Math.cos
                           .replace(/\btan\b/g, 'Math.tan')   // Replace tan with Math.tan
                           .replace(/\bsqrt\b/g, 'Math.sqrt') // Replace sqrt with Math.sqrt
                           .replace(/\blog\b/g, 'Math.log')   // Replace log with Math.log
                           .replace(/\bexp\b/g, 'Math.exp')   // Replace exp with Math.exp
                           .replace(/\^/g, '**');             // Replace ^ with ** for exponentiation

    try {
        // Evaluate the expression using the Function constructor (safer than eval)
        let result = Function('return ' + expression)();
        document.getElementById('display').value = result;
    } catch (error) {
        document.getElementById('display').value = 'Error';
    }
}

// Handle keyboard input
function handleKeyboardInput(event) {
    const key = event.key;

    // Handle digit keys (0-9)
    if (key >= '0' && key <= '9') {
        add(key);
    }
    // Handle arithmetic operators
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        add(key);
    }
    // Handle special keys like decimal point and percent
    else if (key === '.' || key === '%') {
        add(key);
    }
    // Handle equals key (Enter or Return key)
    else if (key === '=' || key === 'Enter') {
        calculateResult();
    }
    // Handle parentheses
    else if (key === '(' || key === ')') {
        add(key);
    }
    // Handle clear and backspace
    else if (key === 'C') {
        clearDisplay();
    }
    else if (key === 'Backspace') {
        backspace();
    }
    // Handle scientific functions (sin, cos, etc.)
    else if (key === 's') {
        add('sin(');
    } else if (key === 'c') {
        add('cos(');
    } else if (key === 't') {
        add('tan(');
    } else if (key === 'l') {
        add('log(');
    } else if (key === 'e') {
        add('exp(');
    } else if (key === '^') { 
        add('^');
    }
}

// Add an event listener for keydown events
document.addEventListener('keydown', handleKeyboardInput);
