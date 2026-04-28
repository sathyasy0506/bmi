import { BMI_CATS } from '../data.js'

export function Calculator(onSubmit) {
  const section = document.createElement('section')
  section.className = 'calc-section'
  section.id = 'calculator'

  section.innerHTML = `
    <div class="container">
      <div class="eyebrow">// Step 01</div>
      <h2 class="sec-title">Calculate Your <em>BMI</em></h2>
      <div class="calc-grid">

        <!-- FORM -->
        <div class="form-card">
          <div class="form-head">
            <div class="form-head-title">Your Details</div>
            <div class="form-head-sub">Fill in your information below</div>
          </div>
          <div class="form-body">

            <div class="field">
              <label class="label" for="f-name">Name <span>(optional)</span></label>
              <input type="text" id="f-name" placeholder="e.g. Sathya M." autocomplete="off" />
            </div>

            <div class="field">
              <label class="label" for="f-age">Age <span>(years)</span></label>
              <input type="number" id="f-age" min="10" max="100" placeholder="e.g. 24" />
            </div>

            <div class="field">
              <label class="label">Gender</label>
              <div class="radio-row">
                <div class="radio-chip"><input type="radio" name="gender" id="g-male" value="male" checked /><label for="g-male">Male</label></div>
                <div class="radio-chip"><input type="radio" name="gender" id="g-female" value="female" /><label for="g-female">Female</label></div>
              </div>
            </div>

            <div class="field">
              <label class="label">Units</label>
              <div class="radio-row">
                <div class="radio-chip"><input type="radio" name="unit" id="u-metric" value="metric" checked /><label for="u-metric">Metric (cm/kg)</label></div>
                <div class="radio-chip"><input type="radio" name="unit" id="u-imperial" value="imperial" /><label for="u-imperial">Imperial (ft/lbs)</label></div>
              </div>
            </div>

            <div class="field" id="h-metric">
              <label class="label" for="f-hcm">Height <span>(cm)</span></label>
              <input type="number" id="f-hcm" min="50" max="250" placeholder="170" />
            </div>
            <div class="field hidden" id="h-imperial">
              <label class="label">Height</label>
              <div class="dual">
                <div class="dual-item">
                  <input type="number" id="f-hft" min="1" max="8" placeholder="Feet" />
                  <span class="dual-unit">ft</span>
                </div>
                <div class="dual-item">
                  <input type="number" id="f-hin" min="0" max="11" placeholder="In" />
                  <span class="dual-unit">in</span>
                </div>
              </div>
            </div>

            <div class="field" id="w-metric">
              <label class="label" for="f-wkg">Weight <span>(kg)</span></label>
              <input type="number" id="f-wkg" min="10" max="300" placeholder="65" />
            </div>
            <div class="field hidden" id="w-imperial">
              <label class="label" for="f-wlbs">Weight <span>(lbs)</span></label>
              <input type="number" id="f-wlbs" min="20" max="660" placeholder="143" />
            </div>

            <div class="field">
              <label class="label" for="f-activity">Activity Level</label>
              <select id="f-activity">
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Lightly active (1–3 days/week)</option>
                <option value="moderate" selected>Moderately active (3–5 days/week)</option>
                <option value="active">Very active (6–7 days/week)</option>
                <option value="extra">Extra active (daily hard exercise)</option>
              </select>
            </div>

            <div class="field">
              <label class="label">Dietary Preference</label>
              <div class="pref-row">
                <div class="pref-chip"><input type="radio" name="pref" id="p-veg" value="veg" checked /><label for="p-veg"><span>🥦</span>Vegetarian</label></div>
                <div class="pref-chip"><input type="radio" name="pref" id="p-nonveg" value="nonveg" /><label for="p-nonveg"><span>🍗</span>Non-Veg</label></div>
                <div class="pref-chip"><input type="radio" name="pref" id="p-vegan" value="vegan" /><label for="p-vegan"><span>🌱</span>Vegan</label></div>
              </div>
            </div>

            <div id="form-err" class="form-error hidden"></div>
            <button class="btn-submit" id="calc-btn">Calculate BMI & Get Plan →</button>
          </div>
        </div>

        <!-- INFO SIDEBAR -->
        <div class="info-sidebar">
          <div class="info-label">// BMI Categories</div>
          <div class="range-list">
            ${BMI_CATS.map(c => `
              <div class="range-item">
                <div class="range-bar" style="background:${c.color}"></div>
                <div>
                  <div class="range-name">${c.label}</div>
                  <div class="range-val">${c.range}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="formula-box">
            <div class="info-label">// Formula</div>
            <div class="formula-code">BMI = kg / m²</div>
            <p class="formula-note">BMI is a screening tool. It does not account for muscle mass or fat distribution. Consult a doctor for a full health assessment.</p>
          </div>
        </div>

      </div>
    </div>
  `

  // Unit toggle
  section.querySelectorAll('input[name="unit"]').forEach(r => {
    r.addEventListener('change', () => {
      const metric = r.value === 'metric'
      section.querySelector('#h-metric').classList.toggle('hidden', !metric)
      section.querySelector('#h-imperial').classList.toggle('hidden', metric)
      section.querySelector('#w-metric').classList.toggle('hidden', !metric)
      section.querySelector('#w-imperial').classList.toggle('hidden', metric)
    })
  })

  // Submit
  section.querySelector('#calc-btn').addEventListener('click', () => {
    const errEl = section.querySelector('#form-err')
    errEl.classList.add('hidden')

    const name     = section.querySelector('#f-name').value.trim() || 'Friend'
    const age      = parseInt(section.querySelector('#f-age').value)
    const gender   = section.querySelector('input[name="gender"]:checked').value
    const unit     = section.querySelector('input[name="unit"]:checked').value
    const activity = section.querySelector('#f-activity').value
    const pref     = section.querySelector('input[name="pref"]:checked').value

    let kg, cm
    if (unit === 'metric') {
      cm = parseFloat(section.querySelector('#f-hcm').value)
      kg = parseFloat(section.querySelector('#f-wkg').value)
    } else {
      const ft = parseFloat(section.querySelector('#f-hft').value) || 0
      const ins = parseFloat(section.querySelector('#f-hin').value) || 0
      cm = (ft * 12 + ins) * 2.54
      kg = parseFloat(section.querySelector('#f-wlbs').value) * 0.453592
    }

    const errors = []
    if (!age || age < 10 || age > 100) errors.push('Enter a valid age (10–100).')
    if (!cm || cm < 50) errors.push('Enter a valid height.')
    if (!kg || kg < 10) errors.push('Enter a valid weight.')
    if (errors.length) { errEl.textContent = errors.join(' '); errEl.classList.remove('hidden'); return }

    onSubmit({ name, age, gender, activity, pref, kg, cm })
  })

  return section
}
