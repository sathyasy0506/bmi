export function Footer() {
  const el = document.createElement('footer')
  el.innerHTML = `
    <div class="footer-inner">
      <span>// BMI Diet Planner — Built by Sathya M.</span>
      <span>For informational purposes only. Not medical advice.</span>
    </div>
  `
  return el
}
