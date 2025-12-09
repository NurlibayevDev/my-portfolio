import React from 'react'
import Navbar from "./Components/Navbar/Navbar"
import About from "./Components/About/About"
import Contact from "./Components/Contact/Contact"
import Hero from "./Components/Hero/Hero"
import Projects from "./Components/Projects/Project"
import Footer from "./Components/Footer/Footer"
import './App.css'


const App = () => {
  return (
    <div>
      <Navbar />
      <About />
      <Contact />
      <Hero />
      <Projects />
      <Footer />
    </div>
  )
}

export default App
