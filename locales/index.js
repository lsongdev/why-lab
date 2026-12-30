import { i18n } from "../vendor/i18next.js";
import { LanguageDetector } from "../vendor/language-detector.js";
import { ri as chineseUI, ii as englishUI } from "./ui.js";
import { ti as chineseStars, ni as englishStars } from "./stars.js";
import { lr as chineseWarm, ur as englishWarm } from "./ac-warm.js";
import { dr as chineseCold, fr as englishCold } from "./ac-cold.js";
import { hr as chineseEarth, gr as englishEarth } from "./earth.js";
import { pr as chineseBike, mr as englishBike } from "./bike.js";
import { _r as chineseFan, ei as englishFan } from "./fan.js";

export function parseRoute(path) {
  const [, chinese, route] = path.match(/^(\/zh(?=\/|$))?(.*)$/);
  return { lang: chinese ? "zh" : "en", path: route.replace(/\/+$/, "") || "/" };
}
export function routePath() {
  return location.hash.startsWith("#/") ? location.hash.slice(1) : "/";
}
export function localizedPath(path, language) {
  return language === "en" ? path : path === "/" ? "/zh" : "/zh" + path;
}
export const lessonPath = id => "/e/" + encodeURIComponent(id);
export const historyState = {opened:true};
const urlDetector = {
  name:"url",
  lookup() {
    if (typeof location === "undefined") return;
    if (parseRoute(routePath()).lang === "zh") return "zh";
    if (location.hash.startsWith("#/") || history.state?.opened) return "en";
  }
};
const chinese = {
  ui:chineseUI,
  "why-stars-twinkle":chineseStars,
  "why-ac-blows-warm":chineseWarm,
  "why-ac-blows-cold":chineseCold,
  "why-earth-spins":chineseEarth,
  "why-bike-balances":chineseBike,
  "why-fan-spins":chineseFan,
};
const english = {
  ui:englishUI,
  "why-stars-twinkle":englishStars,
  "why-ac-blows-warm":englishWarm,
  "why-ac-blows-cold":englishCold,
  "why-earth-spins":englishEarth,
  "why-bike-balances":englishBike,
  "why-fan-spins":englishFan,
};

export const lessonIds = Object.keys(chinese).filter(id => id !== "ui");
export const languageDetector = new LanguageDetector();
languageDetector.addDetector(urlDetector);
i18n.use(languageDetector).init({
  resources:{zh:chinese,en:english},
  supportedLngs:["zh","en"],
  fallbackLng:"en",
  ns:Object.keys(chinese),
  defaultNS:"ui",
  returnObjects:true,
  interpolation:{escapeValue:false},
  initAsync:false,
  detection:{
    order:["url","localStorage","navigator"],
    lookupLocalStorage:"ta:lang",
    caches:[],
    convertDetectedLanguage:value => /^zh\b/i.test(value) ? "zh" : "en"
  }
});
export const currentLanguage = () => i18n.language;
export const languageTag = (language = currentLanguage()) => language === "zh" ? "zh-CN" : "en-US";
export const linkForLanguage = path => "#" + localizedPath(path,currentLanguage());
export const lessonText = (id,language = currentLanguage()) => i18n.getResourceBundle(language,id);
export const uiText = i18n.getFixedT(null,"ui");
export const warmAirText = i18n.getFixedT(null,"why-ac-blows-warm");
export const coldAirText = i18n.getFixedT(null,"why-ac-blows-cold");
export const bikeText = i18n.getFixedT(null,"why-bike-balances");
export const earthText = i18n.getFixedT(null,"why-earth-spins");
export const fanText = i18n.getFixedT(null,"why-fan-spins");
export const starsText = i18n.getFixedT(null,"why-stars-twinkle");
export const displayFont = () => currentLanguage() === "zh"
  ? '"ZCOOL KuaiLe","PingFang SC",sans-serif'
  : 'Fredoka,"PingFang SC",sans-serif';
export const storageKeyPrefix = "ta:";
// Keep storage and experiment imports stable while translating internals.
export {languageTag as hi, displayFont as ea, storageKeyPrefix as ta};
