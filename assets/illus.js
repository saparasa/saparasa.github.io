/* SAPARASA illustration kit: treats seen from above, as inline SVG.
   These are brand illustrations, not documentary images. */
(function () {
  function rng(seed) { var s = seed * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  var P = {
    grubi: function (seed, anim, fine) {
      var r = rng(seed), out = '<circle r="18" fill="#C5782B"/>', i, a, b, c, n = fine ? 34 : 11, sw = fine ? 1.1 : 2.1;
      for (i = 0; i < n; i++) {
        a = r() * 6.283; b = a + 2 + r() * 2.2; c = (r() - 0.5) * 16;
        out += '<path class="' + (anim ? 'strand' : '') + '" d="M' + (17 * Math.cos(a)).toFixed(1) + ' ' + (17 * Math.sin(a)).toFixed(1) + ' Q' + c.toFixed(1) + ' ' + ((r() - 0.5) * 16).toFixed(1) + ' ' + (17 * Math.cos(b)).toFixed(1) + ' ' + (17 * Math.sin(b)).toFixed(1) + '" stroke="' + (fine && i % 3 == 1 ? '#8A4E1F' : '#5A3415') + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round" pathLength="1"/>';
      }
      for (i = 0; i < (fine ? 12 : 4); i++) {
        a = r() * 6.283; b = a + 1.6 + r() * 2;
        out += '<path class="' + (anim ? 'strand' : '') + '" d="M' + (14 * Math.cos(a)).toFixed(1) + ' ' + (14 * Math.sin(a)).toFixed(1) + ' Q0 0 ' + (14 * Math.cos(b)).toFixed(1) + ' ' + (14 * Math.sin(b)).toFixed(1) + '" stroke="' + (i % 4 == 3 ? '#7E4A86' : '#F6D592') + '" stroke-width="' + (fine ? 0.7 : 1.2) + '" fill="none" stroke-linecap="round" pathLength="1"/>';
      }
      return out;
    },
    "kue-bangkit": function () {
      var out = '', i;
      for (i = 0; i < 6; i++) out += '<circle cx="' + (9 * Math.cos(i * 1.047)).toFixed(1) + '" cy="' + (9 * Math.sin(i * 1.047)).toFixed(1) + '" r="7.5" fill="#F3E4BC" stroke="#D8BC82" stroke-width="1"/>';
      return out + '<circle r="10" fill="#F3E4BC"/><circle r="2.8" fill="#B8433A"/>';
    },
    "jaje-begina": function (seed) {
      var r = rng(seed), out = '<circle r="19" fill="#EDB8B2" stroke="#D99A95" stroke-width="1"/>', i;
      for (i = 0; i < 14; i++) out += '<circle cx="' + ((r() - 0.5) * 28).toFixed(1) + '" cy="' + ((r() - 0.5) * 28).toFixed(1) + '" r="1.3" fill="#F7D7D2"/>';
      return out + '<circle r="6.5" fill="#C2464F"/>';
    },
    keminting: function () {
      return '<ellipse rx="15" ry="10" fill="#9C4F2E"/><path d="M-11 0 Q0 -3 11 0" stroke="#6F3520" stroke-width="1.6" fill="none"/><ellipse cx="-5" cy="-5" rx="5" ry="1.6" fill="#C27A4E"/>';
    },
    kacipo: function (seed) {
      var r = rng(seed), out = '<circle r="9" fill="#B98E5C"/>', i, a;
      for (i = 0; i < 9; i++) { a = r() * 6.283; out += '<ellipse cx="' + (r() * 6 * Math.cos(a)).toFixed(1) + '" cy="' + (r() * 6 * Math.sin(a)).toFixed(1) + '" rx="1.6" ry="0.8" transform="rotate(' + Math.round(r() * 180) + ')" fill="#F6EBD3"/>'; }
      return out;
    },
    "bagea-kenari": function (seed) {
      var r = rng(seed), out = '<circle r="17" fill="#C9A27A" stroke="#A88159" stroke-width="1"/>', i;
      for (i = 0; i < 8; i++) out += '<rect x="' + ((r() - 0.5) * 22).toFixed(1) + '" y="' + ((r() - 0.5) * 22).toFixed(1) + '" width="3.4" height="2.4" rx="0.8" transform="rotate(' + Math.round(r() * 90) + ')" fill="' + (i % 3 ? '#8A5A35' : '#EBD9BA') + '"/>';
      return out;
    }
  };
  var LAYOUT = {
    kacipo: { s: 1, pts: [[0, 0], [22, 0], [-22, 0], [11, 19], [-11, 19], [11, -19], [-11, -19], [33, 19], [-33, 19], [33, -19], [-33, -19], [0, 38], [0, -38], [44, 0], [-44, 0], [22, 38], [-22, 38], [22, -38], [-22, -38]] },
    keminting: { s: 1, pts: [[0, 0], [0, 24], [0, -24], [32, 12], [-32, 12], [32, -12], [-32, -12], [0, 48], [0, -48], [32, 36], [-32, 36], [32, -36], [-32, -36]] },
    def: { s: 1, pts: [[0, 0], [40, 0], [-40, 0], [20, 35], [-20, 35], [20, -35], [-20, -35]] }
  };
  function jar(slug, seed, anim) {
    var L = LAYOUT[slug] || LAYOUT.def, body = '', i, p;
    for (i = 0; i < L.pts.length; i++) {
      p = L.pts[i];
      body += '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + ((i * 47) % 360) + ')">' + (P[slug] ? P[slug]((seed || 1) + i, anim) : '') + '</g>';
    }
    return '<svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><circle r="97" fill="#D9C7A8"/><circle r="88" fill="#EFE5D3"/><circle r="84" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2" stroke-dasharray="40 300" transform="rotate(-140)"/><g transform="scale(1.3)">' + body + '</g></svg>';
  }
  function single(slug, seed, anim) {
    return '<svg viewBox="-22 -22 44 44" aria-hidden="true" focusable="false">' + (P[slug] ? P[slug](seed || 3, anim, true) : '') + '</svg>';
  }
  var EXTRA = {
    hands: '<svg viewBox="0 0 320 250" aria-hidden="true" focusable="false"><g stroke="#30241F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M18 250 L70 170 L112 196 L74 250 Z" fill="#8C6F55"/><path d="M302 250 L250 170 L208 196 L246 250 Z" fill="#8C6F55"/><ellipse cx="98" cy="166" rx="40" ry="24" transform="rotate(-38 98 166)" fill="#C9A27A"/><ellipse cx="222" cy="166" rx="40" ry="24" transform="rotate(38 222 166)" fill="#C9A27A"/><circle cx="160" cy="104" r="76" fill="#F7F2E9"/><circle cx="160" cy="104" r="60" fill="none" stroke="#B49A7A" stroke-width="2"/><ellipse cx="102" cy="140" rx="17" ry="8" transform="rotate(-62 102 140)" fill="#C9A27A"/><ellipse cx="218" cy="140" rx="17" ry="8" transform="rotate(62 218 140)" fill="#C9A27A"/></g><g transform="translate(160 104) scale(1.9)">GRUBIS</g></svg>',
    tea: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle cx="60" cy="60" r="52" fill="#EFE5D3" stroke="#B49A7A" stroke-width="2"/><circle cx="60" cy="60" r="34" fill="#F7F2E9" stroke="#30241F" stroke-width="2.4"/><circle cx="60" cy="60" r="26" fill="#7A4A22"/><ellipse cx="52" cy="52" rx="8" ry="3" fill="#A8743F" transform="rotate(-30 52 52)"/><path d="M94 60 h12" stroke="#30241F" stroke-width="6" stroke-linecap="round"/></svg>',
    plate: '<svg viewBox="-60 -60 120 120" aria-hidden="true" focusable="false"><circle r="56" fill="#F7F2E9" stroke="#30241F" stroke-width="2.4"/><circle r="44" fill="none" stroke="#B49A7A" stroke-width="1.6"/><g transform="translate(-14 -8) scale(.9)">G1</g><g transform="translate(16 -4) scale(.85)">G2</g><g transform="translate(0 20) scale(.8)">G3</g></svg>',
    gathering: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle cx="60" cy="60" r="30" fill="#E69A3C" stroke="#30241F" stroke-width="2.4"/><g fill="#F7F2E9" stroke="#30241F" stroke-width="2.4"><circle cx="60" cy="14" r="10"/><circle cx="106" cy="60" r="10"/><circle cx="60" cy="106" r="10"/><circle cx="14" cy="60" r="10"/></g></svg>'
  };
  EXTRA.hands = EXTRA.hands.replace('GRUBIS', P.grubi(11, false, true));
  EXTRA.plate = EXTRA.plate.replace('G1', P.grubi(5)).replace('G2', P.grubi(8)).replace('G3', P.grubi(13));
  window.SaparasaIllus = { jar: jar, single: single, extra: EXTRA, piece: P };
})();
