# Manual smoke test checklist

- [ ] Start with `python -m http.server 8000`; page loads without build tools or keys.
- [ ] Switch to Telugu; tap each quick prompt; answer appears in Telugu.
- [ ] Switch to Hindi; submit a typed question about soil; answer appears in Hindi.
- [ ] Switch to English; submit a water-management question; answer appears in English.
- [ ] Submit an unrelated question; safe fallback appears.
- [ ] Click “Listen to answer”; browser speech synthesis reads the answer if supported.
- [ ] On Chromium with microphone permission and a supported speech-recognition service, tap mic and speak a supported question.
- [ ] On a browser without speech recognition, mic control gives a clear fallback and text still works.
- [ ] Check layout at mobile width.
