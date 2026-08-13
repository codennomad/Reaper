<div align="center">

# ⚰️ REAPER

### transmissões do vazio — a single-author microblog for the SHINIGAMI feed

*A monochrome-and-red, terminal-flavored microblog built like X, but with exactly one voice: yours.*

<br/>

[![Stars](https://img.shields.io/github/stars/codennomad/Reaper?style=for-the-badge&color=b91c1c)](https://github.com/codennomad/Reaper/stargazers)
[![Forks](https://img.shields.io/github/forks/codennomad/Reaper?style=for-the-badge&color=b91c1c)](https://github.com/codennomad/Reaper/network/members)
[![License](https://img.shields.io/github/license/codennomad/Reaper?style=for-the-badge&color=b91c1c)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/codennomad/Reaper?style=for-the-badge&color=b91c1c)](https://github.com/codennomad/Reaper/commits)
[![Top Language](https://img.shields.io/github/languages/top/codennomad/Reaper?style=for-the-badge&color=b91c1c)](https://github.com/codennomad/Reaper)

<br/>

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<br/>

**[▶ Live demo — reaper.codennomad.com](https://reaper.codennomad.com)**

Backend: **[codennomad/Reaper-api](https://github.com/codennomad/Reaper-api)** (Rust + axum)

</div>

---

## 💀 What & why

**Reaper** is a microblog with a twist on the usual social model: **there is only one author.** The world reads; you write. Think of it as a personal broadcast channel — an X-style timeline where the feed is a single voice transmitting into the void, and everyone else can like, repost, and reply-view without ever needing an account.

It exists because a personal feed shouldn't require renting space inside someone else's platform. Reaper is the front half of a self-hosted stack: a fast, installable PWA frontend talking to a Rust API you own end to end. The aesthetic is deliberate — **monochrome plus a single arterial red**, scanlines and film grain, a terminal that happens to be a timeline.

## ✨ Features

- **📡 Single-author timeline** — top-level posts render newest-first, with the pinned post always on top.
- **🧵 Threads & replies** — every post opens into a full thread view with ancestor chain and replies.
- **#️⃣ Hashtags** — inline `#tags` are parsed client-side and linked to per-tag pages.
- **❤️ Anonymous engagement** — likes, reposts, and views work with no login; the browser dedups its own likes/reposts via `localStorage` so counts don't inflate on refresh.
- **🔐 Admin composer** — a PIN unlocks a JWT session (persisted across reloads) that reveals the composer for writing, replying, pinning, and deleting.
- **🖼️ Media uploads** — attach images to posts through a multipart upload flow (metadata stripped server-side).
- **📲 Installable PWA** — `vite-plugin-pwa` with auto-update; installs to home screen, works offline-friendly.
- **🎨 Hacker mono+red identity** — scanline + grain overlays, `#060606` void background, a design language that reads like a CRT terminal.

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | **React 19** |
| Language | **TypeScript 5.7** |
| Build tool | **Vite 6** |
| Styling | **Tailwind CSS 4** (`@theme` tokens, no `tailwind.config.ts`) |
| State | **Zustand 5** (with `persist` for the auth token) |
| Routing | **React Router 7** |
| Icons | **lucide-react** |
| PWA | **vite-plugin-pwa** |

## 🏗️ Architecture

Reaper is a thin, fast SPA that talks to the Rust backend over a small REST surface. A dev proxy forwards `/api` and `/uploads` to the API on port `8012`.

```
Browser (PWA)
   │  fetch /api/*  (Bearer JWT for admin actions)
   ▼
Vite dev proxy  ──►  Reaper-api  (Rust · axum · :8012)
                          │
                          ▼
                     PostgreSQL
```

- **`lib/api.ts`** — a single typed API client; injects the `Authorization: Bearer` header when an admin token is present and auto-logs-out on `401`.
- **`lib/auth.ts`** — Zustand store holding the admin JWT, persisted under `reaper.auth`.
- **`lib/engagement.ts`** — client-side like/repost dedup backed by `localStorage`.
- **`lib/format.ts`** — tokenizes post bodies into hashtags, mentions, and links.
- **`context.tsx`** — app-wide context exposing `profile`, `isAdmin`, and a `reload` trigger.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- A running instance of **[Reaper-api](https://github.com/codennomad/Reaper-api)** on `http://localhost:8012` (the Vite dev server proxies `/api` and `/uploads` to it)

### Install & run

```bash
# clone
git clone https://github.com/codennomad/Reaper.git
cd Reaper

# install dependencies
npm install

# start the dev server → http://localhost:5182
npm run dev
```

### Build & preview

```bash
npm run build     # tsc -b && vite build → dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## 📁 Project Structure

```
Reaper/
├── public/                # static assets (reaper.svg, icons)
├── src/
│   ├── components/        # Avatar, Composer, Header, LoginModal,
│   │                      # MediaGrid, PostBody, PostCard, ProfileHeader
│   ├── pages/             # Home, ThreadPage, HashtagPage
│   ├── lib/               # api, auth, engagement, format
│   ├── context.tsx        # app context (profile / isAdmin / reload)
│   ├── types.ts           # shared TS types
│   ├── index.css          # Tailwind 4 @theme tokens + scanline/grain
│   └── main.tsx           # entry
├── vite.config.ts         # Vite + React + Tailwind + PWA + dev proxy
└── index.html
```

## 📸 Screenshots

> Screenshots coming soon.

## 📝 License

Released under the **[MIT License](./LICENSE)** — © 2026 codennomad.

<div align="center">
<br/>
<sub>Escrevo em Rust, penso em binário. — SHINIGAMI</sub>
</div>
