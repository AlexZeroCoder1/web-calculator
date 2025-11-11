(function () {
    const exprEl = document.getElementById('expression');
    const resEl = document.getElementById('result');
    let expr = '';


    const buttons = document.querySelectorAll('button');
    buttons.forEach(b => b.addEventListener('click', onClick));


    function onClick(e) {
        const v = e.currentTarget.dataset.value;
        const a = e.currentTarget.dataset.action;
        if (a === 'clear') { clearAll(); return }
        if (a === 'back') { backspace(); return }
        if (a === 'calculate') { calculate(); return }
        if (v !== undefined) { push(v) }
    }


    function push(ch) {
        const last = expr.slice(-1);
        const operators = ['+', '-', '*', '/'];
        if (operators.includes(ch) && expr === '') { if (ch === '-') expr = '-'; update(); return }
        if (operators.includes(ch) && operators.includes(last)) {
            expr = expr.slice(0, -1) + ch; update(); return
        }
        expr += ch; update();
    }


    function backspace() { expr = expr.slice(0, -1); update(); }
    function clearAll() { expr = ''; resEl.textContent = '0'; update(); }


    function update() {
        exprEl.textContent = expr || '0';
        // live-evaluate safe-ish
        const safe = expr.replaceAll('×', '*').replaceAll('÷', '/');
        if (safe === '' || /[^0-9+\-*/().]/.test(safe)) { resEl.textContent = '0'; return }
        try {
            // use Function to evaluate expression; still validate chars
            const val = Function('return (' + safe + ')')();
            if (Number.isFinite(val)) resEl.textContent = String(val);
            else resEl.textContent = 'Ошибка';
        } catch (e) { resEl.textContent = '—' }
    }


    function calculate() {
        const safe = expr.replaceAll('×', '*').replaceAll('÷', '/');
        if (safe === '') return;
        if (/[^0-9+\-*/().]/.test(safe)) { resEl.textContent = 'Ошибка'; return }
        try {
            const val = Function('return (' + safe + ')')();
            if (!Number.isFinite(val)) { resEl.textContent = 'Ошибка'; return }
            expr = String(val);
            update();
        } catch (e) { resEl.textContent = 'Ошибка' }
    }


    window.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { ev.preventDefault(); calculate(); return }
        if (ev.key === 'Backspace') { backspace(); return }
        if (ev.key === 'Escape') { clearAll(); return }
        const keymap = { '/': '/', '*': '*', '-': '-', '+': '+', '(': '(', ')': ')', '.': '.' };
        if (keymap[ev.key]) { push(keymap[ev.key]); return }
        if (/^[0-9]$/.test(ev.key)) { push(ev.key); return }
    });

    clearAll();
})();