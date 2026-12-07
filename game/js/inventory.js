// The Last Teahouse — inventory. The satchel strip under the scene holds
// two objects: the brass key and the moonpetal tea. Clicking an object
// selects it; clicking a hotspot then uses it there.

const INVENTORY_ITEMS = {
  brassKey: { name: 'Brass key', short: 'Brass key', draw: drawKeyIcon },
  moonpetalTea: { name: 'Moonpetal tea', short: 'Moonpetal', draw: drawTeaIcon },
};

/** Add an object to the satchel (once) and redraw the strip. */
function addToInventory(id) {
  if (!INVENTORY_ITEMS[id]) return;
  if (!Tea.state.inventory.includes(id)) {
    Tea.state.inventory.push(id);
  }
  renderInventory();
}

/** Remove an object from the satchel (when it is used up) and redraw. */
function removeFromInventory(id) {
  Tea.state.inventory = Tea.state.inventory.filter((held) => held !== id);
  if (Tea.selectedItem === id) Tea.selectedItem = null;
  renderInventory();
}

/** Select an object in the satchel, or deselect it by clicking it again. */
function selectItem(id) {
  Tea.selectedItem = Tea.selectedItem === id ? null : id;
  renderInventory();
}

/** Redraw the satchel strip: one slot per held object, icons drawn by code. */
function renderInventory() {
  const strip = document.getElementById('inventory-items');
  if (!strip) return;
  strip.textContent = '';
  for (const id of Tea.state.inventory) {
    const item = INVENTORY_ITEMS[id];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'inventory-slot' + (Tea.selectedItem === id ? ' selected' : '');
    slot.setAttribute('aria-label', item.name);
    slot.addEventListener('click', () => selectItem(id));
    const icon = document.createElement('canvas');
    icon.width = 66;
    icon.height = 56;
    const ctx = icon.getContext('2d');
    if (ctx) item.draw(ctx);
    const label = document.createElement('span');
    label.textContent = item.short;
    slot.appendChild(icon);
    slot.appendChild(label);
    strip.appendChild(slot);
  }
  if (Tea.state.inventory.length === 0) {
    const empty = document.createElement('span');
    empty.textContent = 'Empty — for now.';
    empty.style.cssText = 'color: #c9b48a; font-style: italic; font-size: 14px; align-self: center;';
    strip.appendChild(empty);
  }
  // The selection changed what each hotspot will answer, so refresh the
  // hints the hotspots show on hover.
  for (const id of HOTSPOT_IDS) setCursorForHotspot(id);
}

/** A brass key, drawn with the canvas 2D API. */
function drawKeyIcon(ctx) {
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(20, 28, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(31, 28);
  ctx.lineTo(56, 28);
  ctx.moveTo(50, 28);
  ctx.lineTo(50, 38);
  ctx.moveTo(56, 28);
  ctx.lineTo(56, 36);
  ctx.stroke();
}

/** A packet of moonpetal tea, drawn with the canvas 2D API. */
function drawTeaIcon(ctx) {
  ctx.fillStyle = '#bcd8ff';
  ctx.fillRect(18, 10, 30, 36);
  ctx.fillStyle = '#7aa8dd';
  ctx.beginPath();
  ctx.arc(33, 28, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.arc(33, 28, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7aa8dd';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(18, 10);
  ctx.lineTo(48, 10);
  ctx.stroke();
}
