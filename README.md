# Why Lab

Private, local interactive science learning prototype based on the current Teach Anything web experience by [lvwzhen](https://github.com/lvwzhen/teach-anything). The six original lesson flows, graphics, narration text, responsive layout and interaction behavior are the baseline. The initial independently designed prototype is retired; it remains in Git history.

## Run

```sh
npm start
# http://127.0.0.1:8768/#/zh
HOST=192.168.2.111 PORT=8768 npm start
```

No build process is required. The static root is ready for GitHub Pages project subpaths. Hash-based routes need no server rewrites; the dev server also redirects legacy history URLs. The default server binds loopback; select a private LAN address explicitly for household testing.

## Source organization

- `app.js`: hash navigation and page metadata
- `components/pages.js`: declarative HomePage, AboutPage, LessonPage and LessonCard
- `components/layout.js`: shared site frame, header, footer and language switcher
- `components/owl.js`: scene-owned narrator and typewriter interaction
- `engine/`: DOM helpers, scene lifecycle, animation, canvas and interaction
- `audio/`: sound effects, speech worker transport and browser speech fallback
- `lessons/`: fan, bicycle, Earth, warm/cold AC, stars; shared AC simulation
- `locales/`: bilingual text for each lesson and shared UI
- `assets/`: shared stylesheet
- `vendor/`: internationalization only. The UI directly imports [Lsong Preact/HTM](https://lsong.org/scripts/react/index.js) without copying the shared library. HTTPS sessions cache the shared modules for offline use. No build step is needed.

The UI components use HTM templates; a small LessonPage lifecycle bridge mounts and disposes the imperative experiment engine, preserving its original Canvas/SVG animation behavior. No virtual DOM is used per animation frame.

This is a behavior-preserving reorganization of the local browser-delivered build, **not the author's original source tree**. Some internal identifiers and compressed expressions still need incremental readability improvements. The unmodified build is a local regression baseline under ignored `reference/`. Preserve attribution and obtain permission before distributing this derivative beyond private evaluation.

Chinese narration uses [Mili TTS](https://github.com/kevinzhow/mili-tts) in a dedicated Web Worker. One Suqing voice and polyphone model are bundled locally with SIMD and relaxed-SIMD WebAssembly runtimes, with Apache-2.0 attribution under `audio/mili/`. English and unsupported browsers use the browser speech synthesis fallback. The original reference worker remains unavailable.

## Test

```sh
npm test
```

## Add to Home Screen

Open the app in Safari on iPhone or iPad, tap Share, then Add to Home Screen.
The manifest, standalone display mode and Apple touch icon also work under a
project-relative Pages URL. On HTTPS or localhost the service worker caches
the app shell; speech-model assets are cached on demand. iOS can add the LAN
HTTP page as a web app, but offline Service Worker support requires HTTPS.
Before pushing a new release, run `npm run version`. It updates the HTML import map, local CSS/JS URLs and the versioned Service Worker cache together, preventing stale modules from different releases mixing on a CDN. The shared React URL stays unchanged.
