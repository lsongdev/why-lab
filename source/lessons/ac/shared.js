// Reorganized from the original local reference build; see source/README.md.
import { owlSvg as ds } from "../../components/layout.js";
import { element as P, easeInOut as en, clamp as F } from "../../engine/dom.js";
import { soundEffects as W } from "../../audio/effects.js";

var oc = (e, t, n) => {
  let r = [];
  for (let i = e; i <= t; i += n) r.push(i);
  return r;
};

var sc = `M470 192 H632 V428 H664`;

var cc = `M470 220 H612 V520 H664`;

var lc = `M470 192 H455 V166 H190 V184 H440 V202 H190 V220 H455 H470`;

var uc = `M656 520 H680 V448 H705 V530 H730 V448 H755 V530 H780 V448 H805 V540 H857 V462`;

var dc = (e, t, n, r) => `
  <rect x="-30" y="-46" width="60" height="34" rx="13" fill="#fff" stroke="#d9d2f2" stroke-width="2"/>
  <text id="${n}" class="ac-num" x="0" y="-21">${r}</text>
  <rect x="-9" y="-6" width="18" height="98" rx="9" fill="#fff" stroke="#cfc8ec" stroke-width="2.5"/>
  <rect id="${t}" x="-4.5" y="40" width="9" height="52" rx="4.5" fill="#ff5a5a"/>
  <circle id="${e}" cx="0" cy="100" r="14" fill="#ff5a5a" stroke="#fff" stroke-width="3.5"/>`;

var fc = (e, t, n, r) => {
  let i = t * 0.24;
  return `<g transform="rotate(${e})"><g class="ac-leaf" style="animation-delay:${r}s"><path d="M0 0 Q${-i} ${-t * 0.55} 0 ${-t} Q${i} ${-t * 0.55} 0 0Z" fill="${n}"/><path d="M0 -8 V${-t * 0.86}" stroke="#fff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/></g></g>`;
};

var pc = `<g transform="translate(96 520)">
    <ellipse cx="0" cy="58" rx="42" ry="7" fill="#1a1040" opacity=".22"/>
    ${fc(-52, 92, `#2f8f63`, -0.4)}${fc(50, 88, `#2f8f63`, -1.1)}${fc(-26, 124, `#3fae76`, -0.8)}${fc(28, 118, `#3fae76`, -1.6)}${fc(2, 142, `#56c78b`, 0)}
    <path d="M-34 -6 H34 L27 52 Q26 58 20 58 H-20 Q-26 58 -27 52 Z" fill="#fff4e2"/>
    <path d="M-34 -6 H34 L32 10 H-32 Z" fill="#ffd9b0"/>
    <path d="M-10 28 q4 4 8 0 M6 28 q4 4 8 0" stroke="#a5714c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-1 35 q3 4 6 0" stroke="#a5714c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </g>`;

var mc = (e) => {
  let t = e === `summer`;
  return `
<svg class="ac-svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <defs>
    <linearGradient id="ac-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="560">
      ${t ? `<stop offset="0" stop-color="#1f7fd6"/><stop offset=".6" stop-color="#58b4f0"/><stop offset="1" stop-color="#c9ecff"/>` : `<stop offset="0" stop-color="#0d1240"/><stop offset=".65" stop-color="#232a76"/><stop offset="1" stop-color="#3f3994"/>`}
    </linearGradient>
    <linearGradient id="ac-wall" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="560">
      ${t ? `<stop offset="0" stop-color="#c9683f"/><stop offset="1" stop-color="#ee9c63"/>` : `<stop offset="0" stop-color="#3a2f6c"/><stop offset="1" stop-color="#594892"/>`}
    </linearGradient>
    <linearGradient id="ac-cool-wall" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="560">
      <stop offset="0" stop-color="#1f5f8c"/><stop offset="1" stop-color="#4aa3bd"/>
    </linearGradient>
    <linearGradient id="ac-dusk-g" gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="560">
      <stop offset="0" stop-color="#3b2f86"/><stop offset=".6" stop-color="#c8568c"/><stop offset="1" stop-color="#ffb066"/>
    </linearGradient>
    <radialGradient id="ac-warm-g" gradientUnits="userSpaceOnUse" cx="330" cy="320" r="470">
      <stop offset="0" stop-color="#ffae57" stop-opacity=".55"/><stop offset=".6" stop-color="#ff8a3d" stop-opacity=".18"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ac-frost-g">
      ${t ? `<stop offset="0" stop-color="#ffb04a" stop-opacity=".75"/><stop offset=".7" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff6a2d" stop-opacity=".7"/>` : `<stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".7" stop-color="#e6f6ff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/>`}
    </radialGradient>
    <pattern id="ac-paper" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M28 18 l2.5 7.5 7.5 2.5 -7.5 2.5 -2.5 7.5 -2.5 -7.5 -7.5 -2.5 7.5 -2.5z" fill="#fff" opacity=".05"/>
    </pattern>
    <pattern id="ac-brick" width="40" height="26" patternUnits="userSpaceOnUse">
      <rect width="40" height="26" fill="#d9c5b0"/>
      <path d="M0 13 H40 M0 26 H40 M20 0 V13 M1 13 V26 M39 13 V26" stroke="#b39b87" stroke-width="2.4"/>
    </pattern>
    <clipPath id="ac-win-clip"><rect x="232" y="297" width="126" height="101" rx="6"/></clipPath>
  </defs>

  <!-- outdoors -->
  <rect x="590" y="-1600" width="3000" height="2200" fill="url(#ac-sky)"/>
  ${
    t
      ? `
  <rect id="ac-dusk" x="590" y="-1600" width="3000" height="2200" fill="url(#ac-dusk-g)" opacity="0"/>
  <g class="ac-cloud" fill="#fff" opacity=".85"><path d="M690 232 q-26 0 -24 -20 q2 -18 22 -16 q6 -24 32 -20 q22 -8 32 14 q24 -2 24 20 q0 22 -24 22 Z"/></g>
  <g class="ac-cloud ac-cloud-2" fill="#fff" opacity=".7"><path d="M1040 200 q-20 0 -18 -16 q2 -14 17 -12 q5 -18 25 -15 q17 -6 25 11 q18 -2 18 15 q0 17 -18 17 Z"/></g>
  <g id="ac-sky-sun" transform="translate(890 120)">
    <circle r="66" fill="#fff3b0" opacity=".28"/>
    <g class="ac-rays" stroke="#ffd23f" stroke-width="7" stroke-linecap="round">${oc(
      0,
      330,
      30,
    )
      .map((e) => `<path d="M0 -46 V-57" transform="rotate(${e})"/>`)
      .join(``)}</g>
    <circle r="35" fill="#ffd23f"/><circle r="27" fill="#ffe27a"/>
    <circle id="ac-ring-sun" class="ac-ring" r="60"/>
    <circle class="ac-hit" r="72"/>
  </g>
  <path d="M590 520 Q700 470 840 508 T1120 492 T1500 510 L3600 500 V1600 H590 Z" fill="#a6dc79"/>
  <path d="M590 554 Q690 538 780 550 T960 546 T1160 552 T1400 546 L3600 546 V1600 H590 Z" fill="#86cb58"/>
  <path d="M590 592 Q760 580 920 590 T1300 586 L3600 586 V1600 H590 Z" fill="#6cb545"/>
  <g transform="translate(1060 548)">
    <circle cx="-22" cy="-14" r="22" fill="#3f9150"/><circle cx="12" cy="-20" r="28" fill="#4aa35c"/><circle cx="36" cy="-8" r="18" fill="#3f9150"/>
  </g>
  <g transform="translate(628 572)"><path d="M0 0 V22" stroke="#4c9a3c" stroke-width="4" stroke-linecap="round"/><g fill="#ff6b9a"><circle cx="0" cy="-8" r="6"/><circle cx="7.6" cy="-2.5" r="6"/><circle cx="4.7" cy="6.5" r="6"/><circle cx="-4.7" cy="6.5" r="6"/><circle cx="-7.6" cy="-2.5" r="6"/></g><circle r="5" fill="#ffd23f"/></g><g transform="translate(925 580)"><path d="M0 0 V22" stroke="#4c9a3c" stroke-width="4" stroke-linecap="round"/><g fill="#fff"><circle cx="0" cy="-8" r="6"/><circle cx="7.6" cy="-2.5" r="6"/><circle cx="4.7" cy="6.5" r="6"/><circle cx="-4.7" cy="6.5" r="6"/><circle cx="-7.6" cy="-2.5" r="6"/></g><circle r="5" fill="#ffd23f"/></g><g transform="translate(975 592)"><path d="M0 0 V22" stroke="#4c9a3c" stroke-width="4" stroke-linecap="round"/><g fill="#ff8fb1"><circle cx="0" cy="-8" r="6"/><circle cx="7.6" cy="-2.5" r="6"/><circle cx="4.7" cy="6.5" r="6"/><circle cx="-4.7" cy="6.5" r="6"/><circle cx="-7.6" cy="-2.5" r="6"/></g><circle r="5" fill="#ffd23f"/></g>
  `
      : `<g fill="#fff">
    <circle cx="690" cy="70" r="2" opacity=".7"/><circle cx="770" cy="170" r="1.6" opacity=".5"/>
    <circle cx="1040" cy="60" r="2.2" opacity=".7"/><circle cx="700" cy="270" r="1.5" opacity=".45"/>
    <circle cx="1100" cy="220" r="1.8" opacity=".5"/><circle cx="820" cy="40" r="1.4" opacity=".5"/>
    <circle cx="990" cy="250" r="1.5" opacity=".45"/>
  </g>
  <circle cx="890" cy="120" r="48" fill="#fff4c9" opacity=".1"/>
  <circle cx="890" cy="120" r="28" fill="#fff4c9"/>
  <circle cx="903" cy="111" r="24" fill="url(#ac-sky)"/>
  <path d="M590 554 Q690 538 780 550 T960 546 T1160 552 T1400 546 L3600 546 V1600 H590 Z" fill="#e8efff"/>
  <path d="M590 592 Q760 580 920 590 T1300 586 L3600 586 V1600 H590 Z" fill="#cfdaf6"/>
  <g transform="translate(1060 548)">
    <circle cx="-22" cy="-14" r="22" fill="#2f6d6a"/><circle cx="12" cy="-20" r="28" fill="#357a74"/><circle cx="36" cy="-8" r="18" fill="#2f6d6a"/>
    <path d="M-40 -22 Q-22 -42 -4 -26 Q10 -54 36 -34 Q50 -30 52 -14 Q30 -26 12 -18 Q-10 -26 -40 -22Z" fill="#fff"/>
  </g>`
  }
  <rect x="946" y="352" width="8" height="200" rx="4" fill="#7b5c93"/>
  <path d="M950 352 v-10 h14" stroke="#7b5c93" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="950" cy="552" rx="22" ry="6" fill="#fff"/>

  <!-- indoors -->
  <rect x="-2400" y="-1600" width="2980" height="2200" fill="url(#ac-wall)"/>
  <rect id="ac-chill" x="-2400" y="-1600" width="2980" height="2200" fill="${t ? `url(#ac-cool-wall)` : `#7cc4ff`}" opacity="0"/>
  <rect x="-2400" y="-1600" width="2980" height="2200" fill="url(#ac-paper)"/>
  <rect id="ac-glow" x="-2400" y="-1600" width="2980" height="2200" fill="url(#ac-warm-g)" opacity="0"/>

  <g>
    <rect x="220" y="285" width="150" height="125" rx="14" fill="#f1e8ff"/>
    <rect x="232" y="297" width="126" height="101" rx="6" fill="#1a2160"/>
    <g clip-path="url(#ac-win-clip)">
      ${
        t
          ? `
      <rect x="232" y="297" width="126" height="101" fill="#7cc7f5"/>
      <circle cx="332" cy="322" r="12" fill="#ffd23f"/>
      <path d="M244 332 q-8 0 -7 -7 q1 -7 8 -6 q3 -8 12 -6 q8 -2 10 6 q8 0 8 7 q0 6 -8 6 Z" fill="#fff" opacity=".9"/>
      <path d="M232 380 Q270 364 300 376 T358 370 V398 H232Z" fill="#86cb58"/>
      <rect id="ac-win-dusk" x="232" y="297" width="126" height="101" fill="#7a3f86" opacity="0"/>
    `
          : `<circle cx="330" cy="322" r="11" fill="#fff4c9" opacity=".9"/>
      <path d="M232 380 Q270 368 300 376 T358 372 V398 H232Z" fill="#e8efff"/>
      <g class="ac-win-snow" fill="#fff">
        <circle cx="248" cy="300" r="2.4"/><circle cx="276" cy="320" r="2"/><circle cx="300" cy="296" r="2.6"/>
        <circle cx="324" cy="344" r="2"/><circle cx="346" cy="304" r="2.2"/><circle cx="262" cy="352" r="2.4"/>
      </g>
      <g class="ac-win-snow ac-win-snow-2" fill="#fff">
        <circle cx="256" cy="300" r="2"/><circle cx="290" cy="330" r="2.4"/><circle cx="314" cy="306" r="2"/>
        <circle cx="338" cy="336" r="2.4"/><circle cx="244" cy="340" r="2"/>
      </g>`
      }
  </g>
    <path d="M295 297 V398 M232 347 H358" stroke="#f1e8ff" stroke-width="7"/>
    <path id="ac-frost" d="M232 297 h44 q-18 8-26 22 q-8 10-18 12 Z M358 297 v40 q-10-14-22-18 q-12-6-14-22 Z M232 398 v-36 q10 14 22 16 q14 4 18 20 Z M358 398 h-40 q10-12 22-14 q12-4 18-22 Z" fill="#eaf6ff" opacity="0"/>
    <rect x="212" y="404" width="166" height="12" rx="6" fill="#f1e8ff"/>
  </g>

  <rect x="-2400" y="544" width="2980" height="14" fill="#3a2d68"/>
  <rect x="-2400" y="556" width="2980" height="1000" fill="#7b5442"/>
  <path d="M-2400 584 H580 M-2400 616 H580" stroke="#6b4637" stroke-width="3"/>
  <path d="M60 584 V616 M250 556 V584 M410 584 V616 M140 616 V640 M520 556 V584" stroke="#6b4637" stroke-width="3"/>
  <ellipse cx="320" cy="604" rx="170" ry="22" fill="#ff6b9a" opacity=".45"/>
  <ellipse cx="320" cy="604" rx="138" ry="15" fill="none" stroke="#ffd6e4" stroke-width="3" stroke-dasharray="10 8" opacity=".5"/>

  ${t ? pc : ``}
  <!-- cat on a cushion -->
  <g transform="translate(318 592)">
    <g class="ac-cat-hop"><g id="ac-cat">
      <ellipse cx="0" cy="0" rx="74" ry="17" fill="#6f55d0"/>
      <ellipse cx="0" cy="-7" rx="66" ry="11" fill="#9b82ff"/>
<g class="ac-cat-cool">
      <path d="M46 -16 Q86 -12 66 8 Q36 18 -8 10" stroke="#ffa94d" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="8" cy="-30" rx="50" ry="26" fill="#ffb86e"/>
      <path d="M4 -54 q5 11 0 20 M22 -52 q5 10 0 19 M-14 -52 q5 9 0 17" stroke="#f08c3a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="-24" cy="-8" rx="12" ry="7" fill="#ffd09a"/>
      <circle cx="-40" cy="-32" r="21" fill="#ffb86e"/>
      <path d="M-55 -44 L-58 -64 L-42 -51 Z M-33 -51 L-23 -66 L-21 -46 Z" fill="#ffb86e"/>
      <path d="M-53 -48 L-55 -58 L-46 -51 Z M-30 -51 L-25 -59 L-24 -49 Z" fill="#ff8fb1"/>
      <path d="M-50 -32 q4 3.5 8 0 M-37 -32 q4 3.5 8 0" stroke="#6b3a1f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="-39" cy="-25" r="2.2" fill="#ff6b9a"/>
      </g>
      <g class="ac-cat-melt">
        <path d="M62 -12 Q92 -10 104 2 Q110 8 100 9" stroke="#ffa94d" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M48 -10 Q66 2 82 2 M-14 -6 Q-22 6 -36 8 M22 -4 Q24 6 14 10" stroke="#ffb86e" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M-36 -8 Q-20 -36 14 -34 Q56 -32 68 -14 Q74 2 50 4 L-20 4 Q-42 4 -36 -8Z" fill="#ffb86e"/>
        <path d="M6 -33 q5 9 0 16 M24 -32 q5 8 0 15 M42 -28 q4 7 0 13" stroke="#f08c3a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M-76 -26 L-84 -42 L-64 -36 Z M-52 -36 L-38 -46 L-38 -28 Z" fill="#ffb86e"/>
        <path d="M-75 -29 L-79 -37 L-68 -34 Z M-49 -34 L-42 -40 L-42 -31 Z" fill="#ff8fb1"/>
        <ellipse cx="-58" cy="-15" rx="26" ry="21" fill="#ffb86e"/>
        <path d="M-72 -18 q5 -4 9 0 M-54 -18 q5 -4 9 0" stroke="#6b3a1f" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <ellipse cx="-75" cy="-10" rx="4.5" ry="2.8" fill="#ff8f7a" opacity=".7"/><ellipse cx="-43" cy="-10" rx="4.5" ry="2.8" fill="#ff8f7a" opacity=".7"/>
        <path d="M-60 -13 l2.5 2.5 2.5 -2.5 Z" fill="#ff6b9a"/>
        <path class="ac-tongue" d="M-63 -8 h10 v10 q-5 7 -10 0 Z" fill="#ff6b9a"/>
      </g>
    </g></g>
    <g class="ac-zzz"><text x="-66" y="-68">z</text><text x="-80" y="-92">z</text></g>
    <g class="ac-sweat" fill="#8fdcff"><path d="M-66 -50 q-7 10 0 14 q7 -4 0 -14Z"/><path d="M-18 -72 q-7 10 0 14 q7 -4 0 -14Z"/></g>
    <g class="ac-brr" stroke="#9fd8ff" stroke-width="4" stroke-linecap="round">
      <path d="M-74 -46 l-14 -6 M-78 -30 l-16 0 M-74 -14 l-14 6 M70 -36 l14 -6 M74 -20 l16 0"/>
    </g>
    <rect id="ac-cat-hit" class="ac-hit" x="-84" y="-76" width="168" height="98"/>
  </g>

  <!-- side table + remote -->
  <rect x="420" y="468" width="100" height="12" rx="6" fill="#c98a5a"/>
  <rect x="430" y="478" width="9" height="70" rx="3" fill="#a56a43"/><rect x="501" y="478" width="9" height="70" rx="3" fill="#a56a43"/>
  <g id="ac-remote">
    <g class="ac-remote-i">
      <rect x="446" y="448" width="48" height="20" rx="7" fill="#fbfaff" stroke="#cfc8ec" stroke-width="2"/>
      <rect x="470" y="453" width="18" height="9" rx="3" fill="#4cc9f0"/>
      <circle cx="458" cy="458" r="5" fill="#ff6b9a"/>
    </g>
    <circle id="ac-ring-remote" class="ac-ring" cx="470" cy="458" r="30"/>
    <rect class="ac-hit" x="406" y="420" width="128" height="70"/>
  </g>

  <!-- room thermometer -->
  <g transform="translate(506 300)">${dc(`ac-room-bulb`, `ac-room-liq`, `ac-room-num`, t ? `33°` : `12°`)}</g>

  <!-- wall cross-section -->
  <rect x="560" y="-1600" width="40" height="3600" fill="url(#ac-brick)"/>
  <path d="M560 -1600 V800 M600 -1600 V800" stroke="#8b77a6" stroke-width="3"/>

  <!-- indoor unit -->
  <rect x="168" y="168" width="302" height="92" rx="24" fill="#1a1040" opacity=".16"/>
  <g id="ac-iu">
    <g id="ac-inside">
      <rect x="164" y="152" width="302" height="88" rx="20" fill="#272a58"/>
      <g stroke="#7f8bbb" stroke-width="2">${oc(184, 456, 7)
        .map((e) => `<path d="M${e} 158 V228"/>`)
        .join(``)}</g>
      <path d="${lc}" fill="none" stroke="${t ? `#7fb8e0` : `#e0894f`}" stroke-width="5.5" stroke-linejoin="round"/>
      ${
        t
          ? ``
          : `<g class="ac-shimmer" stroke="#ffb36b" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M220 160 q6 -6 0 -12 q-6 -6 0 -12"/><path d="M300 160 q6 -6 0 -12 q-6 -6 0 -12"/>
        <path d="M380 160 q6 -6 0 -12 q-6 -6 0 -12"/>
      </g>`
      }
  <rect x="196" y="224" width="248" height="13" rx="6.5" fill="#6b76a8"/>
      <g id="ac-slats" stroke="#3d4677" stroke-width="2.5"></g>
    </g>
    <rect x="182" y="232" width="266" height="10" rx="5" fill="#1d1f44"/>
    <rect id="ac-louver" x="182" y="232" width="266" height="10" rx="5" fill="#d9d4ee"/>
    <g id="ac-cover">
      <rect x="160" y="150" width="310" height="90" rx="22" fill="#fbfaff"/>
      <path d="M168 222 H462 Q460 238 444 240 H186 Q170 238 168 222Z" fill="#e6e2f5"/>
      <path d="M190 168 H350" stroke="#efebfa" stroke-width="4" stroke-linecap="round"/>
      <rect x="372" y="178" width="58" height="26" rx="9" fill="#2b2f5c"/>
      ${
        t
          ? `<g class="ac-sun" stroke="#8fe0ff" stroke-width="2.4" stroke-linecap="round" transform="translate(391 191)">
        <path d="M0 -9 V9 M-7.8 -4.5 L7.8 4.5 M-7.8 4.5 L7.8 -4.5 M-3 -8 L0 -5.5 L3 -8 M-3 8 L0 5.5 L3 8"/>
      </g>`
          : `<g class="ac-sun" fill="#ffb627" stroke="#ffb627" stroke-width="2.2" stroke-linecap="round">
        <circle cx="391" cy="191" r="5" stroke="none"/>
        <path d="M391 181 v2.5 M391 198.5 v2.5 M381 191 h2.5 M398.5 191 h2.5 M384 184 l1.8 1.8 M396.2 196.2 l1.8 1.8 M384 198 l1.8 -1.8 M396.2 185.8 l1.8 -1.8"/>
      </g>`
      }
  <circle class="ac-led" cx="418" cy="191" r="4" fill="#55607f"/>
    </g>
    <g id="ac-screws">
      ${[
        [184, 170],
        [446, 170],
        [184, 214],
        [446, 214],
      ]
        .map(
          ([
            e,
            t,
          ]) => `<g class="ac-screw" data-x="${e}" data-y="${t}" transform="translate(${e} ${t})"><g class="ac-screw-i">
          <circle r="9" fill="#d6d0ef" stroke="#9d95c8" stroke-width="2.5"/><path d="M-4.5 0 H4.5 M0 -4.5 V4.5" stroke="#6f66a8" stroke-width="2.6" stroke-linecap="round"/></g></g>`,
        )
        .join(``)}
    </g>
    <rect id="ac-iu-hit" class="ac-hit" x="146" y="136" width="338" height="118"/>
  </g>

  <!-- pipes (insulated) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${sc} ${cc}" stroke="#a69ec9" stroke-width="17"/>
    <path d="${sc} ${cc}" stroke="#f1edff" stroke-width="11"/>
    <path d="${sc} ${cc}" stroke="#d8d1f1" stroke-width="11" stroke-dasharray="2 10"/>
  </g>
  <rect x="637" y="509" width="18" height="22" rx="4" fill="#e0ad4a" stroke="#b07f22" stroke-width="2"/>

  <!-- outdoor unit -->
  <g id="ac-ou">
    <rect x="674" y="550" width="22" height="9" rx="2" fill="#8a90ad"/><rect x="864" y="550" width="22" height="9" rx="2" fill="#8a90ad"/>
    <g id="ac-ou-inside">
      <rect x="664" y="422" width="232" height="126" rx="10" fill="#272a58"/>
      <path d="M857 462 V428 H664" fill="none" stroke="${t ? `#7fb8e0` : `#e0894f`}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="${uc}" fill="none" stroke="${t ? `#e0894f` : `#7fb8e0`}" stroke-width="5.5" stroke-linejoin="round"/>
      <g id="ac-comp"><rect x="838" y="462" width="38" height="80" rx="16" fill="#5d6aa0"/><rect x="843" y="472" width="28" height="9" rx="4.5" fill="#7d89bf"/><rect x="843" y="490" width="28" height="9" rx="4.5" fill="#7d89bf"/></g>
    </g>
    <g class="ac-ou-front">
      <rect x="660" y="418" width="240" height="134" rx="14" fill="#eef0f8" stroke="#aeb4d0" stroke-width="3"/>
      <rect x="826" y="426" width="66" height="118" rx="8" fill="#e3e6f2"/>
      <path d="M836 470 H882 M836 484 H882 M836 498 H882 M836 512 H882" stroke="#c6cbe0" stroke-width="4" stroke-linecap="round"/>
      <circle cx="745" cy="485" r="56" fill="#cfd4e8"/>
    </g>
    <g class="ac-fan-wrap" transform="translate(745 485)"><g id="ac-fan" fill="#8a92b8">
      <path d="M0 0 C10 -18 30 -26 44 -14 C30 -6 14 -2 0 0Z"/>
      <path d="M0 0 C10 -18 30 -26 44 -14 C30 -6 14 -2 0 0Z" transform="rotate(120)"/>
      <path d="M0 0 C10 -18 30 -26 44 -14 C30 -6 14 -2 0 0Z" transform="rotate(240)"/>
      <circle r="9" fill="#6f78a2"/>
    </g></g>
    <g class="ac-grille" fill="none" stroke="#9ba2c5" stroke-width="3">
      <circle cx="745" cy="485" r="54"/><circle cx="745" cy="485" r="38"/><circle cx="745" cy="485" r="22"/>
      <path d="M691 485 H799 M745 431 V539"/>
    </g>
    <circle id="ac-ou-frost" cx="745" cy="485" r="57" fill="url(#ac-frost-g)" opacity="0"/>
    ${t ? `` : `<path d="M662 422 Q676 404 716 410 Q750 400 790 410 Q818 404 836 420 Z" fill="#fff"/>`}
  <rect id="ac-ou-ring" x="650" y="408" width="260" height="154" rx="20" fill="none" stroke="#ffd23f" stroke-width="5" opacity="0"/>
    <circle id="ac-ring-comp" class="ac-ring" cx="857" cy="502" r="50"/>
    <rect id="ac-ou-hit" class="ac-hit" x="650" y="400" width="260" height="164"/>
    <g id="ac-switch">
      <rect x="846" y="378" width="48" height="40" rx="10" fill="#fff" stroke="#aeb4d0" stroke-width="3"/>
      <rect x="857" y="386" width="16" height="25" rx="8" fill="#dfe3f2"/>
      <circle class="ac-knob" cx="865" cy="393" r="7.5" fill="#3ddc84"/>
      <circle class="ac-sw-led" cx="884" cy="389" r="3.5" fill="#3ddc84"/>
      <circle id="ac-ring-switch" class="ac-ring" cx="870" cy="398" r="34"/>
      <rect class="ac-hit" x="822" y="356" width="96" height="74"/>
    </g>
  </g>

  <!-- the path the heat travels, revealed in the fire experiment -->
  <g id="ac-trace-g" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0">
    <path class="ac-trace" d="M470 206 H622 V474 H664" stroke="#ffd23f" stroke-width="26" opacity=".3"/>
    <path class="ac-trace" d="M470 206 H622 V474 H664" stroke="#fff3b0" stroke-width="7"/>
  </g>

  <!-- the outdoor thermometer, which the child can drag -->
  <circle id="ac-target" class="ac-ring" cx="745" cy="485" r="70" stroke-dasharray="10 8"/>
  <g id="ac-out-th" transform="translate(950 452)">
    <g class="ac-th-i">${dc(`ac-out-bulb`, `ac-out-liq`, `ac-out-num`, t ? `35°` : `5°`)}</g>
    <circle class="ac-hit" cx="0" cy="30" r="70"/>
  </g>

  <g id="ac-label-ou" class="ac-label" transform="translate(745 362)"><rect x="-56" y="-22" width="112" height="44" rx="22"/><text y="8"></text></g>
  <g id="ac-label-comp" class="ac-label" transform="translate(857 600)"><rect x="-56" y="-22" width="112" height="44" rx="22"/><text y="8"></text></g>
</svg>`;
};

var hc = `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="ac-th-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a52"/><stop offset="1" stop-color="#3f3994"/></linearGradient>
    <linearGradient id="ac-th-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3c82"/><stop offset="1" stop-color="#6a56a6"/></linearGradient>
    <radialGradient id="ac-th-warm" cx="95" cy="110" r="120" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffae57" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="ac-th-out"><rect x="208" y="0" width="112" height="150"/></clipPath>
  </defs>
  <rect x="200" width="120" height="180" fill="url(#ac-th-sky)"/>
  <circle cx="290" cy="30" r="10" fill="#fff4c9"/><circle cx="295" cy="26" r="9" fill="#1d2463"/>
  <path d="M200 150 Q240 142 270 148 T320 146 V180 H200Z" fill="#e8efff"/>
  <rect x="232" y="112" width="70" height="40" rx="6" fill="#eef0f8" stroke="#aeb4d0" stroke-width="1.5"/>
  <circle cx="254" cy="132" r="14" fill="#cfd4e8"/>
  <g class="ac-th-fan"><path d="M254 132 c3 -6 9 -8 13 -4 c-4 2 -9 3 -13 4Z" fill="#8a92b8"/><path d="M254 132 c3 -6 9 -8 13 -4 c-4 2 -9 3 -13 4Z" fill="#8a92b8" transform="rotate(120 254 132)"/><path d="M254 132 c3 -6 9 -8 13 -4 c-4 2 -9 3 -13 4Z" fill="#8a92b8" transform="rotate(240 254 132)"/></g>
  <circle cx="254" cy="132" r="13" fill="none" stroke="#9ba2c5" stroke-width="1.5"/><circle cx="254" cy="132" r="7" fill="none" stroke="#9ba2c5" stroke-width="1.5"/>
  <rect x="276" y="118" width="20" height="28" rx="3" fill="#e3e6f2"/>
  <path d="M234 113 Q246 106 262 109 Q278 105 290 112 Z" fill="#fff"/>
  <g clip-path="url(#ac-th-out)" fill="#fff">
    <g class="ac-th-snow"><circle cx="222" cy="10" r="2"/><circle cx="262" cy="40" r="1.6"/><circle cx="300" cy="70" r="2"/><circle cx="240" cy="90" r="1.5"/></g>
    <g class="ac-th-snow ac-th-snow-2"><circle cx="246" cy="0" r="1.6"/><circle cx="284" cy="30" r="2"/><circle cx="314" cy="60" r="1.5"/><circle cx="228" cy="62" r="2"/></g>
  </g>
  <rect width="204" height="180" fill="url(#ac-th-wall)"/>
  <rect width="204" height="180" fill="url(#ac-th-warm)"/>
  <rect y="154" width="204" height="26" fill="#7b5442"/><rect y="150" width="204" height="5" fill="#3a2d68"/>
  <ellipse cx="88" cy="166" rx="66" ry="8" fill="#ff6b9a" opacity=".45"/>
  <rect x="200" width="10" height="180" fill="#d9c5b0"/>
  <path d="M168 42 H222 V120 H232 M168 50 H214 V140 H232" fill="none" stroke="#f1edff" stroke-width="4" stroke-linejoin="round"/>
  <rect x="36" y="22" width="134" height="40" rx="11" fill="#fbfaff"/>
  <path d="M40 52 H166 Q164 62 156 62 H50 Q42 62 40 52Z" fill="#e6e2f5"/>
  <rect x="140" y="32" width="20" height="10" rx="3" fill="#2b2f5c"/><circle cx="146" cy="37" r="2.4" fill="#ffb627"/>
  <g fill="none" stroke="#ffb36b" stroke-width="4" stroke-linecap="round">
    <path class="ac-th-wind" d="M70 70 q-8 10 0 20 q8 10 0 20"/>
    <path class="ac-th-wind ac-th-wind-2" d="M104 70 q-8 10 0 20 q8 10 0 20"/>
    <path class="ac-th-wind" d="M138 70 q-8 10 0 20 q8 10 0 20" style="animation-delay:-.6s"/>
  </g>
  ${ds.replace(`<svg viewBox="0 0 120 132" aria-hidden="true">`, `<svg x="56" y="92" width="62" height="68" viewBox="0 0 120 132">`).replaceAll(`owl-eye-`, `ac-th-eye-`)}
</svg>`;

var gc = [
  [857, 540],
  [857, 462],
  [857, 428],
  [632, 428],
  [632, 192],
  [470, 192],
  [455, 192],
  [455, 166],
  [190, 166],
  [190, 184],
  [440, 184],
  [440, 202],
  [190, 202],
  [190, 220],
  [455, 220],
  [470, 220],
  [612, 220],
  [612, 520],
  [636, 520],
  [656, 520],
  [680, 520],
  [680, 448],
  [705, 448],
  [705, 530],
  [730, 530],
  [730, 448],
  [755, 448],
  [755, 530],
  [780, 530],
  [780, 448],
  [805, 448],
  [805, 540],
];

var _c = [
  { from: 0, to: 1, name: `comp`, t: (e) => 0.18 + 0.82 * e },
  { from: 1, to: 6, name: `hot`, t: () => 1 },
  { from: 6, to: 14, name: `in`, t: (e) => 1 - 0.5 * e },
  { from: 14, to: 18, name: `back`, t: () => 0.5 },
  { from: 18, to: 19, name: `valve`, t: (e) => 0.5 - 0.5 * e },
  { from: 19, to: 31, name: `out`, t: (e) => 0.18 * e },
  { from: 31, to: 32, name: `ret`, t: () => 0.18 },
];

var el = {
  comp: (e) => 1 - 0.75 * e,
  hot: () => 0.22,
  in: (e) => 0.22 * (1 - e),
  back: () => 0,
  valve: (e) => 0.5 * e,
  out: (e) => 0.5 + 0.5 * e,
  ret: () => 1,
};

var tl = [];

var nl = [0];

for (let e = 0; e < gc.length; e++) {
  let t = gc[e],
    n = gc[(e + 1) % gc.length];
  (tl.push(Math.hypot(n[0] - t[0], n[1] - t[1])), nl.push(nl[e] + tl[e]));
}

var rl = nl[gc.length];

var il = (e) => {
  let t = _c.find((t) => t.name === e);
  return [nl[t.from], nl[t.to]];
};

function al(e, t = !1) {
  e = ((e % rl) + rl) % rl;
  let n = 0;
  for (; n < gc.length - 1 && nl[n + 1] <= e; ) n++;
  let r = gc[n],
    i = gc[(n + 1) % gc.length],
    a = tl[n] ? (e - nl[n]) / tl[n] : 0,
    o = _c.find((e) => n >= e.from && n < e.to),
    s = (e - nl[o.from]) / (nl[o.to] - nl[o.from]);
  return {
    p: [r[0] + (i[0] - r[0]) * a, r[1] + (i[1] - r[1]) * a],
    t: (t ? el[o.name] : o.t)(s),
  };
}

var ol = [110, 205, 255];

var sl = [255, 236, 175];

var cl = [255, 86, 58];

function ll(e, t = 1) {
  let [n, r, i] = e < 0.5 ? [ol, sl, e / 0.5] : [sl, cl, (e - 0.5) / 0.5],
    a = n.map((e, t) => Math.round(e + (r[t] - e) * i));
  return `rgba(${a[0]},${a[1]},${a[2]},${t})`;
}

function ul(e, t, n = {}) {
  let r = n.season === `summer`,
    i = r ? 26 : 22,
    a = r ? 33 : 12;
  (e.classList.toggle(`ac-summer`, r),
    e.classList.add(`ac-stage`),
    e.parentElement?.classList.add(`bleed`));
  let o = P(`div`, { class: `ac-scene`, html: mc(n.season ?? `winter`) }),
    s = o.querySelector(`svg`),
    c = P(`canvas`, { class: `ac-fx` });
  (o.append(c), e.prepend(o));
  let l = c.getContext(`2d`),
    u = (e) => s.querySelector(e),
    d = {
      all: [40, 0, 930, 640],
      in: [110, 110, 500, 530],
      out: [590, 300, 410, 340],
    },
    f = `all`,
    p = !1,
    m = [0, 0, 1e3, 640],
    h = 0,
    g = 0,
    _ = 1,
    v = 0,
    y = 0,
    b = 1,
    x = () => {
      (s.setAttribute(`viewBox`, m.map((e) => e.toFixed(1)).join(` `)),
        (_ = Math.min(h / m[2], g / m[3])),
        (v = (h - m[2] * _) / 2 - m[0] * _),
        (y = g - m[3] * _ - m[1] * _));
    },
    S = () => {
      let t = e.getBoundingClientRect();
      ((h = t.width),
        (g = t.height),
        (p = h / g < 0.9),
        (m = p ? [...d[f]] : [0, 0, 1e3, 640]),
        (b = Math.min(2, window.devicePixelRatio || 1)),
        (c.width = Math.round(h * b)));
      let n =
        (e.parentElement?.getBoundingClientRect().bottom ?? t.bottom) - t.top;
      ((c.style.height = `${n}px`), (c.height = Math.round(n * b)), x());
    },
    C = new ResizeObserver(S);
  (C.observe(e), t.add(() => C.disconnect()), S());
  let w = 0,
    T = async (e) => {
      if (((f = e), !p)) return;
      let n = [...m],
        r = d[e],
        i = ++w;
      await t.tween(900, (e) => {
        if (i !== w) return;
        let t = en(e);
        ((m = n.map((e, n) => e + (r[n] - e) * t)), x());
      });
    },
    E = (t) => {
      let n = e.getBoundingClientRect();
      return [(t.clientX - n.left - v) / _, (t.clientY - n.top - y) / _];
    },
    D = {
      svg: s,
      q: u,
      power: n.power ?? !0,
      outdoor: !0,
      room: n.room ?? i,
      roomRate: 1,
      flow: 0,
      under: null,
      draw: null,
    },
    O = !1,
    k = +!!D.power,
    A = 1,
    j = 0,
    ee = 0,
    te = 0,
    M = {
      fan: u(`#ac-fan`),
      slats: u(`#ac-slats`),
      glow: u(`#ac-glow`),
      chill: u(`#ac-chill`),
      winFrost: u(`#ac-frost`),
      roomNum: u(`#ac-room-num`),
      roomLiq: u(`#ac-room-liq`),
      ouFrost: u(`#ac-ou-frost`),
      comp: u(`#ac-comp`),
    };
  M.slats.innerHTML = Array.from(
    { length: 22 },
    (e, t) => `<path d="M${200 + t * 11} 226 V235"/>`,
  ).join(``);
  let ne = (e, t, n) => {
    let i = 8 + F(n / (r ? 50 : 30), 0, 1) * 82;
    (e.setAttribute(`y`, String(92 - i)),
      e.setAttribute(`height`, String(i)),
      (t.textContent = `${Math.round(n)}°`));
  };
  ((D.setPower = (e) => {
    ((D.power = e), s.classList.toggle(`ac-on`, e));
  }),
    (D.setOutdoor = (e) => {
      ((D.outdoor = e), s.classList.toggle(`ac-ou-off`, !e));
    }),
    (D.setCut = (e) => {
      ((O = e), s.classList.toggle(`ac-cut`, e));
    }),
    (D.label = (e, t) => {
      let n = u(`#ac-label-${e}`);
      if (t) {
        let e = n.querySelector(`text`);
        e.textContent = t;
        let r = 40 + e.getComputedTextLength(),
          i = n.querySelector(`rect`);
        (i.setAttribute(`x`, String(-r / 2)),
          i.setAttribute(`width`, String(r)));
      }
      n.classList.toggle(`show`, !!t);
    }),
    (D.hint = (e) => {
      for (let t of [`remote`, `switch`, `comp`, `drag`])
        s.classList.toggle(`ac-need-${t}`, t === e);
    }),
    (D.toVB = E),
    (D.focus = T),
    D.setPower(D.power),
    D.setOutdoor(!0),
    (D.trace = async () => {
      let e = [...s.querySelectorAll(`.ac-trace`)],
        n = e[1].getTotalLength();
      for (let t of e)
        ((t.style.strokeDasharray = `${n}`),
          (t.style.strokeDashoffset = `${n}`));
      (u(`#ac-trace-g`).setAttribute(`opacity`, `1`),
        W.sparkle(),
        await t.tween(2200, (t) => {
          for (let r of e) r.style.strokeDashoffset = `${n * (1 - en(t))}`;
        }),
        s.classList.add(`ac-hl-ou`));
    }));
  let re = u(`#ac-out-th`),
    ie = [950, 452],
    ae = [745, 470],
    oe = () => re.setAttribute(`transform`, `translate(${ie[0]} ${ie[1]})`);
  ((D.dragThermo = () =>
    new Promise((e) => {
      let n = null,
        r = [0, 0],
        i = 0,
        a = !1,
        o = () => Math.hypot(ie[0] - ae[0], ie[1] - ae[1]) < 110,
        c = async () => {
          a = !0;
          let [n, r] = ie;
          (W.pop(),
            await t.tween(420, (e) => {
              let t = en(e);
              ((ie[0] = n + (ae[0] - n) * t),
                (ie[1] = r + (ae[1] - r) * t),
                oe());
            }),
            e());
        },
        l = (e) => {
          if (a) return;
          (e.preventDefault(), re.setPointerCapture(e.pointerId));
          let t = E(e);
          ((n = t),
            (r = [t[0] - ie[0], t[1] - ie[1]]),
            (i = 0),
            s.classList.add(`ac-dragging`),
            W.tap());
        },
        u = (e) => {
          if (!n || a) return;
          let t = E(e);
          ((i = Math.max(i, Math.hypot(t[0] - n[0], t[1] - n[1]))),
            (ie[0] = F(t[0] - r[0], m[0] + 30, m[0] + m[2] - 30)),
            (ie[1] = F(t[1] - r[1], 140, 520)),
            oe());
        },
        d = () => {
          n &&
            !a &&
            ((n = null), s.classList.remove(`ac-dragging`), i < 12 || o()) &&
            c();
        };
      (re.addEventListener(`pointerdown`, l),
        re.addEventListener(`pointermove`, u),
        re.addEventListener(`pointerup`, d),
        re.addEventListener(`pointercancel`, d),
        t.add(() => {
          (re.removeEventListener(`pointerdown`, l),
            re.removeEventListener(`pointermove`, u),
            re.removeEventListener(`pointerup`, d),
            re.removeEventListener(`pointercancel`, d));
        }));
    })),
    (D.measure = async (e, n) => {
      let r = u(`#ac-out-liq`),
        i = u(`#ac-out-num`);
      (await t.tween(2400, (t) => {
        let a = en(t);
        (ne(r, i, e + (n - e) * a), (te = a));
      }),
        W.sparkle());
    }),
    (D.squeeze = () => {
      ((D.flow = Math.min(520, D.flow + 150)),
        M.comp.classList.remove(`sq`),
        M.comp.getBoundingClientRect(),
        M.comp.classList.add(`sq`),
        W.squeeze());
    }));
  let se = [],
    ce = [],
    le = [],
    ue = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2.5,
      v: 28 + Math.random() * 30,
      ph: Math.random() * 6.28,
    })),
    de = 0,
    fe = 0,
    pe = 0,
    me = 0,
    he = -1,
    ge = null,
    _e = null,
    [et, tt] = il(`out`),
    [nt, rt] = il(`in`);
  return (
    t.loop((e, t) => {
      let n = D.power && D.outdoor;
      ((A += (+!!D.outdoor - A) * Math.min(1, t * 1.6)),
        (j = (j + A * 640 * t) % 360),
        M.fan.setAttribute(`transform`, `rotate(${j.toFixed(1)})`),
        D.power &&
          ((ee = (ee + t * 60) % 11),
          M.slats.setAttribute(`transform`, `translate(${ee.toFixed(1)} 0)`)),
        O && (D.flow = Math.max(60, D.flow - D.flow * t * 0.45)));
      let o = D.power ? (O ? F(0.35 + D.flow / 360, 0, 1) : +!!n) : 0;
      k += (o - k) * Math.min(1, t * 1.3);
      let u = n ? i : a,
        d = (n ? 0.75 : 0.55) * D.roomRate;
      ((D.room += F(u - D.room, -d * t, d * t)),
        Math.round(D.room) !== he &&
          ((he = Math.round(D.room)), ne(M.roomLiq, M.roomNum, D.room)));
      let f = F(r ? (D.room - 26.5) / 5.5 : (D.room - 13) / 8, 0, 1);
      (M.glow.setAttribute(`opacity`, (r ? f * 0.5 : f).toFixed(3)),
        M.chill.setAttribute(`opacity`, ((1 - f) * (r ? 1 : 0.1)).toFixed(3)),
        M.winFrost.setAttribute(
          `opacity`,
          F((18 - D.room) / 5, 0, 1).toFixed(3),
        ),
        M.ouFrost.setAttribute(`opacity`, (te * 0.9).toFixed(3)));
      let p = r ? D.room > 30 : D.room < 16,
        m = r ? D.room < 28 : D.room >= 19;
      if (
        (p !== ge && s.classList.toggle(r ? `ac-hot` : `ac-cold`, (ge = p)),
        m !== _e && s.classList.toggle(`ac-warm`, (_e = m)),
        D.power)
      )
        for (fe += t * 9; fe > 1; )
          (fe--,
            se.push({
              x: 200 + Math.random() * 240,
              y: 250,
              vx: -16 - Math.random() * 30,
              vy: 52 + Math.random() * 22,
              age: 0,
              life: 3.2 + Math.random() * 1.2,
              ph: Math.random() * 6.28,
            }));
      for (pe += t * 7 * A; pe > 1; ) {
        pe--;
        let e = (Math.random() - 0.5) * Math.PI * 1.3;
        ce.push({
          x: 745 + Math.cos(e) * 46,
          y: 485 + Math.sin(e) * 46,
          vx: Math.cos(e) * 46 + 34,
          vy: Math.sin(e) * 36 - 4,
          age: 0,
          life: 2 + Math.random() * 0.8,
          ph: Math.random() * 6.28,
        });
      }
      if (O)
        for (
          de += (r ? -1 : 1) * D.flow * t,
            r || (me += t * Math.max(2.4, D.flow / 40));
          me > 1;

        ) {
          me--;
          let e = Math.random() * Math.PI * 2,
            t = 150 + Math.random() * 90,
            n = [760 + Math.cos(e) * t, 470 + Math.sin(e) * t * 0.75],
            r = al(et + Math.random() * (tt - et)).p,
            i = al(nt + Math.random() * (rt - nt)).p,
            a = i[0] - 40 - Math.random() * 80,
            o = i[1] + 160 + Math.random() * 120;
          (le.push({
            x0: n[0],
            y0: n[1],
            x1: r[0],
            y1: r[1],
            age: 0,
            life: 1.3,
            kind: `out`,
          }),
            le.push({
              x0: i[0],
              y0: i[1],
              x1: a,
              y1: o,
              age: 0,
              life: 2.2,
              kind: `in`,
            }));
        }
      (l.setTransform(1, 0, 0, 1, 0, 0),
        l.clearRect(0, 0, c.width, c.height),
        l.setTransform(b * _, 0, 0, b * _, b * v, b * y));
      let g = -v / _,
        x = (h - v) / _,
        S = -y / _;
      l.fillStyle = `#fff`;
      for (let n of r ? [] : ue) {
        ((n.y += (n.v * t) / Math.max(1, 552 - S)),
          n.y > 1 && ((n.y = 0), (n.x = Math.random())));
        let r = 606 + n.x * (x - 606) + Math.sin(e * 0.8 + n.ph) * 8,
          i = S + n.y * (552 - S);
        ((l.globalAlpha = 0.85),
          l.beginPath(),
          l.arc(r, i, n.r, 0, Math.PI * 2),
          l.fill());
      }
      l.globalAlpha = 1;
      for (let n = ce.length - 1; n >= 0; n--) {
        let i = ce[n];
        if (((i.age += t), i.age > i.life)) {
          ce.splice(n, 1);
          continue;
        }
        ((i.x += i.vx * t), (i.y += i.vy * t));
        let a = Math.sin((i.age / i.life) * Math.PI) * 0.6;
        (fl(
          l,
          i,
          e,
          0.5,
          r ? 5 : 4,
          r ? dl([255, 255, 255], [255, 120, 40], te) : [200, 236, 255],
          a,
        ),
          !r &&
            te > 0.3 &&
            n % 3 == 0 &&
            ((l.fillStyle = `rgba(255,255,255,${a})`),
            pl(l, i.x, i.y - 8, 4.5)));
      }
      (l.save(),
        l.beginPath(),
        l.rect(g - 10, S - 10, 560 - g + 10, 556 - S + 10),
        l.clip());
      let C = r
        ? dl([255, 226, 200], [214, 244, 255], k)
        : dl([200, 230, 255], [255, 168, 88], k);
      for (let n = se.length - 1; n >= 0; n--) {
        let i = se[n];
        if (((i.age += D.power ? t : t * 3), i.age > i.life)) {
          se.splice(n, 1);
          continue;
        }
        ((i.x += i.vx * t), (i.y += i.vy * t));
        let a =
          Math.sin((i.age / i.life) * Math.PI) * (0.4 + k * (r ? 0.4 : 0.25));
        fl(l, i, e, 0.85, 5 + k * 2, C, a);
      }
      if ((l.restore(), D.under?.(l, e, t), O)) {
        ((l.lineWidth = 5),
          (l.strokeStyle = `rgba(40,30,70,.55)`),
          (l.lineJoin = `round`),
          l.beginPath(),
          gc.forEach(([e, t], n) => (n ? l.lineTo(e, t) : l.moveTo(e, t))),
          l.closePath(),
          l.stroke());
        for (let e = 0; e < rl; e += 52) {
          let { p: t, t: n } = al(e + de, r);
          ((l.fillStyle = ll(n, 0.35)),
            l.beginPath(),
            l.arc(t[0], t[1], 11, 0, Math.PI * 2),
            l.fill(),
            (l.fillStyle = ll(n)),
            l.beginPath(),
            l.arc(t[0], t[1], 6.5, 0, Math.PI * 2),
            l.fill());
        }
        for (let e = le.length - 1; e >= 0; e--) {
          let n = le[e];
          if (((n.age += t), n.age > n.life)) {
            le.splice(e, 1);
            continue;
          }
          let r = n.age / n.life,
            i = n.kind === `out` ? en(r) : r,
            a =
              n.x0 +
              (n.x1 - n.x0) * i +
              (n.kind === `in` ? Math.sin(r * 9 + e) * 6 : 0),
            o = n.y0 + (n.y1 - n.y0) * i,
            s =
              n.kind === `out`
                ? Math.min(1, r * 4) * (r > 0.9 ? (1 - r) * 10 : 1)
                : Math.sin(r * Math.PI);
          ((l.fillStyle = `rgba(255,150,60,${s * 0.32})`),
            l.beginPath(),
            l.arc(a, o, 13, 0, Math.PI * 2),
            l.fill(),
            (l.fillStyle = `rgba(255,196,96,${s})`),
            l.beginPath(),
            l.arc(a, o, 6.5, 0, Math.PI * 2),
            l.fill());
        }
      }
      D.draw?.(l, e, t);
    }),
    D
  );
}

var dl = (e, t, n) => e.map((e, r) => Math.round(e + (t[r] - e) * n));

function fl(e, t, n, r, i, a, o) {
  let s = t.x - t.vx * r,
    c = t.y - t.vy * r,
    l = Math.hypot(t.vx, t.vy) || 1,
    u = Math.sin(t.ph + n * 1.6) * 10,
    d = (t.x + s) / 2 + (-t.vy / l) * u,
    f = (t.y + c) / 2 + (t.vx / l) * u,
    p = e.createLinearGradient(s, c, t.x, t.y);
  (p.addColorStop(0, `rgba(${a[0]},${a[1]},${a[2]},0)`),
    p.addColorStop(1, `rgba(${a[0]},${a[1]},${a[2]},${o})`),
    (e.strokeStyle = p),
    (e.lineWidth = i),
    (e.lineCap = `round`),
    e.beginPath(),
    e.moveTo(s, c),
    e.quadraticCurveTo(d, f, t.x, t.y),
    e.stroke());
}

function pl(e, t, n, r) {
  (e.beginPath(),
    e.moveTo(t, n - r),
    e.quadraticCurveTo(t, n, t + r, n),
    e.quadraticCurveTo(t, n, t, n + r),
    e.quadraticCurveTo(t, n, t - r, n),
    e.quadraticCurveTo(t, n, t, n - r),
    e.fill());
}

function ml(e, t, n) {
  let r = !1,
    i = e.q(`#ac-remote`),
    a = () => {
      ((r = !0),
        e.hint(null),
        e.setPower(!e.power),
        W.beep(),
        i.classList.remove(`press`),
        i.getBoundingClientRect(),
        i.classList.add(`press`));
    };
  i.addEventListener(`pointerdown`, a);
  let o = e.q(`#ac-cat-hit`),
    s = e.q(`.ac-cat-hop`),
    c = () => {
      (s.classList.remove(`hop`),
        s.getBoundingClientRect(),
        s.classList.add(`hop`),
        W.meow());
    };
  (o.addEventListener(`pointerdown`, c),
    t.add(() => {
      (i.removeEventListener(`pointerdown`, a),
        o.removeEventListener(`pointerdown`, c));
    }),
    n &&
      (e.hint(`remote`),
      t.wait(7e3).then(() => {
        !r && !e.power && a();
      })));
}

function hl(e, t, n, r) {
  return new Promise((i) => {
    let a = t,
      o = () => {
        a <= 0 || (a--, r(a), a || i());
      };
    (e.addEventListener(`pointerdown`, o),
      n.add(() => e.removeEventListener(`pointerdown`, o)));
  });
}

export { hc, ul, ml, hl, il, rl, al, dl, fl };
