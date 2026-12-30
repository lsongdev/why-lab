// Reorganized from the original local reference build; see source/README.md.

function P(e, t = {}, ...n) {
  let r = document.createElement(e);
  for (let [e, n] of Object.entries(t))
    n != null &&
      n !== !1 &&
      (e === `class`
        ? (r.className = String(n))
        : e === `html`
          ? (r.innerHTML = String(n))
          : e === `style` && typeof n == `object`
            ? Object.assign(r.style, n)
            : e.startsWith(`on`) && typeof n == `function`
              ? r.addEventListener(e.slice(2).toLowerCase(), n)
              : r.setAttribute(e, String(n)));
  for (let e of n) e != null && e !== !1 && r.append(e);
  return r;
}

var F = (e, t, n) => Math.max(t, Math.min(n, e));

var en = (e) => (e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2);

export { P as element, en as easeInOut, F as clamp };
