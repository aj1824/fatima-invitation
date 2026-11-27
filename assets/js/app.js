/* Wires all components together for the bride's-side (emerald & gold) invitation. */
(function () {
  const I = window.Invite, cfg = I.cfg;

  // bride's side: the bride's name comes first
  I.couple = () => `${cfg.bride.name} & ${cfg.groom.name}`;

  /* gold line-art illustrations on the event cards */
  const G = 'stroke="url(#goldLine)" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const ART = {
    mosque: `<svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g ${G}>
        <path d="M76 132 V88 H164 V132"/><path d="M80 88 C80 58 120 52 120 34 C120 52 160 58 160 88"/><path d="M120 34 V22"/>
        <path d="M46 132 V60 M56 132 V60 M43 62 Q51 38 59 62 M40 80 H62"/><path d="M184 132 V60 M194 132 V60 M181 62 Q189 38 197 62 M178 80 H200"/>
        <path d="M110 132 V112 Q120 98 130 112 V132"/><path d="M88 120 V108 Q94 100 100 108 V120"/><path d="M140 120 V108 Q146 100 152 108 V120"/>
        <path d="M20 132 H220"/>
      </g>
      <path d="M118 12 a7 7 0 1 0 7 10 a5.5 5.5 0 1 1 -7 -10z" fill="url(#goldLine)"/>
    </svg>`,
    dinner: `<svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g ${G}>
        <path d="M120 0 V22"/><path d="M96 34 Q120 50 144 34"/><path d="M84 44 Q120 66 156 44"/><path d="M120 22 L96 34 M120 22 L144 34 M120 22 V58"/>
        <path d="M84 44 v6 M96 52 v6 M108 56 v6 M132 56 v6 M144 52 v6 M156 44 v6"/>
        <path d="M30 104 H210"/><path d="M42 104 V132 M198 104 V132"/>
        <path d="M70 104 V86 M66 86 H74"/><path d="M170 104 V86 M166 86 H174"/>
        <ellipse cx="100" cy="100" rx="12" ry="3"/><ellipse cx="140" cy="100" rx="12" ry="3"/>
        <path d="M118 104 V92 Q120 84 122 92 V104"/>
      </g>
      <g fill="url(#goldLine)"><path d="M70 82 q2 -5 0 -9 q-2 4 0 9z"/><path d="M170 82 q2 -5 0 -9 q-2 4 0 9z"/><circle cx="84" cy="51" r="1.6"/><circle cx="96" cy="59" r="1.6"/><circle cx="108" cy="63" r="1.6"/><circle cx="132" cy="63" r="1.6"/><circle cx="144" cy="59" r="1.6"/><circle cx="156" cy="51" r="1.6"/></g>
    </svg>`
  };

  // let the gold line-art in the illustrations "draw itself" (each stroke normalised to length 1)
  Object.keys(ART).forEach(k => {
    ART[k] = ART[k].replace(/(<g stroke="url\(#goldLine\)"[^>]*>)([\s\S]*?)(<\/g>)/, (m, open, body, close) =>
      open + body.replace(/<(path|ellipse) /g, '<$1 pathLength="1" class="dr" ') + close);
  });

  const C = I.components;
  I.grain();
  // envelope lining: a fine gold Moroccan lattice on emerald
  document.documentElement.style.setProperty('--liner', I.svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
    <g fill="none" stroke="#d4b06a" stroke-opacity=".5" stroke-width="1">
      <path d="M22 2 C27 11 31 15 42 22 C31 29 27 33 22 42 C17 33 13 29 2 22 C13 15 17 11 22 2Z"/>
      <path d="M22 12 C24 17 27 20 32 22 C27 24 24 27 22 32 C20 27 17 24 12 22 C17 20 20 17 22 12Z" stroke-opacity=".3"/>
    </g>
    <circle cx="22" cy="22" r="1.6" fill="#e3c47e" fill-opacity=".6"/><circle cx="0" cy="0" r="1.4" fill="#e3c47e" fill-opacity=".5"/>
    <circle cx="44" cy="0" r="1.4" fill="#e3c47e" fill-opacity=".5"/><circle cx="0" cy="44" r="1.4" fill="#e3c47e" fill-opacity=".5"/><circle cx="44" cy="44" r="1.4" fill="#e3c47e" fill-opacity=".5"/></svg>`));
  C.sprigSymbol();
  C.corners();
  I.bindText();
  C.goldSeal(I.$$('[data-seal]'));
  C.motes();
  C.bokeh();
  C.sparkles(I.$('#sparkles'), 18);
  C.carousel(I.$('#events'), { art: ART });
  C.venues(I.$('[data-venues]'));
  C.countdown(I.$('[data-countdown]'));
  C.flipcard(I.$('#flipCard'));
  I.$$('#invite .vellum > :not(.sprig)').forEach((el, i) => el.style.setProperty('--i', i));

  // gold dust & white petals instead of pink petals
  I.fx.palette({
    fall: ['#f3dca0', '#e8cf8f', '#ffffff', '#f6efd9', '#d9b86a', '#fff8e6'],
    conf: ['#e8cf8f', '#ffffff', '#c9a45c', '#f6efd9', '#1f6a4f'],
    halo: 'rgba(240,215,150,.45)', core: '#fff8e2'
  });

  /* personal links: …/?to=Khan%20Family → "To, Khan Family" on the envelope */
  const guest = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
  const guestEl = I.$('[data-guest]');
  if (guest && guestEl) { guestEl.querySelector('span').textContent = guest; guestEl.hidden = false; }

  I.watchSections();
  I.reveal();
  I.progress();
  I.motion.init();
  I.once(I.$('#closing'), () => { I.fx.shower(24); setTimeout(() => I.fx.glints(innerWidth / 2, innerHeight * 0.45, 40, 2), 1200); }, 0.4);
  I.once(I.$('#events'), () => I.$('#events').classList.add('drawn'), 0.3);
  I.once(I.$('#closing .vellum'), () => I.$('#closing .vellum').classList.add('drawn'), 0.3);
  const scrollHint = C.scrollHint();
  I.intro({
    onDone() {
      I.$('#invite').classList.add('go');
      I.$('#invite .vellum').classList.add('drawn');                  // hero corners draw themselves
      setTimeout(() => {                                               // the wax seal stamps onto the card
        const s = I.$('.hero-seal'); if (!s) return;
        const r = s.getBoundingClientRect(); I.fx.glints(r.left + r.width / 2, r.top + r.height / 2, 26, 1.6);
      }, 2600);
      scrollHint.start(1800);
    }
  });
})();
