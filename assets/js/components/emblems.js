/* Decorative pieces for the emerald & gold design: gold floral wax seal and gold botanical corner line-art. */
(function () {
  const I = window.Invite;

  function blob(r, n, amp, seed) {
    let s = seed; const R = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r + (R() - .5) * amp; pts.push([rr * Math.cos(a), rr * Math.sin(a)]); }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let m = mid(pts[n - 1], pts[0]), d = `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    for (let i = 0; i < n; i++) { const p = pts[i], q = mid(p, pts[(i + 1) % n]); d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }
    return d + 'Z';
  }

  /* gold wax seal with a pressed floral rosette (like the printed card) */
  I.components.goldSeal = els => {
    const body = blob(50, 22, 7, 11), rim = blob(52, 22, 8, 23);
    const ring = (n, cy, rx, ry, off) => [...Array(n)].map((_, i) => `<ellipse cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${i * 360 / n + off})"/>`).join('');
    const leaves = [...Array(8)].map((_, i) => `<path d="M0 -22 q5 -6 0 -12 q-5 6 0 12z" transform="rotate(${i * 45 + 22.5})"/>`).join('');
    const inner = `
      <defs>
        <radialGradient id="sealGold" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#fbe7b0"/><stop offset=".45" stop-color="#d6a956"/><stop offset="1" stop-color="#83591d"/></radialGradient>
        <radialGradient id="sealDish" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#c79a48"/><stop offset="1" stop-color="#8f6625"/></radialGradient>
      </defs>
      <path d="${rim}" fill="#5e3f12" transform="translate(0 2.5)"/>
      <path d="${body}" fill="url(#sealGold)"/>
      <circle r="35" fill="url(#sealDish)"/>
      <circle r="35" fill="none" stroke="#fbe3a3" stroke-opacity=".75" stroke-width="1.3" transform="translate(-.6 -.8)"/>
      <circle r="35" fill="none" stroke="#5e3f12" stroke-opacity=".55" stroke-width="1" transform="translate(.7 .9)"/>
      <g fill="#f1cf86" stroke="#6e4b16" stroke-width=".6">${leaves}</g>
      <g fill="#e2b866" stroke="#6e4b16" stroke-width=".7">${ring(8, -14, 6, 10, 0)}</g>
      <g fill="#f6dc9c" stroke="#7d5719" stroke-width=".6">${ring(8, -8, 4, 6.5, 22.5)}</g>
      <circle r="4.5" fill="#fbe7b0" stroke="#7d5719" stroke-width=".8"/>
      <ellipse cx="-18" cy="-24" rx="14" ry="7" fill="#fff" opacity=".32" transform="rotate(-30 -18 -24)"/>`;
    els.forEach(el => { el.innerHTML = `<svg viewBox="-60 -60 120 120" aria-hidden="true">${inner}</svg>` + (I.lite ? '' : '<i class="wax-sheen"></i>'); });
  };

  /* gold botanical corner line-art, drawn inline so every stroke can "draw itself" (pathLength=1 + dashoffset).
     Stems draw first, then leaves along the branch, then the flower; fills fade in after each stroke. */
  function sprigSVG() {
    const f = n => n.toFixed(1);
    const D = (d, cls = 'dr') => `class="${cls}" pathLength="1" style="--d:${d.toFixed(2)}s"`;
    const leaf = (x, y, a, s, d) => `<path ${D(d, 'dr lv')} d="M0 0 C${f(3 * s)} ${f(-4.2 * s)} ${f(9 * s)} ${f(-4.2 * s)} ${f(12 * s)} 0 C${f(9 * s)} ${f(4.2 * s)} ${f(3 * s)} ${f(4.2 * s)} 0 0Z M0 0 L${f(11 * s)} 0" transform="translate(${f(x)} ${f(y)}) rotate(${a})"/>`;
    let leaves = '';
    for (let i = 0; i < 8; i++) {
      const t = i / 8, s = 1 - t * 0.5, x = 26 + t * 84, y = 11.5 - Math.sin(t * Math.PI) * 2.5, a = i % 2 ? 30 : -34, d = 0.35 + t * 1.1;
      leaves += leaf(x, y, a, s, d) + leaf(y, x, 90 - a, s, d);
    }
    for (let i = 0; i < 3; i++) { const x = 36 + i * 11, y = 16 + i * 3.5, d = 0.6 + i * 0.25; leaves += leaf(x, y, 20 + i * 6, 0.7, d) + leaf(y, x, 70 - i * 6, 0.7, d); }
    const petals = [...Array(6)].map((_, k) => `<ellipse ${D(1.3 + k * 0.08, 'dr lv')} cy="-8" rx="3.6" ry="7.6" transform="rotate(${k * 60})"/>`).join('');
    const dots = [[68, 26, 1.4], [26, 68, 1.4], [114, 13, 1.3], [13, 114, 1.3], [92, 15, 1], [15, 92, 1]].map(([x, y, r], i) => `<circle class="dot" style="--d:${(1.6 + i * 0.1).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}"/>`).join('');
    return `<svg class="sprig" viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="url(#goldLine)" stroke-width="1.1" stroke-linecap="round">
        <path ${D(0)} d="M15 15 C40 9 72 7 116 10"/><path ${D(0)} d="M15 15 C9 40 7 72 10 116"/>
        <path ${D(0.45)} d="M28 14 C42 20 52 24 66 25"/><path ${D(0.45)} d="M14 28 C20 42 24 52 25 66"/>
      </g>
      <g fill="rgba(232,207,143,.2)" stroke="url(#goldLine)" stroke-width=".85" stroke-linejoin="round">${leaves}</g>
      <g transform="translate(20 20)" fill="rgba(240,220,160,.22)" stroke="url(#goldLine)" stroke-width="1">${petals}<circle class="dot" style="--d:1.7s" r="3.2" fill="url(#goldLine)"/></g>
      <g fill="url(#goldLine)">${dots}</g>
    </svg>`;
  }
  I.components.sprigSymbol = () => {};   // kept for compatibility; corners are drawn inline now

  /* four self-drawing gold corners inside any element with [data-corners] */
  I.components.corners = (root = document) => {
    const svg = sprigSVG();
    I.$$('[data-corners]', root).forEach(box => {
      ['tl', 'tr', 'bl', 'br'].forEach(c => box.insertAdjacentHTML('afterbegin', svg.replace('class="sprig"', `class="sprig ${c}"`)));
    });
  };

  /* soft out-of-focus candlelight drifting behind a section:  <div class="bokeh" data-bokeh="6"> */
  I.components.bokeh = (root = document) => {
    if (I.lite || I.reduceMotion) return;
    I.$$('[data-bokeh]', root).forEach(box => {
      const n = +box.dataset.bokeh || 5, frag = document.createDocumentFragment();
      for (let i = 0; i < n; i++) {
        const b = document.createElement('i'); b.className = 'bk'; const s = I.rand(70, 190);
        b.style.cssText = `left:${I.rand(-10, 90).toFixed(0)}%;top:${I.rand(-5, 90).toFixed(0)}%;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;--bx:${I.rand(-50, 50).toFixed(0)}px;--by:${I.rand(-60, 40).toFixed(0)}px;opacity:${I.rand(0.35, 0.8).toFixed(2)};animation-duration:${I.rand(14, 26).toFixed(1)}s;animation-delay:${(-I.rand(0, 20)).toFixed(1)}s`;
        frag.appendChild(b);
      }
      box.appendChild(frag);
    });
  };
})();