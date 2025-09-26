import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Nedbank from './components/Nedbank'
import Gold from './components/Gold'
import Venture from './components/Venture'
import Andela from './components/Andela'
import BRCK from './components/Brick'
import Cyton from './components/Cyton'
import Yielloh from './components/Yielloh'
import Logo from './components/Logo'
import Tales from './components/Tales'
import Case from './Case'

function page() {
  return (
    <>
      <Navbar />
      <Hero />
      <Case/>
      <Nedbank/>
      <Gold/>
      <Venture/>
      <Andela/>
      <BRCK/>
      <Cyton/>
      <Yielloh/>
      <Tales/>
      <Logo/>
      <Footer />
     
    </>
  )
}

export default page