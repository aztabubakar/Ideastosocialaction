// The iDEAS blocks: the logo and every icon, all cut from the same few shapes.
const p = (d, c = '', i = 0) => `<path class="${c}" style="--i:${i}" d="${d}"/>`;
const dot = (x, y, r, c = '', i = 0) => `<circle class="dot ${c}" style="--i:${i}" cx="${x}" cy="${y}" r="${r}"/>`;

export const pieces = [
  p('M352 0h-27a31 31 0 0 0 0 62h1a7 7 0 0 1 0 14h-30v24h30a31 31 0 0 0 0 -62h-1a7 7 0 0 1 0 -14h27Z', 'l-s', 4),
  dot(12, 12, 12, 'l-dot', 0), p('M1 32H23V100H1Z', 'l-i', 0),
  p('M39 0h22a50 50 0 0 1 0 100h-22Z', 'l-d', 1),
  p('M126 0h56v24h-56Z', 'l-e1', 2), p('M126 38h56v24h-56Z', 'l-e2', 2), p('M126 76h56v24h-56Z', 'l-e3', 2),
  p('M239 0L287 100H191Z', 'l-a', 3),
].join('');

export const logo = (cls, label) => `<svg class="logo ${cls}" viewBox="0 0 357.5 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${pieces}</svg>`;

// The logo's own eight pieces, which style.css moves into a landscape.
export const scene = `<svg class="scene" id="scene" viewBox="0 0 1000 460" role="img" aria-label="The letters of the iDEAS logo rearranged as a landscape: a hill, a tree, a wave, the sun and a field"><g transform="translate(107 120) scale(2.2)">${pieces}</g></svg>`;

const icons = {
  briquettes: p('M12 40H84A36 36 0 0 1 12 40Z', '', 1) + p('M18 82h16v10h-16ZM40 82h16v10h-16ZM62 82h16v10h-16Z', '', 0) + dot(48, 22, 10, 'rise', 2),
  trees: p('M40 68h16v24h-16Z', '', 0) + p('M48 6L84 70H12Z', 'sway', 1) + dot(80, 17, 10, 'rise', 2),
  lamps: p('M43 4h10v20h-10Z', '', 0) + p('M10 64A38 38 0 0 1 86 64Z', '', 1) + dot(48, 80, 11, 'glow', 2),
  shoreline: `<path class="wave" style="--i:0" fill="none" stroke="currentColor" stroke-width="10" d="M8 56a10 10 0 0 0 20 0a10 10 0 0 1 20 0a10 10 0 0 0 20 0a10 10 0 0 1 20 0"/><path class="wave" style="--i:1" fill="none" stroke="currentColor" stroke-width="10" d="M8 80a10 10 0 0 0 20 0a10 10 0 0 1 20 0a10 10 0 0 0 20 0a10 10 0 0 1 20 0"/>` + dot(66, 20, 14, 'rise', 2),
  schools: p('M14 47h16v43h-16Z', '', 0) + p('M40 47h16v43h-16Z', '', 1) + p('M66 47h16v43h-16Z', '', 2) + p('M48 6L90 41H6Z', 'lift', 3) + dot(48, 28, 6, 'lift', 3),
  research: p('M66 56L92 82L82 92L56 66Z', 'look', 0) + `<circle class="look" style="--i:1" cx="40" cy="40" r="30"/>` + dot(40, 40, 12, 'look', 2),
  action: p('M10 66h22v24h-22Z', '', 0) + p('M37 48h22v42h-22Z', '', 1) + p('M64 30h22v60h-22Z', '', 2) + dot(75, 15, 10, 'climb', 3),
  advocacy: p('M8 48L50 12V84Z', '', 0) + p('M58 20h20v12h-20Z', 'call', 1) + p('M58 42h32v12h-32Z', 'dot call', 2) + p('M58 64h20v12h-20Z', 'call', 3),
  volunteer: p('M12 90A36 36 0 0 1 84 90Z', '', 0) + dot(48, 30, 17, 'hop', 1),
  partner: p('M43 12A36 36 0 0 0 43 84Z', 'join-l', 0) + p('M53 12A36 36 0 0 1 53 84Z', 'dot join-r', 1),
  donate: p('M12 50H84A36 36 0 0 1 12 50Z', '', 0) + dot(48, 26, 15, 'drop', 1),
  ideas: dot(17, 24, 10, 'hop', 1) + p('M8 40H26V84H8Z', '', 0) + p('M38 12h12a36 36 0 0 1 0 72h-12Z', '', 2),
};
export const icon = name => `<svg class="ic" viewBox="0 0 96 96" aria-hidden="true">${icons[name]}</svg>`;
