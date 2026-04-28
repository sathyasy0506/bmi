export function Hero() {
  const el = document.createElement('section')
  el.className = 'hero'
  el.innerHTML = `
    <div class="hero-bg-text">BMI</div>
    <div class="hero-content">
      <div class="hero-tag">Free · No sign-up · Instant results</div>
      <h1 class="hero-h1">
        Know Your BMI.<br>
        <span class="hi">Eat Right.</span>
      </h1>
      <p class="hero-p">
        Enter your height, weight, and dietary preference — get your BMI score instantly
        and a personalised meal plan specific to your category.
      </p>
      <div class="hero-actions">
        <a href="#calculator" class="btn-amber">Get My Plan ↓</a>
        <div class="hero-chips">
          <span class="hero-chip-item" style="color:#67e8f9">● Underweight</span>
          <span class="hero-chip-item" style="color:#34d399">● Normal</span>
          <span class="hero-chip-item" style="color:#f59e0b">● Overweight</span>
          <span class="hero-chip-item" style="color:#f87171">● Obese</span>
        </div>
      </div>
    </div>
  `
  return el
}

