import { html, useEffect, useLayoutEffect, useRef } from "https://lsong.org/scripts/react/index.js";
import { SiteFrame, AuthorLink } from "./layout.js";
import { scopedOwlSvg } from "./owl.js";
import { LessonPlayer } from "../engine/scene.js";
import { uiText, lessonText, lessonPath, linkForLanguage } from "../locales/index.js";
import { prepareSpeech } from "../audio/speech.js";

function formatDate(value, language) {
  const date = new Date(value + "T00:00:00");
  return language === "zh"
    ? `${date.getMonth()+1}月${date.getDate()}日`
    : date.toLocaleDateString("en-US", {month:"long",day:"numeric"});
}

function LessonCard({ lesson, language }) {
  const text = lessonText(lesson.id, language);
  return html`
    <a class="ep-card" href=${linkForLanguage(lessonPath(lesson.id))}
       onPointerDown=${() => prepareSpeech(text.intro[0])}>
      <div class="ep-thumb" dangerouslySetInnerHTML=${{__html:lesson.thumb}} />
      <div class="ep-meta">
        <div class="ep-q">${text.question}</div>
        <div class="ep-date">${formatDate(lesson.date,language)}</div>
      </div>
    </a>
  `;
}

export function HomePage({ lessons, language }) {
  useEffect(() => {
    if (lessons.length) prepareSpeech(lessonText(lessons[0].id,language).intro[0]);
  }, [lessons,language]);
  return html`
    <${SiteFrame} page="home" language=${language}>
      ${lessons.length
        ? html`<div class="ep-grid">${lessons.map(lesson => html`<${LessonCard} key=${lesson.id} lesson=${lesson} language=${language} />`)}</div>`
        : html`<p>${uiText("empty")}</p>`}
    <//>
  `;
}

export function AboutPage({ featuredLesson, language }) {
  const authorText = uiText("aboutAuthor");
  return html`
    <${SiteFrame} page="about" language=${language}>
      <article class="about">
        <div>
          <h1>${uiText("aboutLead")}</h1>
          ${uiText("aboutBody").map(line => html`<p>${line}</p>`)}
          ${featuredLesson && html`<a class="btn" href=${linkForLanguage(lessonPath(featuredLesson.id))}>${uiText("aboutPlay")}</a>`}
          <section>
            <h2>${uiText("aboutAuthorHead")}</h2>
            <p>${authorText[0]}<br />${authorText[1]}<${AuthorLink} /></p>
          </section>
        </div>
        <div class="about-owl" aria-hidden="true" dangerouslySetInnerHTML=${{__html:scopedOwlSvg("about")}} />
      </article>
    <//>
  `;
}

/** Preact owns the route lifecycle; the scene engine owns the canvas and
 * its interactive elements. No virtual-DOM reconciliation per animation frame. */
export function LessonPage({ lesson, language, onExit }) {
  const mount = useRef(null);
  useLayoutEffect(() => {
    const player = new LessonPlayer(mount.current, lesson, onExit);
    return () => player.destroy();
  }, [lesson,language,onExit]);
  return html`<div class="lesson-host" ref=${mount} />`;
}
