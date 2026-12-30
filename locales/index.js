// Reorganized from the original local reference build; see README.md.
import { i18n as N } from "../vendor/i18next.js";
import { ri, ii } from "./ui.js";
import { ti, ni } from "./stars.js";
import { lr, ur } from "./ac-warm.js";
import { dr, fr } from "./ac-cold.js";
import { hr, gr } from "./earth.js";
import { pr, mr } from "./bike.js";
import { _r, ei } from "./fan.js";
import { LanguageDetector as cr } from "../vendor/language-detector.js";

var I = N.getFixedT(null, `why-ac-blows-warm`);

var L = N.getFixedT(null, `why-ac-blows-cold`);

var R = N.getFixedT(null, `why-bike-balances`);

var z = N.getFixedT(null, `why-earth-spins`);

var B = N.getFixedT(null, `why-fan-spins`);

var V = N.getFixedT(null, `why-stars-twinkle`);

var H = N.getFixedT(null, `ui`);

function ai(e) {
  let [, t, n] = e.match(/^(\/zh(?=\/|$))?(.*)$/);
  return { lang: t ? `zh` : `en`, path: n.replace(/\/+$/, ``) || `/` };
}

export function routePath() {
  const hash = location.hash;
  return hash.startsWith("#/") ? hash.slice(1) : "/";
}

var oi = (e, t) => (t === `en` ? e : e === `/` ? `/zh` : `/zh${e}`);

var si = (e) => `/e/${encodeURIComponent(e)}`;

var ci = { opened: !0 };

var li = {
  name: `url`,
  lookup() {
    if (typeof location < `u`)
      return ai(routePath()).lang === `zh`
        ? `zh`
        : (location.hash.startsWith("#/") || history.state?.opened)
          ? `en`
          : void 0;
  },
};

var ui = {
  ui: ri,
  "why-stars-twinkle": ti,
  "why-ac-blows-warm": lr,
  "why-ac-blows-cold": dr,
  "why-earth-spins": hr,
  "why-bike-balances": pr,
  "why-fan-spins": _r,
};

var di = {
  ui: ii,
  "why-stars-twinkle": ni,
  "why-ac-blows-warm": ur,
  "why-ac-blows-cold": fr,
  "why-earth-spins": gr,
  "why-bike-balances": mr,
  "why-fan-spins": ei,
};

var fi = Object.keys(ui).filter((e) => e !== `ui`);

var pi = new cr();

(pi.addDetector(li),
  N.use(pi).init({
    resources: { zh: ui, en: di },
    supportedLngs: [`zh`, `en`],
    fallbackLng: `en`,
    ns: Object.keys(ui),
    defaultNS: `ui`,
    returnObjects: !0,
    interpolation: { escapeValue: !1 },
    initAsync: !1,
    detection: {
      order: [`url`, `localStorage`, `navigator`],
      lookupLocalStorage: `ta:lang`,
      caches: [],
      convertDetectedLanguage: (e) => (/^zh\b/i.test(e) ? `zh` : `en`),
    },
  }));

var mi = () => N.language;

var hi = (e = mi()) => (e === `zh` ? `zh-CN` : `en-US`);

var gi = (e) => "#" + oi(e, mi());

var _i = (e, t = mi()) => N.getResourceBundle(t, e);

var ea = () =>
  mi() === `zh`
    ? `"ZCOOL KuaiLe","PingFang SC",sans-serif`
    : `Fredoka,"PingFang SC",sans-serif`;

var ta = `ta:`;

export {
  ta,
  mi as currentLanguage,
  hi,
  H as uiText,
  pi as languageDetector,
  gi as linkForLanguage,
  si as lessonPath,
  _i as lessonText,
  I as warmAirText,
  L as coldAirText,
  R as bikeText,
  ea,
  z as earthText,
  B as fanText,
  V as starsText,
  fi as lessonIds,
  oi as localizedPath,
  ci as historyState,
  ai as parseRoute,
};
