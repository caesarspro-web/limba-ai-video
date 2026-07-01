# limba.ai — Promo Video

A polished, fully code-driven promotional video for **limba.ai**, the AI
language-learning app. Built with [Remotion](https://remotion.dev) so every
frame is generated from React — no video editor required.

![intro frame](previews/01-intro.png)

| | |
|---|---|
| ![](previews/02-languages.png) | ![](previews/03-app.png) |
| ![](previews/04-features.png) | ![](previews/05-stats.png) |

## The film (~28s, 1920×1080, 30fps)

| # | Scene | What it shows |
|---|-------|---------------|
| 1 | **Intro** | Animated logo reveal + tagline "Learn any language, powered by AI" |
| 2 | **Languages** | "Hello" morphs through 8 languages inside an orbiting ring of flag chips |
| 3 | **App** | A phone mockup running a live AI conversation lesson with typing indicator |
| 4 | **Features** | Four feature cards (speak, adaptive lessons, instant corrections, streaks) |
| 5 | **Stats** | Animated counters for social proof (50+ languages, 2M+ learners, 4.9★) |
| 6 | **Outro** | Call-to-action button + wordmark + `www.limba.ai` |

Scenes are stitched with fade/slide transitions over one continuous animated
aurora background for a cohesive feel.

## Run it

```bash
npm install
npm start          # open Remotion Studio to preview/scrub
npm run build      # render to out/limba-promo.mp4
```

## Project layout

```
src/
  index.ts            registerRoot entry
  Root.tsx            <Composition> registration (id: LimbaPromo)
  LimbaPromo.tsx      scene sequencing + transitions + total duration
  lib/
    theme.ts          colors, gradient, fonts, language list  ← edit to re-skin
    fonts.ts          self-hosted Inter/Poppins (offline-safe)
    anim.ts           spring presets + entrance helpers
  components/
    Background.tsx    animated gradient blobs + particles + grid
    Logo.tsx          animated limba.ai wordmark + speech-bubble glyph
    Phone.tsx         glass phone frame + chat bubbles
  scenes/             one file per scene
public/fonts/         bundled woff2 font files
```

## Customizing

- **Colors / brand** — everything routes through `src/lib/theme.ts`.
- **Copy** — headlines live in each scene file; stats in `StatsScene.tsx`;
  the chat script in `AppScene.tsx`.
- **Timing** — scene lengths are in the `scenes` map in `LimbaPromo.tsx`.
- **Fonts** are self-hosted in `public/fonts` so rendering works without
  network access. Swap the woff2 files + `src/lib/fonts.ts` to change them.

> Copy, stats, and the logo mark are tasteful placeholders — swap in the real
> brand assets and numbers before publishing.
