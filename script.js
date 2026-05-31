const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const buttonsContainer = document.querySelector('.calculator-buttons');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

// تحديث الشاشة الفوري
function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    if (operation != null) {
        previousOperandElement.textContent = `${previousOperand} ${operation}`;
    } else {
        previousOperandElement.textContent = previousOperand;
    }
}

// إضافة الأرقام للشاشة
function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
}

// اختيار العملية الحسابية (+, −, ×, ÷)
function chooseOperation(selectedOperation) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = '';
}

// معالجة الحساب الفعلي
function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '−':
        case '-':
            computation = prev - current;
            break;
        case '×':
        case '*':
            computation = prev * current;
            break;
        case '÷':
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero!");
                clearAll();
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }
    currentOperand = computation.toString();
    operation = undefined;
    previousOperand = '';
}

// مسح الشاشة بالكامل AC
function clearAll() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
}

// حذف آخر رقم (Backspace)
function deleteNumber() {
    if (currentOperand === '0') return;
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '') currentOperand = '0';
}

// النسبة المئوية
function convertPercent() {
    currentOperand = (parseFloat(currentOperand) / 100).toString();
}

// الـ Event Listener الخاص بالضغط على أزرار الواجهة
buttonsContainer.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    if (target.classList.contains('num-btn')) {
        if (target.dataset.action === 'decimal') {
            appendNumber('.');
        } else {
            appendNumber(target.textContent.trim());
        }
    } else if (target.classList.contains('op-btn')) {
        chooseOperation(target.dataset.operator);
    } else if (target.classList.contains('equal-btn')) {
        compute();
    } else {
        const action = target.dataset.action;
        if (action === 'clear') clearAll();
        if (action === 'delete') deleteNumber();
        if (action === 'percent') convertPercent();
    }
    updateDisplay();
});

// ميزة الـ Bonus: دعم لوحة المفاتيح بالكامل (Keyboard Support)
window.addEventListener('keydown', (e) => {
    let key = e.key;
    
    // ربط مفاتيح الكيبورد بالعمليات المناسبة
    if (key >= 0 && key <= 9) appendNumber(key);
    if (key === '.') appendNumber('.');
    if (key === '+') chooseOperation('+');
    if (key === '-') chooseOperation('−');
    if (key === '*') chooseOperation('×');
    if (key === '/') {
        e.preventDefault();
        chooseOperation('÷');
    }
    if (key === 'Enter' || key === '=') {
        e.preventDefault();
        compute();
    }
    if (key === 'Backspace') deleteNumber();
    if (key === 'Escape') clearAll();
    if (key === '%') convertPercent();

    updateDisplay();
});