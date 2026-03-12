# CALC — Modern Calculator

A clean, minimal, and fully functional calculator built with **HTML, CSS, and Vanilla JS** — no frameworks, no dependencies. Designed with a dark brutalist aesthetic and deployed instantly via Vercel.

![Calculator Preview](https://via.placeholder.com/340x520/12121a/ff5f3f?text=CALC)

---

## ✨ Features

- ➕ Basic arithmetic: addition, subtraction, multiplication, division
- 🔢 Decimal support with duplicate-prevention
- ± Toggle sign (positive/negative)
- % Percentage calculation
- 🧹 All-Clear (AC) reset
- 🎹 Full **keyboard support**
- 💫 Ripple animations + button feedback
- 📱 Fully responsive (mobile-friendly)
- ⚡ Zero dependencies — pure HTML/CSS/JS

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0–9` | Input digits |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Evaluate |
| `Backspace` | Delete last digit |
| `Escape` | Clear all (AC) |
| `%` | Percentage |

---

## 📁 Project Structure

```
calc/
├── index.html    # Markup & layout
├── style.css     # Styling & animations
├── script.js     # Calculator logic
└── README.md     # You're here
```

---

## 🚀 Deploying to Vercel (Step-by-Step)

### 1. Push to GitHub

```bash
# Initialize a git repo
git init
git add .
git commit -m "initial commit: calculator app"

# Create a repo on github.com, then link it
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (or sign up for free)
2. Click **"Add New Project"**
3. Select **"Import Git Repository"** and choose your GitHub repo
4. Vercel will auto-detect it as a static site — **no configuration needed**
5. Click **"Deploy"**
6. 🎉 Your site is live at `https://YOUR-PROJECT.vercel.app`

### 3. Custom Domain (optional)

In your Vercel project → **Settings → Domains** → add your custom domain.

---

## 🛠️ Local Development

No build step needed — just open the file:

```bash
# Option 1: Open directly
open index.html

# Option 2: Use a local server (recommended)
npx serve .
# or
python3 -m http.server 3000
```

---

## 📄 License

MIT — free to use, modify, and deploy.

---

Made with ♥ · Deployed on [Vercel](https://vercel.com)
