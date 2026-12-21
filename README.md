# Usman Bari, portfolio

Source for [usmanbari-portfolio.netlify.app](https://usmanbari-portfolio.netlify.app/). Built with React, TypeScript, Vite, Tailwind CSS and Motion.

## Structure

| Path | Purpose |
|---|---|
| `src/data.ts` | Projects, experience and certificates |
| `src/App.tsx` | Page layout |
| `src/components/Flagship.tsx` | ChronicCare AI section |
| `src/components/AIAssistant.tsx` | Chat assistant |
| `netlify/functions/ask.mjs` | Server function that calls the language model. The API key never reaches the browser |
| `public/Usman_Bari_CV.pdf` | Downloadable CV |

## Run it

```bash
npm install
npm run dev
```

The assistant needs the Netlify function. Run `npx netlify dev` with `GROQ_API_KEY` set to try it locally.

## Deploy

Netlify builds from `main` using `netlify.toml`. Set `GROQ_API_KEY` under Site configuration, Environment variables.
