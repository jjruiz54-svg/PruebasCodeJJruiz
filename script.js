const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay() {
  display.value = expression || '0';
}

function calculate(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\+|-|\*|\/|%)/g);
  if (!tokens) return NaN;

  // First pass: resolve * / %
  const stage1 = [];
  let i = 0;
  stage1.push(parseFloat(tokens[i]));
  i++;
  while (i < tokens.length) {
    const op = tokens[i];
    const next = parseFloat(tokens[i + 1]);
    if (op === '*' || op === '/' || op === '%') {
      const prev = stage1.pop();
      if (op === '*') stage1.push(prev * next);
      else if (op === '/') stage1.push(prev / next);
      else stage1.push(prev % next);
    } else {
      stage1.push(op, next);
    }
    i += 2;
  }

  // Second pass: resolve + -
  let result = stage1[0];
  for (let j = 1; j < stage1.length; j += 2) {
    const op = stage1[j];
    const value = stage1[j + 1];
    if (op === '+') result += value;
    else if (op === '-') result -= value;
  }

  return result;
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const { action, value } = button.dataset;

    if (action === 'clear') {
      expression = '';
    } else if (action === 'delete') {
      expression = expression.slice(0, -1);
    } else if (action === 'equals') {
      try {
        const result = calculate(expression);
        expression = Number.isFinite(result) ? String(result) : 'Error';
      } catch (e) {
        expression = 'Error';
      }
    } else if (value) {
      expression += value;
    }

    updateDisplay();
  });
});

document.addEventListener('keydown', (event) => {
  const { key } = event;
  if (/[0-9.+\-*/%]/.test(key)) {
    expression += key;
    updateDisplay();
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    try {
      const result = calculate(expression);
      expression = Number.isFinite(result) ? String(result) : 'Error';
    } catch (e) {
      expression = 'Error';
    }
    updateDisplay();
  } else if (key === 'Backspace') {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (key === 'Escape') {
    expression = '';
    updateDisplay();
  }
});

updateDisplay();
