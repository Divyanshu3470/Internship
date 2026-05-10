import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/about'
import Services from '../components/services'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

function Home() {
  return (
    <div >
      <Navbar />
      <Hero/>
      <About/>
      <Services/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Home
