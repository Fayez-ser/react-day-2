import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Header'
import Footer from './Footer'

function App() {
  const name = "Fayez";

  return (
    <div className='container'>
      <Header />
      <h2>Hello {name}</h2>
      <p>Welcome to React</p>
      <Footer />
    </div>
  )
}

export default App
