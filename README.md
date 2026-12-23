# Samarth Sagar — Developer Portfolio

A responsive single-page personal developer portfolio built with the **Graphite & Platinum (Swiss Horizontal Grid)** design system.

Designed for clarity, restraint, and fast loading—using pure semantic HTML5, modern CSS3, and vanilla JavaScript with zero frameworks or build tools.

## Live Features

- **Graphite & Platinum Design System**: Dark alternating surface bands (`#17191D`, `#1C1F24`, `#21252B`), hairline borders (`#292D33` brightening to `#8D939C` on hover), high-contrast text (`#E5E7EB`, `#C0C3C8`, `#8D939C`), and platinum accents (`#D1D5DB`). No neon colors, glowing borders, heavy gradients, or fake skill percentage bars.
- **Swiss Horizontal Grid Typography**: `Inter` for headings and body copy paired with `JetBrains Mono` for numbered section eyebrows (`01 / ABOUT` through `05 / CONTACT`).
- **Responsive Navigation & Breakpoints**:
  - **Desktop (`>= 1024px`)**: Centered `1200px` max-width container, full sticky top nav, 4/8 split for About, Education, and Contact, 3-column Skills grid, and 2-column equal-height Projects grid.
  - **Tablet (`768px–1023px`)**: Compact spacing, streamlined nav spacing, and balanced 2+1 Skills layout.
  - **Mobile (`< 768px`)**: Stacked single-column layout, `20px` horizontal padding, and an accessible hamburger drawer (`aria-expanded`) that auto-closes on link click, `Escape`, or resize.
- **Accessible Interactions**: Skip-to-content link, crisp platinum `:focus-visible` rings, `IntersectionObserver` active section highlighting, reduced-motion-aware smooth anchor scrolling, `prefers-reduced-motion: reduce` support, and a one-click copy-email helper with `aria-live="polite"` status feedback.

## Tech Stack

- **Markup**: Semantic HTML5
- **Styling**: Modern CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries)
- **Interactivity**: Vanilla JavaScript (ES6+)
- **Visual Assets**: Lightweight monochrome inline/external SVGs

## Featured Projects

- **[Study-Mate-AI](https://github.com/samarthofficial14-byte/study-mate-ai)** — An AI-powered study assistant designed to organize course material, summarize lengthy notes, and generate focused revision questions from study documents.
  - Tech stack: `Python`, `LLM Integration`, `NLP`, `HTML / CSS / JS`
- **[Flash-Flood-Prediction](https://github.com/samarthofficial14-byte/flash-flood-prediction)** — A machine-learning and data-driven prediction system analyzing rainfall intensity, terrain attributes, and historical runoff data to classify flash flood risk levels.
  - Tech stack: `Python`, `Scikit-learn`, `Pandas & NumPy`, `Data Analysis`

## File / Folder Structure

```text
developer-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── study-mate-ai.svg
│   │   └── flash-flood-prediction.svg
│   └── icons/
│       └── favicon.svg
├── .gitignore
└── README.md
```

## Local Setup

1. Clone this repository or open the `developer-portfolio/` folder:

   ```bash
   git clone https://github.com/samarthofficial14-byte/developer-portfolio.git
   cd developer-portfolio
   ```

2. Open `index.html` directly in your browser, **or** serve it locally for accurate clipboard and anchor behavior:

   ```bash
   # Using Python 3
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

   *(Alternatively, use the VS Code Live Server extension.)*

## Personalizing Remaining Placeholders

Before submitting your live URL, update these remaining placeholders in `index.html`:

- **Live Demo links (`#projects`)**: Replace the `#` links once your projects are deployed.
- **LinkedIn & Email (`#contact`)**: Replace `your-username` and `samarth.sagar@example.com` with your real LinkedIn URL and email address.

## Deployment

### GitHub

1. Create a new empty repository named `developer-portfolio` under [`samarthofficial14-byte`](https://github.com/samarthofficial14-byte).
2. From inside `developer-portfolio/`, run:

   ```bash
   git remote add origin https://github.com/samarthofficial14-byte/developer-portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. *(Optional)* Enable **GitHub Pages** via **Settings → Pages → Build and deployment → Deploy from a branch** (`main` / `(root)`).

### Vercel

#### Option A: Vercel Web Dashboard (Recommended)
1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import `samarthofficial14-byte/developer-portfolio`.
3. Keep **Framework Preset** as **Other** and **Root Directory** as `./` (no build command or output directory needed).
4. Click **Deploy**. Every push to `main` will automatically redeploy.

#### Option B: Vercel CLI
```bash
npm i -g vercel
cd developer-portfolio
vercel login
vercel --prod
```
