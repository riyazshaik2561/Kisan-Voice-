# KisanVoice — Voice-first farming support

A working, lightweight prototype for the **Build for Bharat** Round 2 challenge. KisanVoice lets farmers ask common farming questions using voice or text and receive short, spoken guidance in Telugu, Hindi or English.

## Core flow
1. Select Telugu, Hindi or English.
2. Tap the microphone and speak (browser speech recognition).
3. The app classifies the question into a small set of supported topics.
4. It displays practical, safety-conscious guidance and can read it aloud.
5. If the question is outside the supported topics, it explains the limitation and suggests human support.

## Run locally
No API key, account, database or build step is required.

```bash
python -m http.server 8000
```
Open http://localhost:8000

Or use Docker:

```bash
docker compose up --build
```
Open http://localhost:8080

For microphone access, use `localhost` or HTTPS. Browser speech recognition is best supported in Chromium-based browsers. If voice input is unavailable, text input still works.

## Features
- Voice input using the browser Web Speech API where supported
- Text fallback
- Telugu, Hindi and English UI answers
- Text-to-speech playback
- Built-in knowledge for yellow leaves, soil health, irrigation and grain storage
- Responsive mobile-first UI
- No secret keys or external services

## Important prototype limitations
- The current prototype uses a small local demo knowledge base; it is **not** an AI diagnosis system.
- It does not fetch live weather, mandi prices, government scheme eligibility or crop-market data.
- Speech recognition availability and quality depend on the browser, device, network and accent.
- Guidance is educational. For crop disease, pesticide, fertiliser or other high-impact decisions, consult a local agriculture extension officer / KVK and follow official product labels.
- The demo knowledge should be reviewed and expanded by qualified agronomists before public deployment.

## Suggested next integrations (not required to run this prototype)
- Weather: IMD / approved weather data provider
- Market prices: Agmarknet / e-NAM data where access and terms permit
- Human escalation: district agriculture office and KVK directory
- Verified agronomy content: state agriculture universities and ICAR/KVK experts
- Offline Android voice layer and assisted mode for low-connectivity areas

## Project structure
```
kisanvoice/
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── data/
│   └── sample-questions.json
├── tests/
│   └── smoke-test.md
├── assets/
│   └── icon.svg
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── manifest.webmanifest
└── README.md
```

## License
MIT — see `LICENSE`.
