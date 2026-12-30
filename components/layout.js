import { html } from "https://lsong.org/scripts/react/index.js";
import { uiText, currentLanguage, linkForLanguage, languageDetector } from "../locales/index.js";
import { i18n } from "../vendor/i18next.js";
import { scopedOwlSvg } from "./owl.js";

export function ExternalLink({ href, children }) {
  return html`<a href=${href} target="_blank" rel="noopener">${children}</a>`;
}

export function AuthorLink() {
  return html`<${ExternalLink} href="https://x.com/lvwzhen">@lvwzhen<//>`;
}

function changeLanguage(language) {
  if (language === currentLanguage()) return;
  try {
    languageDetector.cacheUserLanguage(language, ["localStorage"]);
  } catch {}
  i18n.changeLanguage(language);
}

export function LanguageSwitcher({ language }) {
  const options = [
    { code: "zh", label: "中", name: "中文" },
    { code: "en", label: "EN", name: "English" }
  ];
  return html`
    <div class="lang" role="group" aria-label=${uiText("language")}>
      ${options.map(({code, label, name}) => html`
        <button
          key=${code}
          type="button"
          data-lang=${code}
          lang=${code}
          aria-label=${name}
          aria-pressed=${String(code === language)}
          onClick=${() => changeLanguage(code)}
        >${label}</button>
      `)}
    </div>
  `;
}

function SiteHeader({ page, language }) {
  return html`
    <header class="home-head">
      <a class="brand" href=${linkForLanguage("/")}>
        <div class="home-owl" dangerouslySetInnerHTML=${{ __html: scopedOwlSvg("home") }} />
        <div class="logo">Why <span>Lab</span></div>
      </a>
      <nav>
        <a class="nav-link" href=${linkForLanguage("/about")} aria-current=${page === "about" ? "page" : undefined}>
          ${uiText("about")}
        </a>
        <${LanguageSwitcher} language=${language} />
      </nav>
      ${page === "home" && html`<p class="tagline">${uiText("tagline")}</p>`}
    </header>
  `;
}

function SiteFooter() {
  return html`
    <footer class="home-foot">
      <div>Why Lab · ${uiText("basedOn")}<${ExternalLink} href="https://www.teach-anything.com">Teach Anything<//> (<${AuthorLink} />)</div>
    </footer>
  `;
}

export function SiteFrame({ page, language, children }) {
  return html`
    <div class="home">
      <div class="home-inner">
        <${SiteHeader} page=${page} language=${language} />
        <main>${children}</main>
        <${SiteFooter} />
      </div>
    </div>
  `;
}
