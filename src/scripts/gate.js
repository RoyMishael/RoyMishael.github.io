// The gate figure on a case study: hover or focus a case to follow it, select it to keep it.
// Keyboard focus changes state instantly; nothing animates on keyboard actions.
for (const gate of document.querySelectorAll('[data-gate-interactive]')) {
  const figure = gate.closest('figure');
  const lanes = [...gate.querySelectorAll('.lane')];
  const notes = figure ? [...figure.querySelectorAll('[data-explain]')] : [];
  const buttons = [];
  let pinned = '';

  const show = (id, instant) => {
    gate.classList.toggle('is-instant', Boolean(instant));
    if (id) gate.setAttribute('data-active', id);
    else gate.removeAttribute('data-active');
    lanes.forEach((lane) => lane.classList.toggle('is-active', lane.getAttribute('data-case') === id));
    notes.forEach((note) => {
      note.hidden = note.getAttribute('data-explain') !== (id || 'all');
    });
  };

  lanes.forEach((lane) => {
    const id = lane.getAttribute('data-case');
    const label = lane.querySelector('.lane-name');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lane-name lane-button';
    button.textContent = label.textContent;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-describedby', 'explain-' + id);
    label.replaceWith(button);
    buttons.push(button);
    button.addEventListener('focus', () => show(id, true));
    button.addEventListener('blur', () => show(pinned, true));
    button.addEventListener('click', () => {
      pinned = pinned === id ? '' : id;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button && pinned === id)));
      show(pinned || id, true);
    });
  });

  gate.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') return;
    const lane = event.target.closest('.lane');
    show(lane ? lane.getAttribute('data-case') : pinned, false);
  });

  gate.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    show(pinned, false);
  });

  show('', true);
}
