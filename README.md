# Ronniesha Tirumalasetty: portfolio

Live: https://macr0nnie.github.io/Portfolio/

Plain HTML, CSS and JavaScript, with no build step. GitHub Pages serves the `main` branch.

- Contact form: [EmailJS](https://www.emailjs.com/), loaded from a CDN
- 3D skills bookshelf: [Spline](https://spline.design/), loaded only when you scroll to it

## Run it locally

1. Clone the repo and switch to the branch you want:
   ```bash
   git clone https://github.com/macr0nnie/Portfolio.git
   cd Portfolio
   git checkout revamp      # or main
   ```
2. Start a local server, using either option:
   - VS Code: right-click `index.html` and choose **Open with Live Server**
   - Terminal: `python3 -m http.server 8000`, then open http://localhost:8000
3. Edit, save, and refresh the browser.

## Files

| File | What it holds |
|---|---|
| `index.html` | The main page: hero, featured work, experience, skills, certifications, Hire me, Work with me, About, Contact |
| `art.html` | Art gallery |
| `style.css` | All styles. Colours are CSS variables at the top. |
| `scripts.js` | Contact form |
| `static/` | Images, resume, and the Spline source files |

The pre-revamp site is saved on the `old-main-dec-2026` branch.
