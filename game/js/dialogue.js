// The Last Teahouse — dialogue. One dialogue box under the scene: a
// speaker, a line, and sometimes a choice. The guest remembers what you
// did: the flags servedWrongTea and apologized live in the shared state
// and change what the guest will accept.

/** Show a line in the dialogue box, naming who speaks it. A new line clears
 * any choice buttons from the last one, so a stale choice never lingers. */
function showDialogue(speaker, line) {
  clearChoices();
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('dialogue-line');
  if (speakerEl) speakerEl.textContent = speaker;
  if (lineEl) lineEl.textContent = line;
}

/** Show choice buttons under the current line. Each choice runs its action. */
function showChoices(choices) {
  const box = document.getElementById('choices');
  if (!box) return;
  box.textContent = '';
  for (const choice of choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      clearChoices();
      choice.action();
    });
    box.appendChild(button);
  }
}

/** Clear the choice buttons, leaving the dialogue line in place. */
function clearChoices() {
  const box = document.getElementById('choices');
  if (box) box.textContent = '';
}
