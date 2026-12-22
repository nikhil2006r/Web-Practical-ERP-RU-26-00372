const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const result = document.getElementById('result');

function addition(a, b)       { return a + b; }
function subtraction(a, b)    { return a - b; }
function multiplication(a, b) { return a * b; }
function division(a, b)       { return a / b; }

function show(text, isError) {
  result.textContent = text;
  result.className = isError ? 'error' : '';
  void result.offsetWidth;          // restart the animation
  result.classList.add('pop');
}

function calculate(operation) {
  if (num1.value === '' || num2.value === '') {
    show('Please enter both numbers', true);
    return;
  }
  const a = Number(num1.value);
  const b = Number(num2.value);
  if (operation === division && b === 0) {
    show('Cannot divide by zero', true);
    return;
  }
  const answer = operation(a, b);
  show('Result: ' + Number(answer.toPrecision(12)), false);   // hides 0.1 + 0.2 rounding noise
}

document.getElementById('add').addEventListener('click', () => calculate(addition));
document.getElementById('sub').addEventListener('click', () => calculate(subtraction));
document.getElementById('mul').addEventListener('click', () => calculate(multiplication));
document.getElementById('div').addEventListener('click', () => calculate(division));
