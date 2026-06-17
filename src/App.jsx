import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Logo from './assets/components/logo'

function App() {
  const [count, setCount] = useState(0)

return (
  <>
  <Logo teks={'hahaha'}/>
  <h1>Welcome to My App</h1>
  <p>haloo guys</p>
  <h3>hahahahahaha</h3>
  </>
)
}

export default App
