import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Header, Footer } from './Layout'
import { Hero, Why, Showcase, Reviews, Process } from './Sections'
import { Estimate } from './Estimate'
import { Services } from './Services'
import { Areas } from './Areas'
import { Work } from './Work'
import { Accessibility } from './Accessibility'
import { About } from './About'

function Home() {
  const [service, choose] = useState('')
  return (
    <>
      <Hero />
      <div className="px-3 sm:px-7">
        <Showcase initial={0} choose={choose} />
        <Why />
        <Process />
        <Reviews />
        <Estimate service={service} choose={choose} />
      </div>
    </>
  )
}

export function Pages() {
  return (
    <>
      <Accessibility />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/" element={<About />} />
          <Route path="/services/" element={<Services />} />
          <Route path="/completed-work/" element={<Work />} />
          <Route path="/service-areas/" element={<Areas />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
