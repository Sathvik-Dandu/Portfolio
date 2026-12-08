# Sathvik Dandu, portfolio

Personal site for Sathvik Dandu, software engineer in Hyderabad. Built with React (Create React App).

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Edit the content

Everything on the page (intro, projects, history, toolkit, certifications, links) lives in
[`src/data.js`](src/data.js). Change it there and the page updates; no component edits needed.

- `history` is drawn as a git graph, newest first. Give an entry `lane: 1` to draw it on a side branch
  that merges back into the main line, and `current: true` to mark it as the current role.
- The hero photo is `public/images/sathvik.jpg`.

## Build

```bash
npm run build
```

The production files land in `build/`, ready for Vercel, Netlify or any static host.
