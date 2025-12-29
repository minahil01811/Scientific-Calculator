let displayValue = '0';
let firstNumber = '';
let operator = '';

const display = document.getElementById('current-display');
const previousDisplay = document.getElementById('previous-display');

function showDisplay() {
    display.innerText = displayValue;
    if (operator !== '') {
        previousDisplay.innerText = firstNumber + ' ' + operator;
    } else {
        previousDisplay.innerText = '';
    }
}

function addNumber(num) {
    if (num === '.' && displayValue.includes('.')) {
        return;
    }
    if (displayValue === '0') {
        displayValue = num;
    } else {
        displayValue = displayValue + num;
    }
    showDisplay();
}

function clearAll() {
    displayValue = '0';
    firstNumber = '';
    operator = '';
    showDisplay();
}

function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    showDisplay();
}

function setOperator(op) {
    if (displayValue === '0') {
        return;
    }
    if (firstNumber !== '' && operator !== '') {
        calculate();
    }
    firstNumber = displayValue;
    operator = op;
    displayValue = '0';
    showDisplay();
}

function calculate() {
    if (firstNumber === '' || operator === '') {
        return;
    }
    
    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(displayValue);
    let answer;
    
    if (operator === '+') {
        answer = num1 + num2;
    } else if (operator === '−') {
        answer = num1 - num2;
    } else if (operator === '×') {
        answer = num1 * num2;
    } else if (operator === '÷') {
        answer = num1 / num2;
    } else if (operator === 'x^y') {
        answer = Math.pow(num1, num2);
    }
    
    displayValue = answer.toString();
    firstNumber = '';
    operator = '';
    showDisplay();
}

function doScientificFunction(func) {
    let num = parseFloat(displayValue);
    let answer;
    
    if (func === 'sin') {
        answer = Math.sin(num * Math.PI / 180);
    } else if (func === 'cos') {
        answer = Math.cos(num * Math.PI / 180);
    } else if (func === 'tan') {
        answer = Math.tan(num * Math.PI / 180);
    } else if (func === 'log') {
        answer = Math.log10(num);
    } else if (func === 'ln') {
        answer = Math.log(num);
    } else if (func === 'sqrt') {
        answer = Math.sqrt(num);
    } else if (func === 'x²') {
        answer = num * num;
    } else if (func === 'percent') {
        answer = num / 100;
    } else if (func === 'pi') {
        answer = Math.PI;
    }
    
    displayValue = answer.toString();
    operator = '';
    firstNumber = '';
    showDisplay();
}

const numberButtons = document.getElementsByClassName('number-btn');
for (let i = 0; i < numberButtons.length; i++) {
    numberButtons[i].addEventListener('click', function() {
        addNumber(numberButtons[i].innerText);
    });
}

const operationButtons = document.getElementsByClassName('operation-btn');
for (let i = 0; i < operationButtons.length; i++) {
    operationButtons[i].addEventListener('click', function() {
        let buttonText = operationButtons[i].innerText;
        
        if (buttonText === 'AC') {
            clearAll();
        } else if (buttonText === 'DEL') {
            deleteLast();
        } else if (buttonText === '=') {
            calculate();
        } else if (buttonText === 'sin' || buttonText === 'cos' || buttonText === 'tan') {
            doScientificFunction(buttonText);
        } else if (buttonText === 'log' || buttonText === 'ln') {
            doScientificFunction(buttonText);
        } else if (buttonText === '√') {
            doScientificFunction('sqrt');
        } else if (buttonText === 'x²') {
            doScientificFunction('x²');
        } else if (buttonText === '%') {
            doScientificFunction('percent');
        } else if (buttonText === 'π') {
            doScientificFunction('pi');
        } else {
            setOperator(buttonText);
        }
    });
}

showDisplay();