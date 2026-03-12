/* ─── State ─────────────────────────────────────────────────── */
const state = {
  current:     '0',
  previous:    '',
  operator:    null,
  justEvaled:  false,
  hasDecimal:  false,
};

/* ─── DOM ───────────────────────────────────────────────────── */
const $result     = document.getElementById('result');
const $expression = document.getElementById('expression');

/* ─── Helpers ───────────────────────────────────────────────── */
function formatNumber(str) {
  const parts = str.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function updateDisplay(pop = false) {
  const formatted = formatNumber(state.current);
  $result.textContent = formatted;
  if (pop) {
    $result.classList.remove('pop');
    void $result.offsetWidth;           // reflow
    $result.classList.add('pop');
  }
  // expression
  if (state.previous && state.operator) {
    $expression.textContent = `${formatNumber(state.previous)} ${state.operator}`;
  } else {
    $expression.textContent = '';
  }
  // highlight active operator
  document.querySelectorAll('.btn-op').forEach(btn => {
    btn.classList.toggle(
      'active-op',
      btn.dataset.value === state.operator && !state.justEvaled && state.previous !== ''
    );
  });
}

function reset() {
  state.current    = '0';
  state.previous   = '';
  state.operator   = null;
  state.justEvaled = false;
  state.hasDecimal = false;
}

/* ─── Core Logic ────────────────────────────────────────────── */
function appendDigit(digit) {
  if (digit === '.' && state.hasDecimal) return;
  if (digit === '.') state.hasDecimal = true;

  if (state.justEvaled) {
    state.current    = digit === '.' ? '0.' : digit;
    state.previous   = '';
    state.operator   = null;
    state.justEvaled = false;
    return;
  }

  if (state.current === '0' && digit !== '.') {
    state.current = digit;
  } else {
    if (state.current.replace('-','').replace('.','').length >= 15) return;
    state.current += digit;
  }
}

function setOperator(op) {
  if (state.operator && !state.justEvaled && state.previous !== '') {
    calculate();
  }
  state.previous   = state.current;
  state.operator   = op;
  state.current    = '0';
  state.hasDecimal = false;
  state.justEvaled = false;
}

function calculate() {
  if (!state.operator || state.previous === '') return;
  const a = parseFloat(state.previous.replace(/,/g, ''));
  const b = parseFloat(state.current.replace(/,/g, ''));
  let res;

  switch (state.operator) {
    case '+': res = a + b; break;
    case '−': res = a - b; break;
    case '×': res = a * b; break;
    case '÷': res = b === 0 ? 'Error' : a / b; break;
    default:  return;
  }

  $expression.textContent =
    `${formatNumber(state.previous)} ${state.operator} ${formatNumber(state.current)} =`;

  state.current    = res === 'Error' ? 'Error' : String(parseFloat(res.toPrecision(12)));
  state.hasDecimal = state.current.includes('.');
  state.previous   = '';
  state.operator   = null;
  state.justEvaled = true;
}

/* ─── Button Handlers ───────────────────────────────────────── */
function handleAction(action) {
  switch (action) {
    case 'clear':
      reset();
      break;
    case 'sign':
      if (state.current !== '0' && state.current !== 'Error') {
        state.current = state.current.startsWith('-')
          ? state.current.slice(1)
          : '-' + state.current;
      }
      break;
    case 'percent':
      if (state.current !== 'Error') {
        state.current    = String(parseFloat(state.current) / 100);
        state.hasDecimal = state.current.includes('.');
      }
      break;
    case 'equals':
      calculate();
      break;
  }
}

/* ─── Event Delegation ──────────────────────────────────────── */
document.querySelector('.keypad').addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const { action, value } = btn.dataset;

  if (action) {
    handleAction(action);
  } else if (value) {
    if (['+', '−', '×', '÷'].includes(value)) {
      setOperator(value);
    } else {
      appendDigit(value);
    }
  }

  updateDisplay(action === 'equals');
});

/* ─── Keyboard Support ──────────────────────────────────────── */
document.addEventListener('keydown', e => {
  const key = e.key;

  if (/[0-9]/.test(key))        { appendDigit(key); }
  else if (key === '.')          { appendDigit('.'); }
  else if (key === '+')          { setOperator('+'); }
  else if (key === '-')          { setOperator('−'); }
  else if (key === '*')          { setOperator('×'); }
  else if (key === '/')          { e.preventDefault(); setOperator('÷'); }
  else if (key === 'Enter' || key === '=') { calculate(); }
  else if (key === 'Backspace')  {
    if (state.current.length > 1 && !state.justEvaled) {
      const last = state.current.slice(-1);
      if (last === '.') state.hasDecimal = false;
      state.current = state.current.slice(0, -1) || '0';
    } else {
      state.current = '0';
    }
  }
  else if (key === 'Escape')     { reset(); }
  else if (key === '%')          { handleAction('percent'); }
  else return;

  updateDisplay();
});

/* ─── Init ──────────────────────────────────────────────────── */
updateDisplay();
