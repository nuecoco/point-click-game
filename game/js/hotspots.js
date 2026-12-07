// The Last Teahouse — hotspots. Three clickable places in the room: the
// tea shelf (with its locked cabinet), the kettle, and the guest table.
// Each hotspot is a real button over the painted scene; hovering glows it
// and changes the cursor, clicking answers with a dialogue line.

const HOTSPOT_IDS = ['shelf', 'kettle', 'guestTable'];

function defineHotspots() {
  for (const id of HOTSPOT_IDS) {
    const button = document.getElementById('hs-' + id);
    if (!button) continue;
    button.addEventListener('click', () => onHotspotClick(id));
    button.addEventListener('mouseenter', () => setCursorForHotspot(id));
    button.addEventListener('focus', () => setCursorForHotspot(id));
  }
}

function onHotspotClick(id) {
  const state = Tea.state;
  clearChoices();
  if (id === 'shelf') return onShelfClick(state);
  if (id === 'kettle') return onKettleClick(state);
  if (id === 'guestTable') return onGuestTableClick(state);
}

function onShelfClick(state) {
  if (!state.hasKey) {
    state.hasKey = true;
    addToInventory('brassKey');
    showDialogue(
      'Mira',
      'A brass key, tucked behind the ginger jars! It must open the little tea cabinet — the one with the brass lock.',
    );
    repaint();
    return;
  }
  if (!state.cabinetUnlocked) {
    if (Tea.selectedItem === 'brassKey') {
      tryUse('brassKey', 'shelf');
    } else {
      showDialogue(
        'Mira',
        'The little tea cabinet is locked. Its brass lock is waiting for something brass — select the key in your satchel first.',
      );
    }
    repaint();
    return;
  }
  if (!state.hasTea) {
    state.hasTea = true;
    addToInventory('moonpetalTea');
    showDialogue(
      'Mira',
      'Moonpetal tea! Pale as moonlight, and the only tea our fox guest will drink. Now brew it at the kettle.',
    );
    repaint();
    return;
  }
  showDialogue('Mira', 'The shelves are tidy now: jars, cups, and one empty cabinet.');
  repaint();
}

function onKettleClick(state) {
  if (state.brewing) {
    showDialogue('Mira', 'Shh — the kettle is singing. Give it a breath.');
    return;
  }
  if (state.teaBrewed) {
    showDialogue('Mira', 'The tea is brewed and waiting. Carry it to the guest table.');
    return;
  }
  if (state.hasTea && Tea.selectedItem === 'moonpetalTea') {
    state.brewing = true;
    state.brewKind = 'moonpetal';
    state.brewStartedAt = performance.now();
    state.hasTea = false;
    removeFromInventory('moonpetalTea');
    showDialogue('Mira', 'Moonpetal leaves in, kettle on... listen. That is the sound of a proper cup.');
    repaint();
    startBrewTimer(state);
    return;
  }
  if (state.hasTea) {
    showDialogue(
      'Mira',
      'You are holding moonpetal tea — select it in your satchel first, then click the kettle to brew it properly.',
    );
    return;
  }
  state.brewing = true;
  state.brewKind = 'plain';
  state.brewStartedAt = performance.now();
  showDialogue('Mira', 'No moonpetal yet, so a plain cup it is. The kettle does its best...');
  repaint();
  startBrewTimer(state);
}

/**
 * The kettle sings for a breath, then the tea is ready. Two paths finish
 * the brew: a timer (fires in a visible browser) and the game loop (which
 * checks the elapsed time each frame, so a paused frame still lands the
 * brew). finishBrewing guards on state.brewing, so only the first wins.
 */
function startBrewTimer(state) {
  window.setTimeout(() => finishBrewing(state), 1400);
}

function finishBrewing(state) {
  if (!state.brewing) return;
  state.brewing = false;
  state.teaBrewed = state.brewKind;
  if (state.brewKind === 'moonpetal') {
    showDialogue('Mira', 'Brewed! Pale gold, smelling of night flowers. Serve it while it is warm.');
  } else {
    showDialogue('Mira', 'A plain cup, brewed. It is honest tea — but our guest asked for moonpetal.');
  }
  repaint();
}

function onGuestTableClick(state) {
  if (state.guestServed) {
    showDialogue('Fox guest', 'The last cup is done, keeper. Willow Lane can sleep now — and so can I.');
    return;
  }
  if (state.servedWrongTea && !state.apologized) {
    showDialogue(
      'Fox guest',
      'You served me plain tea after I asked for moonpetal, and walked away. I will not drink a second cup until you say so.',
    );
    showChoices([
      { label: 'Apologize', action: apologizeToGuest },
      { label: 'Step away', action: () => showDialogue('Mira', 'The guest waits. Pride will not brew the tea.') },
    ]);
    return;
  }
  if (state.teaBrewed === 'moonpetal') {
    serveTea(state, 'moonpetal');
    return;
  }
  if (state.teaBrewed === 'plain') {
    serveTea(state, 'plain');
    return;
  }
  showDialogue(
    'Fox guest',
    'One cup of moonpetal tea, keeper, before closing time. The cabinet holds it — if you still have its key.',
  );
  repaint();
}

/** Serve the brewed cup. Plain tea is the wrong tea: the guest remembers. */
function serveTea(state, kind) {
  if (kind === 'plain') {
    state.servedWrongTea = true;
    // A second plain cup is a second offense: the apology is spent, and the
    // guest refuses again until the player apologizes anew.
    state.apologized = false;
    state.teaBrewed = null;
    showDialogue(
      'Fox guest',
      'Plain tea? I crossed three valleys for moonpetal. Take it away — and do not bring another cup until you apologize.',
    );
    showChoices([
      { label: 'Apologize', action: apologizeToGuest },
      { label: 'Step away', action: () => showDialogue('Mira', 'The guest waits. Pride will not brew the tea.') },
    ]);
    repaint();
    return;
  }
  state.guestServed = true;
  state.teaBrewed = null;
  showDialogue(
    'Fox guest',
    'Moonpetal, at last — pale gold, night flowers, exactly as it should be. Light the lantern, keeper. Closing time.',
  );
  repaint();
  checkWin();
}

/** The apology the guest waits for: it clears the refusal, and the guest remembers the kindness. */
function apologizeToGuest() {
  const state = Tea.state;
  state.apologized = true;
  clearChoices();
  showDialogue(
    'Fox guest',
    '...Apology accepted. A keeper who owns a mistake pours a better cup. Bring me the moonpetal, and we are friends again.',
  );
  repaint();
}

/**
 * The cursor says what the hotspot will answer: a copy cursor where the
 * selected inventory object will be used, a pointer everywhere else.
 */
function setCursorForHotspot(id) {
  const button = document.getElementById('hs-' + id);
  if (!button) return;
  const keyFits = Tea.selectedItem === 'brassKey' && id === 'shelf' && Tea.state.hasKey && !Tea.state.cabinetUnlocked;
  const teaFits = Tea.selectedItem === 'moonpetalTea' && id === 'kettle' && Tea.state.hasTea;
  button.style.cursor = keyFits || teaFits ? 'copy' : 'pointer';
  if (Tea.selectedItem === 'brassKey' && id === 'shelf' && Tea.state.hasKey && !Tea.state.cabinetUnlocked) {
    button.title = 'Use the brass key on the cabinet';
  } else if (Tea.selectedItem === 'moonpetalTea' && id === 'kettle' && Tea.state.hasTea) {
    button.title = 'Brew the moonpetal tea';
  } else if (id === 'shelf') {
    button.title = 'Look at the tea shelf';
  } else if (id === 'kettle') {
    button.title = 'Use the kettle';
  } else {
    button.title = 'Talk to the guest';
  }
}
