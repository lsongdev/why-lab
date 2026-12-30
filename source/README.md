# Why Lab

Private, local interactive science learning prototype based on the current Teach Anything web experience by [lvwzhen](https://github.com/lvwzhen/teach-anything). The six original lesson flows, graphics, narration text, responsive layout and interaction behavior are the baseline. The initial independently designed prototype is retired; it remains in Git history.

## Run

```sh
npm start
# http://127.0.0.1:8768/zh
HOST=192.168.2.111 PORT=8768 npm start
```

No framework or build process is required. Use the local server for history-based routes and JavaScript modules. The default server binds loopback; select a private LAN address explicitly for household testing.

## Source organization

- `source/app.js`: navigation, language and page mounting
- `source/engine/`: DOM helpers, scene lifecycle, animation, canvas and interaction
- `source/components/`: shared page controls and owl narration
- `source/audio/`: sound effects, speech worker transport and browser speech fallback
- `source/lessons/`: fan, bicycle, Earth, warm/cold AC, stars; shared AC simulation
- `source/locales/`: bilingual text for each lesson and shared UI
- `source/assets/`: shared stylesheet and placeholder speech worker
- `source/vendor/`: local internationalization dependencies recovered from the build.

This is a behavior-preserving reorganization of the local browser-delivered build, **not the author's original source tree**. Some internal identifiers and compressed expressions still need incremental readability improvements. The unmodified build is a local regression baseline under ignored `reference/`. Preserve attribution and obtain permission before distributing this derivative beyond private evaluation.

The original speech worker has not been recovered: the placeholder signals failure so the existing browser speech fallback is used. A local TTS worker adapter is the next step. No external model is currently bundled.

## Test

```sh
npm test
```
