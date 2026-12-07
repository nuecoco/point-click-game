// The Last Teahouse — wiring. Owns the shared state, starts the game loop,
// and paints the scene again whenever the state changes.

/** A fresh game state: nothing found, nothing brewed, guest still waiting. */
function freshState() {
  return {
    hasKey: false,
    cabinetUnlocked: false,
    hasTea: false,
    brewing: false,
    brewKind: null,
    brewStartedAt: 0,
    teaBrewed: null,
    servedWrongTea: false,
    apologized: false,
    guestServed: false,
    lanternLit: false,
    won: false,
    inventory: [],
  };
}

/** The shared game object: state, the selected inventory object, the canvas. */
const Tea = {
  state: freshState(),
  selectedItem: null,
  canvas: null,
  ctx: null,
};

/** Paint the scene once, at the current time, from the current state. */
function repaint() {
  if (!Tea.ctx) return;
  const now = performance.now();
  Tea.ctx.clearRect(0, 0, 1280, 560);
  paintTeahouse(Tea.ctx, Tea.state, now);
}

/** Start the game: find the canvas, wire the hotspots, start the loop. */
function init() {
  Tea.canvas = document.getElementById('scene');
  Tea.ctx = Tea.canvas ? Tea.canvas.getContext('2d') : null;
  defineHotspots();
  renderInventory();
  const again = document.getElementById('play-again');
  if (again) again.addEventListener('click', resetGame);

  // Keyboard play: 1, 2, 3 use the shelf, the kettle and the guest table;
  // Escape puts down whatever the satchel holds.
  document.addEventListener('keydown', (event) => {
    if (event.key === '1') onHotspotClick('shelf');
    else if (event.key === '2') onHotspotClick('kettle');
    else if (event.key === '3') onHotspotClick('guestTable');
    else if (event.key === 'Escape' && Tea.selectedItem) selectItem(Tea.selectedItem);
  });

  // Gentle loop: repaint every frame so the moon, steam and the guest's
  // tail stay alive, and land a brew whose timer never fired (a hidden or
  // throttled page). Nothing here waits on the network.
  function loop() {
    const now = performance.now();
    if (Tea.state.brewing && now - Tea.state.brewStartedAt >= 1400) {
      finishBrewing(Tea.state);
    }
    repaint();
    window.requestAnimationFrame(loop);
  }
  repaint();
  window.requestAnimationFrame(loop);
}

document.addEventListener('DOMContentLoaded', init);
