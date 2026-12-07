// The Last Teahouse — puzzle chain and win.
//   brass key -> locked cabinet -> moonpetal tea -> kettle brew -> serve
//   the guest -> lantern lit -> closing-time ending.
// Serving plain tea first is the wrong tea: the guest refuses a second cup
// until the player apologizes (see hotspots.js).

/**
 * Try to use an inventory object on a hotspot. Returns true when the use
 * did something, false when the combination makes no sense.
 */
function tryUse(item, hotspot) {
  const state = Tea.state;
  if (item === 'brassKey' && hotspot === 'shelf') {
    state.cabinetUnlocked = true;
    state.hasKey = true;
    showDialogue(
      'Mira',
      'The key turns with a soft click. Inside the cabinet: a packet of moonpetal tea, pale as moonlight. Take it.',
    );
    repaint();
    return true;
  }
  showDialogue('Mira', 'That does not belong there.');
  return false;
}

/** The win: the guest is served, the lantern is lit, closing time arrives. */
function checkWin() {
  const state = Tea.state;
  if (!state.guestServed) return false;
  state.won = true;
  state.lanternLit = true;
  repaint();
  const ending = document.getElementById('ending');
  if (ending) ending.hidden = false;
  return true;
}

/** Start over: clear the flags, empty the satchel, hide the ending. */
function resetGame() {
  Tea.state = freshState();
  Tea.selectedItem = null;
  const ending = document.getElementById('ending');
  if (ending) ending.hidden = true;
  clearChoices();
  renderInventory();
  showDialogue(
    'Mira',
    'Welcome to the Last Teahouse. One guest, one last cup — and I seem to have misplaced the moonpetal tea.',
  );
  repaint();
}
