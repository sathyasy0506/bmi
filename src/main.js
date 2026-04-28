import './style.css'
import { Header }     from './components/Header.js'
import { Hero }       from './components/Hero.js'
import { Calculator } from './components/Calculator.js'
import { Results }    from './components/Results.js'
import { Footer }     from './components/Footer.js'

const app = document.getElementById('app')

const resultsComp = Results(() => {
  // Recalculate: hide results, show calculator, scroll up
  resultsComp.classList.add('hidden')
  calcSection.classList.remove('hidden')
  calcSection.scrollIntoView({ behavior: 'smooth' })
})

const calcSection = Calculator((data) => {
  // On submit: hide calculator, render & show results
  calcSection.classList.add('hidden')
  resultsComp.render(data)
})

app.appendChild(Header())
app.appendChild(Hero())
app.appendChild(calcSection)
app.appendChild(resultsComp)
app.appendChild(Footer())
