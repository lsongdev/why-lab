// Reorganized from the original local reference build; see source/README.md.
import { element as P } from "./dom.js";
import { ea } from "../locales/index.js";

var of = Math.PI * 2;

var J = (e, t, n, r, i, a) => {
  ((e.fillStyle = a), e.beginPath(), e.ellipse(t, n, r, i, 0, 0, of), e.fill());
};

function sf(e, t, n, r) {
  ((e.strokeStyle = e.fillStyle = `#1c2250`),
    (e.lineCap = `round`),
    (e.lineWidth = r * 0.42));
  let i = t === `awake` && n % 3.7 < 0.13;
  if ((e.beginPath(), t === `sleep` || i))
    e.arc(0, -r * 0.2, r * 0.9, 0.25, Math.PI - 0.25);
  else if (t === `happy`) e.arc(0, r * 0.5, r * 0.9, Math.PI + 0.3, -0.3);
  else if (t === `dizzy`)
    for (let t = 0; t < 11; t += 0.4)
      e.lineTo(
        Math.cos(t + n * 5) * t * r * 0.1,
        Math.sin(t + n * 5) * t * r * 0.1,
      );
  else {
    (J(e, 0, 0, r, r * 1.25, `#1c2250`),
      J(e, r * 0.32, -r * 0.45, r * 0.4, r * 0.44, `#fff`),
      J(e, -r * 0.35, r * 0.45, r * 0.2, r * 0.2, `#fff`));
    return;
  }
  e.stroke();
}

function cf(e, t, n) {
  ((e.strokeStyle = `#1c2250`),
    (e.lineCap = `round`),
    (e.lineWidth = n * 0.36),
    t === `wow` || t === `dizzy`
      ? J(e, 0, n * 0.5, n * 0.6, n * 0.8, `#7d2346`)
      : t === `sleep`
        ? J(e, 0, n * 0.4, n * 0.34, n * 0.34, `#1c2250`)
        : (e.beginPath(),
          e.arc(0, 0, n, 0.15, Math.PI - 0.15),
          t === `happy` && (e.closePath(), (e.fillStyle = `#7d2346`), e.fill()),
          e.stroke()));
}

function lf(e, t, n, r, i, a) {
  for (let o of [-1, 1])
    (J(
      e,
      t + o * r * 1.55,
      n + r * 0.62,
      r * 0.36,
      r * 0.24,
      `rgba(255,90,130,.5)`,
    ),
      e.save(),
      e.translate(t + o * r, n),
      sf(e, i, a, r * 0.34),
      e.restore());
  (e.save(), e.translate(t, n + r * 0.5), cf(e, i, r * 0.42), e.restore());
}

var uf = (e, t, n) => {
  ((e.font = `${n}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`),
    (e.textAlign = `center`),
    (e.textBaseline = `alphabetic`),
    (e.fillStyle = `#000`),
    e.fillText(t, 0, 0));
};

function df(e, t) {
  let { stage: n, scope: r } = e;
  (n.parentElement?.classList.add(`bleed`), n.classList.add(`cv-stage`));
  let i = P(`canvas`, { class: `cv-canvas` });
  n.prepend(i);
  let a = i.getContext(`2d`),
    o = { g: a, canvas: i, w: 1, h: 1, sh: 1, t: performance.now() / 1e3 },
    s = 1,
    c = () => {
      let e = n.getBoundingClientRect();
      ((o.w = e.width),
        (o.sh = e.height),
        (o.h =
          (n.parentElement?.getBoundingClientRect().bottom ?? e.bottom) -
          e.top),
        (s = Math.min(2, devicePixelRatio || 1)),
        (i.style.height = `${o.h}px`),
        (i.width = Math.round(o.w * s)),
        (i.height = Math.round(o.h * s)));
    },
    l = new ResizeObserver(c);
  return (
    l.observe(n),
    r.add(() => l.disconnect()),
    c(),
    r.loop((e, n) => {
      ((o.t = e),
        a.setTransform(s, 0, 0, s, 0, 0),
        (a.globalAlpha = 1),
        t(o, n));
    }),
    o
  );
}

function ff(e, t) {
  let n = null,
    r = (t) => {
      let n = e.canvas.getBoundingClientRect();
      return { x: t.clientX - n.left, y: t.clientY - n.top };
    };
  (e.canvas.addEventListener(`pointerdown`, (i) => {
    (e.canvas.setPointerCapture?.(i.pointerId),
      (n = { ...r(i), dx: 0, dy: 0, far: 0 }),
      t.down?.(n));
  }),
    e.canvas.addEventListener(`pointermove`, (e) => {
      if (!n) return;
      let i = r(e);
      ((n = {
        ...i,
        dx: i.x - n.x,
        dy: i.y - n.y,
        far: n.far + Math.hypot(i.x - n.x, i.y - n.y),
      }),
        t.move?.(n));
    }));
  let i = () => {
    (n && t.up?.(n), (n = null));
  };
  (e.canvas.addEventListener(`pointerup`, i),
    e.canvas.addEventListener(`pointercancel`, i));
}

function pf(e, t, n, r = 1) {
  let i = (e.t % 1.7) / 1.7,
    a = Math.min(1, i / 0.6),
    o = a * a * (3 - 2 * a);
  (e.g.save(),
    (e.g.globalAlpha = r * Math.min(1, i * 8) * Math.min(1, (1 - i) * 5)),
    e.g.translate(t[0] + (n[0] - t[0]) * o + 6, t[1] + (n[1] - t[1]) * o + 46),
    uf(e.g, `👆`, 48),
    e.g.restore());
}

function mf(e, t, n, r, i = 20, a = `#fff`, o = `#2e2470`) {
  ((e.font = `${i}px ${ea()}`),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`));
  let s = e.measureText(t).width + i * 1.3;
  ((e.fillStyle = a),
    e.beginPath(),
    e.roundRect(n - s / 2, r - i * 0.9, s, i * 1.8, i * 0.9),
    e.fill(),
    (e.fillStyle = o),
    e.fillText(t, n, r + i * 0.06));
}

var hf = (e, t, n) => e + (t - e) * n;

var Y = (e, t, n) => {
  let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
  return r * r * (3 - 2 * r);
};

function X() {
  let e;
  return { wait: new Promise((t) => (e = t)), done: e };
}

function gf(e, t, n, r, i, a, o) {
  let s = Math.cos(n) * r;
  return {
    p: [e[0] - Math.sin(t) * s, e[1] + Math.sin(n) * r, e[2] - Math.cos(t) * s],
    yaw: t,
    pitch: n,
    f: i,
    cx: a,
    cy: o,
  };
}

function Z(e, [t, n, r]) {
  let i = t - e.p[0],
    a = n - e.p[1],
    o = r - e.p[2],
    s = i * Math.cos(e.yaw) - o * Math.sin(e.yaw),
    c = i * Math.sin(e.yaw) + o * Math.cos(e.yaw),
    l = c * Math.cos(e.pitch) - a * Math.sin(e.pitch),
    u = e.f / Math.max(0.05, l);
  return [
    e.cx + s * u,
    e.cy - (a * Math.cos(e.pitch) + c * Math.sin(e.pitch)) * u,
    l,
    u,
  ];
}

export {
  Z,
  J as fillEllipse,
  sf,
  cf,
  uf,
  X,
  df as mountCanvas,
  gf,
  ff,
  hf,
  Y,
  pf,
  lf,
  mf,
};
