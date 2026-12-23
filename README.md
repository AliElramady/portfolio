# Portfolio

Ali Elramady's game portfolio. React and Vite, deployed on Vercel.

- `/` has no contact details. Send this one to clients on Upwork, Fiverr and Mostaql.
- `/hello/` adds the email address and the links to every profile. Send it to anyone outside those platforms.
- Add `?lang=ar` to open either page in Arabic.

Playable demos of client games are off until each client agrees (`demos` in `src/content.js`).

All text and links are in `src/content.js` (set `whatsapp` there to show the WhatsApp button). To add a gameplay video, put the mp4 in `public/media` and set its path in `videos` at the top of that file.

```
npm install
npm run dev
npm run build
```
