<div align="center">

# 🚀 Nabil Chabab — Portfolio

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)

A client-side personal portfolio built with **React + Vite** — dark UI, 3D WebGL background, contact form, and live GitHub stats.

</div>

---

## ✨ Features

- 🎨 &nbsp;Dark UI with 3D WebGL background (OGL)
- 💬 &nbsp;Contact and training forms that arrive by email (`api/contact.js`)
- 🔍 &nbsp;`Ctrl+K` smart search across all pages
- 📈 &nbsp;Live GitHub repo count via SWR
- 🤖 &nbsp;Full SEO — sitemap, OG tags, JSON-LD, PWA manifest

---

## 🗂️ Project Structure

```
nabilchabab-portfolio/   # repo root = Vite app
├── src/
├── public/
├── package.json
└── vite.config.js
```

---

## ⚙️ Setup

### Prerequisites
- Node.js 18+ (this repo includes `.nvmrc` for Node 20)

```bash
nvm use
npm install
cp .env.example .env   # set your GitHub username
npm run dev
```

App runs at [http://localhost:5173](http://localhost:5173).

#### `.env`

```env
VITE_GITHUB_USERNAME=NabilChabab
```

---

## 🚀 Deployment

### Vercel

Production builds use `base: "/"`. Do **not** set `VITE_BASE_PATH` on Vercel.

| Setting | Value |
|---|---|
| Root Directory | `.` (repo root) |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

```env
VITE_GITHUB_USERNAME=NabilChabab
```

The forms need `SMTP_USER` and `SMTP_PASS` (a Google app password) in the
Vercel environment variables. See `.env.example`.

### GitHub Pages

Pages live under `/nabilchabab-portfolio/`, so build with that base:

```bash
npm run build:gh
npx gh-pages -d dist
```

In repo **Settings → Pages**, source branch must be **`gh-pages`** / **`/`**.

---

## 📞 Contact

[![Email](https://img.shields.io/badge/Email-nabil.chababnabil%40gmail.com-red?style=flat-square&logo=gmail)](mailto:nabil.chababnabil@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-NabilChabab-blue?style=flat-square&logo=linkedin)](https://linkedin.com/in/NabilChabab)
[![GitHub](https://img.shields.io/badge/GitHub-NabilChabab-black?style=flat-square&logo=github)](https://github.com/NabilChabab)

---

<div align="center">
  <sub>Built with ❤️ by Nabil Chabab</sub>
</div>
