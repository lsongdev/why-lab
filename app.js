import { html, render } from "https://lsong.org/scripts/react/index.js";
import {
  lessonPath, localizedPath, lessonText, languageTag,
  currentLanguage, linkForLanguage, historyState, parseRoute, routePath
} from "./locales/index.js";
import { i18n } from "./vendor/i18next.js";
import { HomePage, AboutPage, LessonPage } from "./components/pages.js";
import { lessons } from "./lessons/registry.js";

const baseUrl = new URL("./", import.meta.url);
const root = document.documentElement;
const mount = document.getElementById("app");
const assetVersion = document.querySelector('meta[name="app-version"]')?.content || "dev";
const standalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
if (standalone) root.dataset.standalone = "true";
if (navigator.standalone === true || (standalone && /iPhone|iPad|iPod/.test(navigator.userAgent))) {
  root.dataset.iosStandalone = "true";
}

function pageUrl(path, language) {
  return new URL("#" + localizedPath(path, language), baseUrl).href;
}

function updatePageMetadata(path, language, lesson) {
  const translate = i18n.getFixedT(language, "ui");
  const text = lesson && lessonText(lesson.id, language);
  const title = text ? `${text.question} · Why Lab` : translate(path === "/about" ? "aboutTitle" : "siteTitle");
  const description = text ? text.intro.join(language === "zh" ? "" : " ") :
    translate(path === "/about" ? "aboutDescription" : "siteDescription");
  const url = pageUrl(path, language);
  root.dataset.view = lesson ? "lesson" : "home";
  // In an installed app, request a status bar color matching the actual
  // page edge. In Safari tabs leave the native translucent chrome alone.
  if (standalone) {
    let theme = document.querySelector('meta[name="theme-color"]');
    if (!theme) {
      theme = document.createElement("meta");
      theme.name = "theme-color";
      document.head.append(theme);
    }
    theme.content = lesson ? "#0b1033" : "#fdfbf8";
  }
  root.lang = languageTag(language);
  document.title = title;

  const metadata = [
    ["meta", {name:"description", content:description}],
    ["link", {rel:"canonical", href:url}],
    ...["en","zh","x-default"].map(lang => ["link", {
      rel:"alternate", hreflang:lang, href:pageUrl(path,lang === "x-default" ? "en" : lang)
    }]),
    ["meta", {property:"og:type", content:"website"}],
    ["meta", {property:"og:site_name", content:"Why Lab"}],
    ["meta", {property:"og:title", content:title}],
    ["meta", {property:"og:description", content:description}],
    ["meta", {property:"og:url", content:url}]
  ];
  document.head.querySelectorAll("[data-page]").forEach(element => element.remove());
  for (const [tag,attrs] of metadata) {
    const element = document.createElement(tag);
    element.dataset.page = "";
    for (const [key,value] of Object.entries(attrs)) element.setAttribute(key,value);
    document.head.append(element);
  }
}

function navigate(hash) {
  if (hash === location.hash) return;
  history.pushState(historyState, "", hash);
  handleRouteChange();
}

function goHome() {
  navigate(linkForLanguage("/"));
}

function renderRoute() {
  const {path: requestedPath} = parseRoute(routePath());
  const language = currentLanguage();
  const lesson = lessons.find(item => lessonPath(item.id) === requestedPath);
  const path = lesson || requestedPath === "/about" ? requestedPath : "/";
  if (path !== requestedPath) history.replaceState(historyState, "", linkForLanguage("/"));
  updatePageMetadata(path,language,lesson);
  if (lesson) render(html`<${LessonPage} key=${lesson.id + ":" + language} lesson=${lesson} language=${language} onExit=${goHome} />`,mount);
  else if (path === "/about") render(html`<${AboutPage} featuredLesson=${lessons[0]} language=${language} />`,mount);
  else render(html`<${HomePage} lessons=${lessons} language=${language} />`,mount);
}

function handleRouteChange() {
  const {lang} = parseRoute(routePath());
  if (lang === currentLanguage()) renderRoute();
  else i18n.changeLanguage(lang);
  window.scrollTo(0,0);
}

i18n.on("languageChanged", language => {
  const route = parseRoute(routePath());
  if (route.lang !== language) history.pushState(historyState, "", "#" + localizedPath(route.path,language));
  const scroll = window.scrollY;
  renderRoute();
  window.scrollTo(0,scroll);
  mount.querySelector(`[data-lang="${language}"]`)?.focus({preventScroll:true});
});

// Keep navigation inside the existing document. This also keeps the
// initialized speech Worker alive on iOS WebKit when following hash links.
mount.addEventListener("click", event => {
  const link = event.target.closest?.('a[href^="#/"]');
  if (!link || link.target || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(link.getAttribute("href"));
});
window.addEventListener("hashchange",handleRouteChange);
history.replaceState(historyState,"","#" + localizedPath(parseRoute(routePath()).path,currentLanguage()));
handleRouteChange();

if (isSecureContext && "serviceWorker" in navigator) {
  navigator.serviceWorker.register(new URL("./sw.js?v=" + encodeURIComponent(assetVersion),import.meta.url))
    .then(() => navigator.serviceWorker.ready)
    .then(registration => {
      // Imports load before this module executes. Cache that actual shared
      // dependency graph for offline use; no duplicated source in the repo.
      const urls = performance.getEntriesByType("resource")
        .map(entry => entry.name)
        .filter(url => url.startsWith("https://lsong.org/scripts/") && url.endsWith(".js"));
      registration.active?.postMessage({type:"cache-shared",urls});
    })
    .catch(error => console.warn("Service worker:",error));
}
