# Bailey Merriman, MD — Portfolio

Diagnostic Radiologist portfolio built with React + Vite.
**Theme:** Soft sage green + warm stone — modern private clinic aesthetic with live ECG animation.

---

## 🚀 Quick Setup

```bash
npm install
npm run dev
```
Open **http://localhost:5173**

---

## 🖼️ Adding a Profile Photo

1. Place `profile.jpg` in `public/images/` (lowercase filename!)
2. In `src/App.jsx`, find `{false ? (` and change `false` → `true`

---

## 🌐 Deploy to Vercel

```bash
git init
git add .
git commit -m "Bailey portfolio initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bailey-portfolio.git
git push -u origin main
```
Import at **vercel.com** → live in ~60 seconds.

> ⚠️ Image not showing on Vercel? Run:
> `git rm -r --cached public/images && git add public/images && git push`

---

## ✏️ Editing Content

All content is at the top of `src/App.jsx`:

| Variable | Controls |
|----------|----------|
| `EXPERIENCE` | Job roles, bullet points, dates |
| `SKILLS` | Skill names and levels (0–100) |
| `RESEARCH` | Research & academic activity cards |
| Contact info | Search `merrimanbailey46` to update |
