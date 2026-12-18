FABLOCK AI — SIMPLE HTML VERSION

ROOT FILES
- index.html: page structure
- style.css: design and mobile layout
- script.js: chat interface, history, voice, notifications and settings
- vercel.json: Vercel configuration
- api/chat.js: secure Vercel serverless proxy to your Floot backend

DEPLOY
1. Extract this ZIP.
2. Upload the CONTENTS directly into the top level (root) of your GitHub repository. Do not upload an outer folder.
3. Import the repository into Vercel. No build command is needed; use the default static output.
4. In Vercel > Project Settings > Environment Variables, add:
   FLOOT_BACKEND_URL = your published Floot backend origin (https://...)
   FABLOCK_PROXY_SECRET = the same secret configured in your Floot backend
5. Redeploy after adding variables.

IMPORTANT
The api folder contains only the secure backend proxy. Keep it: Vercel needs this serverless function so your proxy secret is never exposed in browser JavaScript. Do not put Hugging Face tokens or private secrets in index.html, style.css or script.js.

The chat interface sends the SuperJSON-compatible payload expected by the previous frontend to POST /api/chat.
