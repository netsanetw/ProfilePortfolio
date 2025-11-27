// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import './index.css';
import Home from './assets/component/Home'
import Skill from './assets/component/Skills';
import Education from './assets/component/Education';
import About from './assets/component/About';
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>

      <section id="home"><Home /></section>
      <section id="education"><Education /></section>
      <section id="skills"><Skill /></section>        {/* ← MUST have this id */}
      <section id="about"><About /></section>



    </>
  )

}
export default App;
