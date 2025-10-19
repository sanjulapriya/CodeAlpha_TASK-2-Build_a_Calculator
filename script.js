const output = document.getElementById('output');
const preview = document.getElementById('preview');
const buttons = document.querySelector('.buttons');

let expression = '';

function updateDisplay() {
  output.textContent = expression || '0';
  try {
    const result = eval(expression.replace(/%/g, '/100'));
    preview.textContent = isFinite(result) && expression ? '= ' + result : '';
  } catch {
    preview.textContent = '';
  }
}

buttons.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') {
    expression = '';
  } else if (action === 'delete') {
    expression = expression.slice(0, -1);
  } else if (action === 'equals') {
    try {
      expression = eval(expression.replace(/%/g, '/100')).toString();
    } catch {
      expression = '';
    }
  } else if (value) {
    expression += value;
  }

  updateDisplay();
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  const key = e.key;

  if ((/\d/).test(key) || ['+', '-', '*', '/', '.', '%'].includes(key)) {
    expression += key;
  } else if (key === 'Enter') {
    try {
      expression = eval(expression.replace(/%/g, '/100')).toString();
    } catch {
      expression = '';
    }
  } else if (key === 'Backspace') {
    expression = expression.slice(0, -1);
  } else if (key.toLowerCase() === 'c') {
    expression = '';
  }

  updateDisplay();
});

updateDisplay();
