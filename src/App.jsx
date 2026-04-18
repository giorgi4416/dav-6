import { useState } from 'react'
import './App.css'
import HiddenWord from './components/HiddenWord'
import Timer from './components/Timer'

function App() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <button className="theme-btn" onClick={() => setDark(prev => !prev)}>
        {dark ? '☀️ Light' : '🌙 Dark'}
      </button>
      <HiddenWord />
      <Timer />
    </div>
  )
}

export default App