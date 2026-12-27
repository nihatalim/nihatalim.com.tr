// Illustrations for projects that have no screenshots yet.
export function harita() {
  const rota = 'M-20 470C90 455 120 380 210 372S330 420 410 350 470 210 570 200 690 240 830 90';
  const arac = (x, y, ad, renk) => `<g transform="translate(${x} ${y})"><circle r="24" fill="${renk}" opacity=".22"/><circle r="13" fill="${renk}" stroke="#101a2b" stroke-width="4"/><g transform="translate(0 -44)"><rect x="-39" y="-16" width="78" height="30" rx="15" fill="#fff"/><text y="5" text-anchor="middle" font-size="15" font-weight="600" fill="#101a2b">${ad}</text></g></g>`;
  return `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a shared trip map: three cars and a rest stop on one route"><rect width="800" height="520" fill="#101a2b"/><path d="M0 0H330C300 90 210 110 150 180S60 270 0 280Z" fill="#16273f"/><path d="M800 520V300C720 310 680 380 600 400S500 480 480 520Z" fill="#17304a"/><g fill="none" stroke="#24364f" stroke-width="7" stroke-linecap="round"><path d="M120-10C150 110 260 190 270 300S250 470 300 540"/><path d="M-10 330C130 290 260 260 380 270S640 330 810 290"/><path d="M520-10C500 90 580 160 640 250S680 440 740 540"/></g><path d="${rota}" fill="none" stroke="#0b5f70" stroke-width="16" stroke-linecap="round"/><path d="${rota}" fill="none" stroke="#3fd9ef" stroke-width="7" stroke-linecap="round"/>${arac(210, 372, 'Ece', '#3fd9ef')}${arac(446, 300, 'Mert', '#ff9f43')}${arac(570, 200, 'Deniz', '#ff6b8b')}<g transform="translate(334 389)"><circle r="17" fill="#fff"/><path d="M-6-5h10v7a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM4-3h2a2.500 2.500 0 0 1 0 5H4" fill="none" stroke="#101a2b" stroke-width="2"/><text y="38" text-anchor="middle" font-size="15" fill="#c9d5e6">Rest stop</text></g></svg>`;
}

export function pano() {
  const s = [
    ['Product owner', [['New theme option', 'Rebox'], ['Share a route', 'Yoldaş'], ['Match history', 'Sea Battle']]],
    ['Development', [['Add a rest stop', 'Yoldaş'], ['Alert wording', 'Rebox']]],
    ['Review', [['Sound settings', 'Sea Battle'], ['Trip chat', 'Yoldaş']]],
    ['Done', [['Join with a code', 'Sea Battle'], ['Join by QR', 'Yoldaş'], ['Dashboard backup', 'Rebox']]],
  ];
  return `<div class="pano" role="img" aria-label="Illustration of the App Manager board with sample cards">${s.map(([b, k]) => `<div><b>${b}</b>${k.map(([t, u]) => `<p>${t}<span>${u}</span></p>`).join('')}</div>`).join('')}</div>`;
}
