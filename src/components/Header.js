export function Header() {
  const el = document.createElement('header')
  el.innerHTML = `
    <div class="header-inner">
      <a class="logo" href="#">
        <span class="logo-badge">BMI</span>
        Diet Planner
      </a>
      <nav class="nav-links">
        <a href="#calculator">Calculator</a>
        <a href="#results">Results</a>
      </nav>
    </div>
  `
  return el
}
