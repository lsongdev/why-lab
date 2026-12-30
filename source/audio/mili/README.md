# Mili TTS runtime

Official browser runtime and models downloaded from https://kevinzhow.github.io/mili-tts/ using its published files.json manifest. One Q8_0 voice (Suqing), Q4_1 Chinese polyphone model, SIMD and relaxed-SIMD builds; other voices intentionally omitted. Apache-2.0 LICENSE and NOTICE retained from https://github.com/kevinzhow/mili-tts.

The app uses Chinese local speech synthesis at 24 kHz in a dedicated Web Worker. English and unsupported browsers fall back to Web Speech.
