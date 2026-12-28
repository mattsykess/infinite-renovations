import { Routes, Route } from 'react-router-dom'
import { services } from './data/home'
import { Header, Footer } from './Layout'
import { Hero, Why, Showcase, Reviews, Process } from './Sections'
import { Estimate, useEstimateService } from './Estimate'
import { Services } from './Services'
import { Areas } from './Areas'
import { Work } from './Work'
import { Accessibility } from './Accessibility'
import { About } from './About'
import { Contact } from './Contact'
import { Privacy } from './Privacy'
import { House } from 'lucide-react'
import { Action } from './ui/Primitives'
import { nativeContent, pageContent } from './site'

function NotFound() {
  return (
    <div className="px-3 sm:px-7">
      <section className="panel max-w-3xl!">
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-1 font-heading text-8xl leading-none font-bold text-brand sm:text-9xl"
        >
          4<House className="size-[0.82em]" strokeWidth={1.8} />4
        </div>
        <h1 className="mt-5 mb-3 leading-tight">
          <span className="sr-only">404 — </span>Page not found
        </h1>
        <p>The link may be outdated, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Action icon="house" href="/">Back to home</Action>
          <a className="font-bold text-brand underline underline-offset-4" href={services.find((service) => service.id === 'basement')!.path}>
            Browse basement finishing
          </a>
        </div>
      </section>
    </div>
  )
}

function Home() {
  const { service, choose } = useEstimateService()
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
      {nativeContent !== undefined ? (
        <main id="main" data-native="" dangerouslySetInnerHTML={{ __html: nativeContent }} />
      ) : (
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about/" element={<About />} />
            <Route path="/testimonials/" element={<About />} />
            <Route path="/ryan/" element={<About />} />
            <Route path="/contact/" element={<Contact />} />
            <Route path="/privacy-policy/" element={<Privacy />} />
            {services.map((service) => (
              <Route key={service.id} path={service.path} element={<Services service={service} />} />
            ))}
            <Route path="/completed-work/" element={<Work />} />
            <Route path="/service-areas/" element={<Areas />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          {pageContent && (
            <div id="wp-page-content" className="panel text-left" dangerouslySetInnerHTML={{ __html: pageContent }} />
          )}
        </main>
      )}
      <Footer />
    </>
  )
}
