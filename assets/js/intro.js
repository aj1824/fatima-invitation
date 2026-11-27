/*
  Cinematic opening (~10 s, one tap):
    press the gold seal → it cracks and the halves tumble away with gold flakes
    → the flap opens slowly, revealing the patterned lining → the card slides out tilted and settles
    → the envelope sinks away → light sweeps across the card → its gold corners draw themselves
    → the vellum's edge lifts, then the sheet peels away → the names glow → the camera moves into the invitation.
  Stages are CSS classes on #intro: press, crack, open, rise, drop, sweep, lift, peel, glow, leave.
*/
(function () {
  const I = window.Invite;
  // change these to speed up / slow down the opening (milliseconds after the tap)
  const T = { crack: 280, open: 950, rise: 2700, drop: 3400, sweep: 4300, draw: 4500, lift: 6300, peel: 7000, glow: 8300, leave: 9300, done: 10600 };

  I.intro = ({ onDone } = {}) => {
    const intro = I.$('#intro'); if (!intro) { onDone && onDone(); return; }
    let stage = 0;
    const at = (ms, fn) => setTimeout(fn, ms);
    const add = c => intro.classList.add(c);
    const centre = sel => { const el = I.$(sel); if (!el) return [innerWidth / 2, innerHeight / 2]; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

    function open() {
      stage = 1;
      add('press');
      I.music && I.music.start(true);
      at(T.crack, () => {
        add('crack');
        const [x, y] = centre('.seal-crack');
        I.fx.glints(x, y, 36, 1.8); I.fx.burst(x, y, 46);
      });
      at(T.open, () => add('open'));
      at(T.rise, () => add('rise'));
      at(T.drop, () => add('drop'));
      at(T.sweep, () => add('sweep'));
      at(T.draw, () => { const v = I.$('.vc-veil'); v && v.classList.add('drawn'); });
      at(T.lift, () => add('lift'));
      at(T.peel, () => { add('peel'); const [x, y] = centre('.vcard'); I.fx.glints(x, y - 60, 30, 2.2); });
      at(T.glow, () => { add('glow'); const [x, y] = centre('.vc-base .v-names'); I.fx.glints(x, y, 40, 2.6); });
      at(T.leave, () => {
        add('leave'); document.body.classList.remove('locked'); window.scrollTo(0, 0);
        I.fx.shower(26); I.fx.ambient(7, 20);
      });
      at(T.done, () => { intro.remove(); onDone && onDone(); });
    }
    intro.addEventListener('click', () => { if (stage === 0) open(); });
    intro.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && stage === 0) { e.preventDefault(); open(); } });
  };
})();
