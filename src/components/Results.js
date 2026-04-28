import { PLANS, calcBMI, calcBMR, getCat, ACTIVITY, idealRange } from '../data.js'

export function Results(onRecalc) {
  const section = document.createElement('section')
  section.className = 'results-section hidden'
  section.id = 'results'
  section.innerHTML = `<div class="container" id="results-inner"></div>`

  section.render = (data) => {
    const { name, age, gender, activity, pref, kg, cm } = data
    const bmi  = calcBMI(kg, cm)
    const cat  = getCat(bmi)
    const plan = PLANS[cat]
    const dietPlan = plan[pref]

    const bmr  = calcBMR(kg, cm, age, gender)
    const tdee = Math.round(bmr * ACTIVITY[activity])
    const prefLabel = { veg: 'Vegetarian', nonveg: 'Non-Vegetarian', vegan: 'Vegan' }[pref]

    section.querySelector('#results-inner').innerHTML = `

      <!-- ⚠️ DISCLAIMER BANNER -->
      <div class="disclaimer-banner">
        <span class="disclaimer-icon">⚕️</span>
        <div>
          <strong>For informational purposes only. Not medical advice.</strong>
          This diet plan is a general guide based on your BMI category. It is not a substitute for advice from a qualified doctor or registered dietitian. If you have any medical conditions, please consult a healthcare professional before making dietary changes.
        </div>
      </div>

      <div class="eyebrow">// Your Results</div>
      <h2 class="sec-title">Hi ${name.split(' ')[0]}, here's your <em>plan.</em></h2>

      <!-- Score row -->
      <div class="score-row">
        <div class="score-left">
          <div class="score-mono">// BMI Score</div>
          <div class="score-num" style="color:${plan.color}">${bmi}</div>
          <div class="score-cat" style="color:${plan.color}">${plan.label}</div>
          <div class="score-note">Range: ${plan.range}</div>
          <div class="score-advice">${plan.advice}</div>
        </div>
        <div class="score-right">
          <div class="stat-box">
            <div class="stat-mono">// Maintenance Calories</div>
            <div class="stat-val">${tdee} kcal/day</div>
          </div>
          <div class="stat-box">
            <div class="stat-mono">// Ideal Weight</div>
            <div class="stat-val">${idealRange(cm)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-mono">// BMR</div>
            <div class="stat-val">${bmr} kcal</div>
          </div>
          <div class="stat-box">
            <div class="stat-mono">// Diet Type</div>
            <div class="stat-val">${prefLabel}</div>
          </div>
        </div>
      </div>

      <!-- Plan description -->
      <div class="plan-desc">
        <span class="plan-desc-icon">📋</span>
        ${dietPlan.description}
      </div>

      <!-- Meals -->
      <div class="meals-wrap">
        <div class="meals-header">
          <div class="meals-title">Daily Meal Plan</div>
          <div class="meals-sub">${plan.label} · ${prefLabel}</div>
        </div>
        <div class="meals-grid">
          ${dietPlan.meals.map(m => `
            <div class="meal-col">
              <div class="meal-time">${m.time}</div>
              <div class="meal-name">${m.name}</div>
              <div class="meal-items">
                ${m.items.map(item => `<div class="meal-item"><span class="mi-dot"></span>${item}</div>`).join('')}
              </div>
              <div class="meal-kcal">~${m.kcal} kcal</div>
            </div>
          `).join('')}
        </div>
        <!-- Snacks row -->
        <div class="snacks-row">
          <div class="strip-head">// Recommended Snacks</div>
          <div class="strip-body snacks-body">
            ${dietPlan.snacks.map(s => `<div class="snack-item"><span class="snack-dot">→</span>${s}</div>`).join('')}
          </div>
        </div>
      </div>

      <!-- Avoid -->
      <div class="avoid-strip">
        <div class="strip-head">// Avoid These</div>
        <div class="strip-body">
          <div class="avoid-pills">
            ${dietPlan.avoid.map(a => `<span class="avoid-pill">${a}</span>`).join('')}
          </div>
        </div>
      </div>

      <!-- Tips -->
      <div class="tips-strip">
        <div class="strip-head">// Tips for Your Category</div>
        <div class="strip-body">
          <div class="tips-row">
            ${dietPlan.tips.map(t => `
              <div class="tip-item"><span class="tip-bullet">→</span>${t}</div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Bottom disclaimer -->
      <div class="disclaimer-footer">
        ⚕️ <strong>Remember:</strong> This plan is generated automatically based on your BMI. Individual needs vary. Always seek advice from a qualified healthcare professional before making major dietary or lifestyle changes.
      </div>

      <button class="btn-recalc" id="recalc-btn">← Recalculate</button>
    `

    section.querySelector('#recalc-btn').addEventListener('click', onRecalc)
    section.classList.remove('hidden')
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return section
}

