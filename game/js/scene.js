// The Last Teahouse — scene painting. Every pixel is drawn with the canvas
// 2D API: no images, no network. The room is 1280x560, dusk light, one
// moonlit window as the focal point, the tea counter across the middle.

function paintTeahouse(ctx, state, time) {
  state = state || (typeof Tea !== 'undefined' ? Tea.state : {});
  time = time || 0;
  paintWallAndFloor(ctx);
  paintWindow(ctx, time);
  paintShelves(ctx, state, time);
  paintCounter(ctx);
  paintStoveAndKettle(ctx, state, time);
  paintGuestTable(ctx, state);
  paintKeeper(ctx, state, time);
  paintGuest(ctx, state, time);
  paintLantern(ctx, state, time);
}

/** The paper lantern hanging over the counter's left end: dim at dusk, warm once lit. */
function paintLantern(ctx, state, time) {
  const x = 360;
  const flicker = state.lanternLit ? 0.92 + 0.08 * Math.sin(time / 240) : 0.35;
  // Cord.
  ctx.strokeStyle = '#1d130c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, 62);
  ctx.stroke();
  // Warm glow when lit.
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(x, 92, 8, x, 92, 150);
    glow.addColorStop(0, 'rgba(255, 200, 110, 0.5)');
    glow.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, 92, 150, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lantern body: a round paper lantern with ribs.
  ctx.save();
  ctx.globalAlpha = flicker;
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(x, 92, 34, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 2;
  for (const dy of [-18, -6, 6, 18]) {
    ctx.beginPath();
    ctx.ellipse(x, 92 + dy, 34 - Math.abs(dy) * 0.6, 4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a1e';
  ctx.fillRect(x - 8, 58, 16, 8);
  ctx.fillRect(x - 8, 118, 16, 8);
}

function paintWallAndFloor(ctx) {
  // Warm wooden wall, darker toward the edges.
  const wall = ctx.createLinearGradient(0, 0, 0, 470);
  wall.addColorStop(0, '#4a3223');
  wall.addColorStop(1, '#2c1e13');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 470);

  // Wall planks.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  for (let y = 58; y < 470; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }

  // Floor planks.
  const floor = ctx.createLinearGradient(0, 470, 0, 560);
  floor.addColorStop(0, '#5d4128');
  floor.addColorStop(1, '#3a2817');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 470, 1280, 90);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  for (let x = 0; x <= 1280; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x - 24, 560);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 514);
  ctx.lineTo(1280, 514);
  ctx.stroke();
}

function paintWindow(ctx, time) {
  // Moonlit window: the room's focal point.
  ctx.save();
  ctx.fillStyle = '#1c2438';
  ctx.fillRect(428, 34, 344, 268);
  const sky = ctx.createLinearGradient(428, 34, 428, 302);
  sky.addColorStop(0, '#232c4a');
  sky.addColorStop(0.6, '#3a466e');
  sky.addColorStop(1, '#7a6a8a');
  ctx.fillStyle = sky;
  ctx.fillRect(436, 42, 328, 252);

  // Stars.
  ctx.fillStyle = 'rgba(255, 255, 220, 0.9)';
  const stars = [[470, 70], [520, 110], [600, 60], [660, 130], [730, 80], [490, 170], [700, 190], [560, 200]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon, softly pulsing.
  const pulse = 1 + 0.03 * Math.sin(time / 700);
  ctx.fillStyle = '#f6ead0';
  ctx.beginPath();
  ctx.arc(700, 96, 34 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(220, 205, 170, 0.5)';
  ctx.beginPath();
  ctx.arc(690, 88, 7, 0, Math.PI * 2);
  ctx.arc(712, 106, 5, 0, Math.PI * 2);
  ctx.fill();

  // Distant hills and a willow branch over the moon.
  ctx.fillStyle = '#2c3550';
  ctx.beginPath();
  ctx.moveTo(436, 294);
  ctx.quadraticCurveTo(560, 220, 764, 294);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3f5a34';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(764, 42);
  ctx.quadraticCurveTo(700, 90, 660, 150);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#54744a';
  for (let i = 0; i < 5; i++) {
    const bx = 748 - i * 18;
    const by = 58 + i * 20;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx - 8, by + 26, bx - 2, by + 52);
    ctx.stroke();
  }

  // Window frame and crossbars.
  ctx.strokeStyle = '#1d130c';
  ctx.lineWidth = 10;
  ctx.strokeRect(428, 34, 344, 268);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(600, 34);
  ctx.lineTo(600, 302);
  ctx.moveTo(428, 168);
  ctx.lineTo(772, 168);
  ctx.stroke();
  ctx.restore();
}

function paintShelves(ctx, state, time) {
  // Left wall: three shelves of jars, and the little locked tea cabinet.
  ctx.fillStyle = '#6b4a2e';
  for (const y of [132, 212, 292]) {
    ctx.fillRect(56, y, 272, 12);
  }
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(56, 144, 10, 190);
  ctx.fillRect(318, 144, 10, 190);

  // Jars and cups on the shelves.
  const jars = [
    [76, 96, '#a8643c'], [118, 92, '#7a8a4a'], [160, 98, '#b08a3e'],
    [76, 176, '#8a5a7a'], [120, 172, '#4a7a8a'], [238, 172, '#a8643c'],
    [76, 256, '#b08a3e'], [118, 252, '#7a8a4a'], [270, 252, '#8a5a7a'],
  ];
  for (const [x, y, color] of jars) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 28, y);
    ctx.lineTo(x + 24, y + 34);
    ctx.lineTo(x + 4, y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(x + 6, y + 6, 5, 22);
  }

  // The tea cabinet: a small cupboard with a brass lock. It opens once the
  // brass key turns in it, and the moonpetal tea sits inside until taken.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(196, 148, 112, 64);
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 3;
  ctx.strokeRect(196, 148, 112, 64);
  if (state.cabinetUnlocked) {
    ctx.fillStyle = '#2c1e13';
    ctx.fillRect(204, 156, 96, 48);
    if (!state.hasTea) {
      // Moonpetal tea: a pale blue packet that glows faintly.
      ctx.fillStyle = '#bcd8ff';
      ctx.fillRect(236, 168, 32, 28);
      ctx.fillStyle = '#7aa8dd';
      ctx.beginPath();
      ctx.arc(252, 182, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(188, 216, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(252, 182, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#5d3d22';
    ctx.fillRect(244, 168, 16, 26);
    ctx.fillStyle = '#d8b45a';
    ctx.beginPath();
    ctx.arc(252, 176, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(249, 176, 6, 12);
  }

  // The brass key glints on the middle shelf until it is found.
  if (!state.hasKey) {
    const glint = 0.6 + 0.4 * Math.sin(time / 300);
    ctx.save();
    ctx.globalAlpha = glint;
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(168, 196, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(175, 196);
    ctx.lineTo(196, 196);
    ctx.moveTo(190, 196);
    ctx.lineTo(190, 204);
    ctx.moveTo(196, 196);
    ctx.lineTo(196, 203);
    ctx.stroke();
    ctx.restore();
  }
}

function paintCounter(ctx) {
  // The long tea counter across the room.
  ctx.fillStyle = '#8a6136';
  ctx.fillRect(0, 380, 1280, 18);
  ctx.fillStyle = '#6b4a2e';
  ctx.fillRect(0, 398, 1280, 72);
  ctx.fillStyle = '#4a3220';
  for (let x = 90; x < 1280; x += 180) {
    ctx.fillRect(x, 398, 8, 72);
  }
  // Teapot and cups resting on the counter.
  ctx.fillStyle = '#3c5a6e';
  ctx.beginPath();
  ctx.ellipse(380, 372, 26, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.ellipse(420, 376, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(452, 376, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintStoveAndKettle(ctx, state, time) {
  // Brick stove at the right of the counter, kettle on top.
  ctx.fillStyle = '#7a3c2c';
  ctx.fillRect(900, 330, 190, 140);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.lineWidth = 2;
  for (let y = 360; y < 470; y += 30) {
    ctx.beginPath();
    ctx.moveTo(900, y);
    ctx.lineTo(1090, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#2c1a10';
  ctx.beginPath();
  ctx.ellipse(995, 420, 42, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8862e';
  ctx.beginPath();
  ctx.ellipse(995, 422, 30, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brass kettle, steaming when the tea is brewing or brewed.
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.moveTo(950, 330);
  ctx.quadraticCurveTo(950, 288, 995, 284);
  ctx.quadraticCurveTo(1040, 288, 1040, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d2e';
  ctx.beginPath();
  ctx.arc(995, 284, 10, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#8a6d2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(950, 306);
  ctx.quadraticCurveTo(928, 296, 934, 272);
  ctx.stroke();

  if (state.brewing || state.teaBrewed) {
    ctx.strokeStyle = 'rgba(240, 240, 240, 0.7)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const wobble = 8 * Math.sin(time / 400 + i * 2);
      ctx.beginPath();
      ctx.moveTo(975 + i * 18 + wobble * 0.4, 272);
      ctx.quadraticCurveTo(968 + i * 18 + wobble, 236, 978 + i * 18 + wobble * 0.5, 206);
      ctx.stroke();
    }
  }
}

function paintGuestTable(ctx, state) {
  // The guest's low table, bottom right, with a teacup waiting.
  ctx.fillStyle = '#7a5230';
  ctx.beginPath();
  ctx.ellipse(1040, 500, 210, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5d3d22';
  ctx.fillRect(1024, 516, 32, 44);
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.ellipse(930, 492, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  if (state.teaBrewed && !state.guestServed) {
    // The brewed cup waits on the table, steam curling up.
    ctx.fillStyle = '#d8c8a8';
    ctx.beginPath();
    ctx.ellipse(1000, 490, 15, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintKeeper(ctx, state, time) {
  // Mira, the keeper: warm silhouette behind the counter, hair in a bun,
  // teal apron, a cloth over one arm. She reads by silhouette: round bun,
  // straight shoulders, apron triangle.
  const bob = Math.sin(time / 900) * 2;
  const x = 560;
  const y = 300 + bob;

  // Dress and apron.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x - 52, 470);
  ctx.quadraticCurveTo(x - 46, 360, x - 26, 336);
  ctx.lineTo(x + 26, 336);
  ctx.quadraticCurveTo(x + 46, 360, x + 52, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3c6e6a';
  ctx.beginPath();
  ctx.moveTo(x - 24, 336);
  ctx.lineTo(x + 24, 336);
  ctx.lineTo(x + 34, 470);
  ctx.lineTo(x - 34, 470);
  ctx.closePath();
  ctx.fill();

  // Arms: one resting on the counter, one holding a cloth.
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 26, 350);
  ctx.quadraticCurveTo(x - 52, 372, x - 44, 396);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 26, 350);
  ctx.quadraticCurveTo(x + 50, 368, x + 40, 392);
  ctx.stroke();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.ellipse(x + 42, 398, 16, 8, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Head, hair bun, face.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2c1a';
  ctx.beginPath();
  ctx.arc(x, y - 8, 30, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 36, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1a10';
  ctx.beginPath();
  ctx.arc(x - 11, y - 2, 3, 0, Math.PI * 2);
  ctx.arc(x + 11, y - 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y + 8, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function paintGuest(ctx, state, time) {
  // The fox-spirit guest: orange silhouette with tall ears and a curling
  // tail, seated at the low table. Mood shows in ears and eyes: perked and
  // bright when pleased, drooped when refused, closed and calm when served.
  const x = 1130;
  const baseY = 500;
  const wag = state.guestServed ? Math.sin(time / 250) * 6 : 0;

  // Tail, curling on the floor to the guest's right, pale tip at its end.
  ctx.strokeStyle = '#c85a1e';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 30, baseY - 30);
  ctx.quadraticCurveTo(x + 90 + wag, baseY - 10, x + 70 + wag, baseY - 70);
  ctx.stroke();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.arc(x + 70 + wag, baseY - 70, 13, 0, Math.PI * 2);
  ctx.fill();

  // Body: seated, wrapped in a deep-blue travelling cloak.
  ctx.fillStyle = '#2c3a6e';
  ctx.beginPath();
  ctx.moveTo(x - 58, baseY);
  ctx.quadraticCurveTo(x - 62, baseY - 110, x - 20, baseY - 130);
  ctx.lineTo(x + 30, baseY - 130);
  ctx.quadraticCurveTo(x + 58, baseY - 110, x + 58, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.ellipse(x, baseY - 96, 22, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head and ears.
  const earDroop = state.servedWrongTea && !state.apologized ? 14 : 0;
  ctx.fillStyle = '#d86a24';
  ctx.beginPath();
  ctx.arc(x, baseY - 168, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY - 192);
  ctx.lineTo(x - 26, baseY - 228 + earDroop);
  ctx.lineTo(x - 8, baseY - 198);
  ctx.closePath();
  ctx.moveTo(x + 34, baseY - 192);
  ctx.lineTo(x + 26, baseY - 228 + earDroop);
  ctx.lineTo(x + 8, baseY - 198);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 196);
  ctx.lineTo(x - 25, baseY - 218 + earDroop);
  ctx.lineTo(x - 13, baseY - 198);
  ctx.closePath();
  ctx.moveTo(x + 30, baseY - 196);
  ctx.lineTo(x + 25, baseY - 218 + earDroop);
  ctx.lineTo(x + 13, baseY - 198);
  ctx.closePath();
  ctx.fill();

  // Muzzle, nose, eyes.
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.ellipse(x, baseY - 150, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1a10';
  ctx.beginPath();
  ctx.arc(x, baseY - 156, 5, 0, Math.PI * 2);
  ctx.fill();
  if (state.guestServed) {
    // Content: closed, curved eyes.
    ctx.strokeStyle = '#2c1a10';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x - 18, baseY - 172, 7, Math.PI, 0);
    ctx.arc(x + 18, baseY - 172, 7, Math.PI, 0);
    ctx.stroke();
  } else if (state.servedWrongTea && !state.apologized) {
    // Refusing: narrowed eyes, flat mouth.
    ctx.fillStyle = '#2c1a10';
    ctx.fillRect(x - 24, baseY - 174, 12, 3);
    ctx.fillRect(x + 12, baseY - 174, 12, 3);
    ctx.strokeStyle = '#2c1a10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 10, baseY - 138);
    ctx.lineTo(x + 10, baseY - 138);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2c1a10';
    ctx.beginPath();
    ctx.arc(x - 18, baseY - 172, 4, 0, Math.PI * 2);
    ctx.arc(x + 18, baseY - 172, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a4a3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, baseY - 142, 7, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // A small "!" floats above the guest while it still waits for its tea:
  // before any wrong tea, and again after an apology clears the refusal.
  if (!state.guestServed && (!state.servedWrongTea || state.apologized)) {
    const floatY = baseY - 250 + Math.sin(time / 500) * 4;
    ctx.fillStyle = '#ffd682';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('!', x + 48, floatY);
  }
}
