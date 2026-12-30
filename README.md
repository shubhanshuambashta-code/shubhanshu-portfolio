# Shubhanshu Ambshta — Portfolio

Personal portfolio for Shubhanshu Ambshta. The live site is at https://shubhanshu-dev.vercel.app/.

## Run locally

Install Node.js 22 or 24, then run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To build a production copy, run `npm run build`. Run `npm run preview` to serve the build on port 3000.

## Update the site

- `content.js` contains the project, certification, award, and contact entries.
- `opening.js` and `opening.css` control the animated entrance at the root URL. Existing portfolio section links open the portfolio directly.
- `index.html`, `script.js`, and `styles.css` define the active portfolio, project panels, theme, and interactions.
- `public/media/` contains the portrait and project images. The illustrative ESP32 photo is by Surya.S, from https://github.com/sparky390/esp32-oled-animation (MIT notice in index.html).

Vercel builds the public site with Vite and serves `dist/`. The configuration in `vercel.json` redirects the former About, Projects, and Contact URLs to the corresponding portfolio sections.
