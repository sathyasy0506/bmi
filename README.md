# BMI-Based Diet Plan System

A web app that calculates your BMI and gives you a personalised diet plan based on your weight category and dietary preference — instantly, with no page reload.

---

## What It Does

1. Enter your height, weight, age, gender, and activity level
2. Choose your dietary preference — Vegetarian, Non-Veg, or Vegan
3. Get your BMI score and a full daily meal plan instantly

---

## BMI Categories

| Category | BMI Range |
|---|---|
| Underweight | Below 18.5 |
| Normal Weight | 18.5 – 24.9 |
| Overweight | 25.0 – 29.9 |
| Obese | 30.0 and above |

12 unique plans in total — one for each category and dietary preference.

---

## Tech Stack

<p>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="48" height="48" alt="HTML5" title="HTML5" />
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="48" height="48" alt="CSS3" title="CSS3" />
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" height="48" alt="JavaScript" title="JavaScript" />
  &nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="48" height="48" alt="Vite" title="Vite" />
</p>

---

## Run Locally

```bash
git clone https://github.com/sathyasy0506/bmi-diet-planner.git
cd bmi-diet-planner
npm install
npm run dev
```

For production:

```bash
npm run build
```

Upload the `dist/` folder to any static host — Netlify, Vercel, or a server.

---

## Project Structure

```
src/
├── main.js            # Mounts all components
├── data.js            # BMI logic and all diet plan data
├── style.css          # All styles
└── components/
    ├── Header.js
    ├── Hero.js
    ├── Calculator.js  # Form and validation
    ├── Results.js     # Diet plan output
    └── Footer.js
```

---

> ⚕️ For informational purposes only. Not medical advice.

---

**Built by [Sathya M.](https://github.com/sathyasy0506)**
