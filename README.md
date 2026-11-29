# Our Little Universe ❤️
An immersive 3D romantic birthday experience (React + Three.js).

## Make it yours (5 minutes)
1. Put your photos in `public/photos/` (memory01.jpg … memory09.jpg). Same filenames = no code changes.
2. (Optional) Put a song at `public/music/romantic.mp3`. If missing, a soft built-in melody plays.
3. Open `src/config/content.js` and replace every `[PLACEHOLDER ...]`: her name, captions, messages, reasons, dreams.
4. Preview: `npm install` then `npm run dev`  (phone on same Wi-Fi: open the "Network" URL it prints).
5. Publish: `npm run build`, then upload the `dist/` folder to Netlify Drop (app.netlify.com/drop), Vercel or GitHub Pages and send her the link.

## Notes
- Sound starts only after her first tap ("Begin with music" / "Begin without music"). The speaker icon toggles all sound.
- The menu (top-left) always lets her restart or skip ahead. NO is never disabled.
- Phones get an automatic lighter mode (fewer particles, lower pixel ratio). No WebGL? She gets a 2D version of the story.
- Fonts load from Google Fonts; offline it falls back to Georgia.
