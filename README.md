# JEE Prep Tracker

A personal dashboard for tracking JEE Main preparation: syllabus progress, confidence heatmap, mock test analytics with radar charts, Pomodoro timer, spaced-repetition revision triggers, and a distraction-free Deep Work mode.

---

## 🚀 Host it on GitHub Pages — complete beginner guide

This guide assumes **you've never coded before**. Follow it top to bottom and you'll have a live website.

### What you'll need (one-time setup)

1. **A computer** (Windows, Mac, or Linux — any works)
2. **A GitHub account** — free, sign up at [github.com](https://github.com) if you don't have one
3. **Node.js** — this runs the build. Download the "LTS" version from [nodejs.org](https://nodejs.org) and install it with all default options. Takes 2 minutes.
4. **Git** — this uploads your code.
   - Mac: it's already installed. Open Terminal and type `git --version` to confirm.
   - Windows: download from [git-scm.com](https://git-scm.com/download/win) and install with defaults.
   - Linux: run `sudo apt install git` (Ubuntu/Debian) or your distro's equivalent.

Once installed, **open a terminal** (Mac: Cmd+Space → "Terminal"; Windows: Start menu → "Git Bash"; Linux: Ctrl+Alt+T). You'll paste every command below into this terminal.

---

### Step 1 — Create the GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name:** `jeeprep-tracker` (exactly this — the URLs depend on it)
3. Keep it **Public** (required for free GitHub Pages)
4. **Don't** tick "Add a README" or anything else — leave all checkboxes empty
5. Click **Create repository**

You'll land on a page with setup instructions. Keep this tab open — you'll need the URL soon.

---

### Step 2 — Put this project on your computer

Download this project folder to your Desktop (or wherever you like). You should end up with a folder called `jeeprep-tracker` containing `package.json`, `src/`, etc.

Open your terminal and navigate into the folder:

```bash
cd Desktop/jeeprep-tracker
```

(Replace `Desktop` with wherever you put it.)

---

### Step 3 — Install dependencies

In the terminal, run:

```bash
npm install
```

This downloads all the libraries the app needs (React, Tailwind, Recharts, etc.). Takes 1–2 minutes. You'll see a progress bar. Some yellow warnings are normal — **ignore them**. Only red errors matter.

---

### Step 4 — Test it locally (optional but recommended)

```bash
npm run dev
```

This starts a local preview. It'll print a URL like `http://localhost:5173/jeeprep-tracker/`. Open that in your browser — you should see your dashboard. If it works here, it'll work on GitHub Pages.

Press **Ctrl+C** in the terminal to stop the local preview when you're done.

---

### Step 5 — Configure the homepage URL

Open **`package.json`** in any text editor (Notepad, TextEdit, VS Code — anything).

Find this line:

```json
"homepage": "https://USERNAME.github.io/jeeprep-tracker/",
```

Replace `USERNAME` with your actual GitHub username. So if your GitHub username is `arjun123`, it becomes:

```json
"homepage": "https://arjun123.github.io/jeeprep-tracker/",
```

Save the file.

---

### Step 6 — Connect your folder to GitHub

Back in the terminal (still in the `jeeprep-tracker` folder), run these commands **one at a time**. Replace `YOUR_USERNAME` with your GitHub username:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/jeeprep-tracker.git
git push -u origin main
```

> **If `git push` asks for a username and password:** GitHub no longer accepts account passwords here. You need a **Personal Access Token** instead:
> 1. Go to [github.com/settings/tokens](https://github.com/settings/tokens) → "Generate new token (classic)"
> 2. Name: `jee-tracker`, Expiration: 90 days, tick the **`repo`** checkbox
> 3. Click "Generate token", copy the long string that appears (you won't see it again)
> 4. Paste it when the terminal asks for your password

Refresh your GitHub repo page — your code should now be there.

---

### Step 7 — Deploy to GitHub Pages

Now the fun part. Run:

```bash
npm run deploy
```

This builds the site and publishes it to a special `gh-pages` branch. Takes about 30 seconds.

Now tell GitHub to serve that branch:

1. Go to your repo on GitHub
2. Click **Settings** (top bar, far right)
3. Click **Pages** (left sidebar)
4. Under "Branch", select **`gh-pages`** from the dropdown, keep folder as **`/ (root)`**, click **Save**

Wait 1–2 minutes, then visit:

```
https://YOUR_USERNAME.github.io/jeeprep-tracker/
```

**That's your live dashboard.** 🎉 Bookmark it on your phone, share it with friends, whatever you want. All your progress saves to the browser you visit it from (localStorage), so use the same browser each time.

---

### Later — updating the site

Whenever you change something:

```bash
git add .
git commit -m "describe what you changed"
git push
npm run deploy
```

The live URL updates within a minute.

---

## 🛠️ Troubleshooting

**"npm: command not found"** — Node.js isn't installed. Go back to the setup list.

**"git: command not found"** — Install Git as above.

**Page loads but is blank** — You probably forgot to update `USERNAME` in `package.json` or the `base` in `vite.config.js` doesn't match your repo name. Both must be `jeeprep-tracker`.

**"Permission denied (publickey)"** on git push — Use HTTPS URL, not SSH (the command above uses HTTPS). Get a Personal Access Token as described in Step 6.

**Works locally but 404 on GitHub Pages** — Check Settings → Pages and confirm the branch is set to `gh-pages`. Also wait a full 2 minutes after the first deploy — the first publish is slow.

**Lost all my progress after refreshing** — Progress is saved per-browser in localStorage. Clearing your browser data wipes it. Use the same browser on the same device to keep your history.

---

## ✨ Features

- **Subject progress bars** — Physics, Chemistry, Math with live percentage and average confidence
- **Syllabus view** — Full JEE Main 2026 syllabus with expandable chapter subtopics
- **4 tracker chips per chapter** — Class taught / Module solved / Mains PYQ / Adv PYQ
- **Chapters view** — Flat, searchable, filterable list (To do / Done / Revise)
- **Confidence heatmap** — Red/yellow/green tiles based on your self-rated confidence
- **Mock test analytics** — Log tests with editable max marks, radar chart (latest vs average in %), strongest/weakest subjects, full history
- **Pomodoro timer** — Subject-tagged 25/5/15 sessions that log to Last Studied
- **Spaced-repetition revision trigger** — Chapters untouched for 15+ days get flagged
- **Formula tooltips** — Hover a fully-done chapter to see its 3 most important formulas
- **Deep Work mode** — Full-screen countdown + single goal, nothing else. Space to pause, Esc to exit.
- **Syllabus coverage card** — How many chapters have been taught in class, and of those, how many are fully mastered
- **Days-to-JEE countdown** — Editable target date in the sidebar
- **localStorage persistence** — Everything saves automatically

## 🧰 Tech stack

React 18 · Tailwind CSS · Recharts · lucide-react · Vite

## 📄 License

Personal project — use freely.
