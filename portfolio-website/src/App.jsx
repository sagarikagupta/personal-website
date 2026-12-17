import { useState } from 'react'
import Main from './components/Main'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import Projects from './components/Projects'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ReactParticles from './components/ReactParticles'
import Reveal from './components/Reveal'
import BackToTop from './components/BackToTop'


function App() {

  return (
    <div style={{ position: 'relative' }}>
      <Navbar />
      <ReactParticles />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Main />
      </div>
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Reveal><About /></Reveal>
        <Reveal><Experience /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><Contact /></Reveal>
        <Footer />
        <BackToTop />
      </div>
      
    </div>
  );

}

export default App
