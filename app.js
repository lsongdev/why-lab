// Reorganized from the original local reference build; see README.md.
import {
  lessonIds as fi,
  lessonPath as si,
  localizedPath as oi,
  lessonText as _i,
  hi,
  currentLanguage as mi,
  linkForLanguage as gi,
  uiText as H,
  historyState as ci,
  parseRoute as ai,
  routePath,
} from "./locales/index.js";
import { i18n as N } from "./vendor/i18next.js";
import { _s, ec } from "./components/layout.js";
import { element as P } from "./engine/dom.js";
import { lessons as ev } from "./lessons/registry.js";
import { LessonPlayer as ic } from "./engine/scene.js";
import { prepareSpeech } from "./audio/speech.js";
import "./vendor/module-preload.js";

var tv = new URL("./", import.meta.url).href;
const root = document.documentElement;
const standalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
if (standalone) root.dataset.standalone = "true";
if (navigator.standalone === true || (standalone && /iPhone|iPad|iPod/.test(navigator.userAgent))) {
  root.dataset.iosStandalone = "true";
}

[...fi.map(si)];

var nv = (e) => [
  { hreflang: `en`, href: tv + "#" + oi(e, `en`) },
  { hreflang: `zh`, href: tv + "#" + oi(e, `zh`) },
  { hreflang: `x-default`, href: tv + "#" + oi(e, `en`) },
];

function rv(e, t) {
  let n = N.getFixedT(t, `ui`),
    r = fi.find((t) => si(t) === e),
    i = r && _i(r, t),
    a = i
      ? `${i.question} · Why Lab`
      : n(e === `/about` ? `aboutTitle` : `siteTitle`),
    o = i
      ? i.intro.join(t === `zh` ? `` : ` `)
      : n(e === `/about` ? `aboutDescription` : `siteDescription`),
    s = tv + "#" + oi(e, t),
    c = [
      [`meta`, { name: `description`, content: o }],
      [`link`, { rel: `canonical`, href: s }],
      ...nv(e).map((e) => [`link`, { rel: `alternate`, ...e }]),
      [`meta`, { property: `og:type`, content: `website` }],
      [`meta`, { property: `og:site_name`, content: `Why Lab` }],
      [`meta`, { property: `og:title`, content: a }],
      [`meta`, { property: `og:description`, content: o }],
      [`meta`, { property: `og:url`, content: s }],
    ];
  return { lang: hi(t), title: a, tags: c };
}

function iv(e, t) {
  let n = rv(e, t);
  const home = e === "/" || e === "/about";
  root.dataset.view = home ? "home" : "lesson";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", home ? "#fff1df" : "#0b1033");
  ((document.documentElement.lang = n.lang),
    (document.title = n.title),
    document.head.querySelectorAll(`[data-page]`).forEach((e) => e.remove()));
  for (let [e, t] of n.tags) {
    let n = document.createElement(e);
    for (let [e, r] of Object.entries({ ...t, "data-page": `` }))
      n.setAttribute(e, r);
    document.head.append(n);
  }
}

var av = (e) => {
  let t = new Date(e + `T00:00:00`);
  return mi() === `zh`
    ? `${t.getMonth() + 1}月${t.getDate()}日`
    : t.toLocaleDateString(`en-US`, { month: `long`, day: `numeric` });
};

function ov(e, t) {
  // The featured first lesson is likely to be opened while the child browses.
  if (t.length) prepareSpeech(_i(t[0].id).intro[0]);
  return _s(
    e,
    `home`,
    t.length
      ? P(
          `div`,
          { class: `ep-grid` },
          ...t.map((e) =>
            P(
              `a`,
              { class: `ep-card`, href: gi(si(e.id)), onPointerdown: () => prepareSpeech(_i(e.id).intro[0]) },
              P(`div`, { class: `ep-thumb`, html: e.thumb }),
              P(
                `div`,
                { class: `ep-meta` },
                P(`div`, { class: `ep-q` }, _i(e.id).question),
                P(`div`, { class: `ep-date` }, av(e.date)),
              ),
            ),
          ),
        )
      : P(`p`, {}, H(`empty`)),
  );
}

var sv = document.getElementById(`app`);

var cv = null;

function lv(e) {
  const hash = e.startsWith("#") ? e : "#" + e;
  if (hash !== location.hash) location.hash = hash;
}

function uv() {
  let e = ai(routePath()).lang;
  (e === mi() ? dv() : N.changeLanguage(e), window.scrollTo(0, 0));
}

function dv() {
  (cv?.destroy(), (sv.innerHTML = ``));
  let { path: e } = ai(routePath()),
    t = ev.find((t) => si(t.id) === e),
    n = t || e === `/about` ? e : `/`;
  (n !== e && history.replaceState(ci, ``, gi(`/`)),
    iv(n, mi()),
    (cv = t
      ? new ic(sv, t, () => lv(gi(`/`)))
      : n === `/about`
        ? ec(sv, ev[0])
        : ov(sv, ev)));
}

N.on("languageChanged", e => {
  const route = ai(routePath());
  if (route.lang !== e) history.pushState(ci, "", "#" + oi(route.path, e));
  const scroll = sv.firstElementChild?.scrollTop ?? 0;
  dv();
  if (sv.firstElementChild) sv.firstElementChild.scrollTop = scroll;
  sv.querySelector(`[data-lang="${e}"]`)?.focus({preventScroll: true});
});
window.addEventListener("hashchange", uv);
history.replaceState(ci, "", "#" + oi(ai(routePath()).path, mi()));
uv();

// Installable/offline enhancement; LAN HTTP on iPhone still supports the
// system Add to Home Screen action, but Service Workers require HTTPS.
if (isSecureContext && "serviceWorker" in navigator) {
  navigator.serviceWorker.register(new URL("./sw.js", import.meta.url)).catch(error => console.warn("Service worker:",error));
}
