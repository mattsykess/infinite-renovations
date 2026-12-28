import { asset } from './site'
import { Action, GoogleMark } from './ui/Primitives'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  ChevronsLeftRight,
  Clock,
  ClipboardList,
  MapPin,
} from 'lucide-react'
import { services, steps, socials } from './data/home'
import { reviews } from './data/reviews'
import { EstimateLink } from './Layout'
import { Eyebrow } from './ui/Primitives'
import { business } from './data/business'
import { CarouselClock } from './ui/CarouselClock'

export function Hero() {
  return (
    <section className="hero">
      <h1>Home Remodeling &amp; Interior Renovation in Chicagoland</h1>
      <p className="font-heading text-lg font-bold sm:text-2xl">
        Kitchens, bathrooms, basement finishing, flooring &amp; more
      </p>
      <div className="hero-label">
        Serving Chicago &amp; the suburbs since {business.since}
      </div>
      <EstimateLink />
    </section>
  )
}

export function Showcase({
  initial,
  choose,
}: {
  initial: number
  choose: (value: string) => void
}) {
  const [index, set] = useState(initial)
  const [vertical, orient] = useState(false)
  useEffect(() => {
    const media = matchMedia('(min-width: 768px)')
    function update() {
      orient(media.matches)
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const service = services[index]!
  return (
    <section id="services" className="panel auto-carousel">
      <Eyebrow>What We Do</Eyebrow>
      <h2>Home Remodeling &amp; Interior Renovation</h2>
      <p>Explore our six services and choose the one that fits your project.</p>
      <div
        className="showcase"
        style={{
          backgroundColor: [
            '#735844',
            '#265061',
            '#473d35',
            '#714726',
            '#345467',
            '#364759',
          ][index],
        }}
      >
        {services.map((item, i) => (
          <img key={item.id} src={asset(`/${item.id}-showcase.webp`)} alt="" className={index === i ? 'is-active' : ''} />
        ))}
        <div
          role="tablist"
          aria-label="Services"
          aria-orientation={vertical ? 'vertical' : 'horizontal'}
          onKeyDown={(e) => {
            const next = (
              {
                ArrowDown: index + 1,
                ArrowRight: index + 1,
                ArrowUp: index - 1,
                ArrowLeft: index - 1,
                Home: 0,
                End: 5,
              } as Record<string, number>
            )[e.key]
            if (next === undefined) return
            e.preventDefault()
            const i = (next + 6) % 6
            set(i)
            document.getElementById('tab-' + i)?.focus()
          }}
        >
          {services.map((s, i) => (
            <button
              role="tab"
              key={s.id}
              id={'tab-' + i}
              aria-selected={index === i}
              aria-controls="service-panel"
              tabIndex={index === i ? 0 : -1}
              onClick={() => set(i)}
            >
              {s.tab}
            </button>
          ))}
        </div>
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={'tab-' + index}
        >
          <h3>{service.title}</h3>
          <ul>
            {service.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4">
            <div onClick={() => choose(service.title)}>
              <EstimateLink />
            </div>
            <a className="text-sm font-bold underline underline-offset-4" href={service.path}>
              View service details
            </a>
          </div>
        </div>
      </div>
      <CarouselClock reset={index} onAdvance={() => set((value) => (value + 1) % services.length)} />
    </section>
  )
}

export const proofs = [
  [
    Clock,
    'Serving since ' + business.since,
    'Local experience in Chicagoland.',
  ],
  [MapPin, 'Based in Schaumburg', 'A local team for your home project.'],
  [ClipboardList, 'Free estimates', 'Tell us about your plans to get started.'],
  [CheckCircle, 'Prompt replies', 'We’ll reply within one business day.'],
] as const

export function Why() {
  const [value, set] = useState(50)
  return (
    <section id="about" className="panel why">
      <div
        className="comparison"
        role="group"
        aria-label="Kitchen remodel concept, before and after"
      >
        <div style={{ clipPath: 'inset(0 ' + (100 - value) + '% 0 0)' }} />
        <span>Before</span>
        <span>After</span>
        <i style={{ left: value + '%' }}>
          <ChevronsLeftRight />
        </i>
        <input
          type="range"
          min="0"
          max="100"
          aria-label="Show more of the kitchen before remodeling"
          aria-valuetext={value + '% before'}
          value={value}
          onChange={(e) => set(Number(e.target.value))}
        />
      </div>
      <div className="why-copy">
        <Eyebrow>Why Choose Us</Eyebrow>
        <h2>The Right Contractor Makes All the Difference</h2>
        <p>
          From a single room to a full interior renovation, start with a
          conversation about your space, priorities and budget.
        </p>
        <div className="proofs">
          {proofs.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <h3>Ready to transform your home?</h3>
          <EstimateLink />
        </div>
      </div>
    </section>
  )
}

const stepPhotos = ['inspection', 'estimate', 'protection', 'installation', 'walkthrough']
export function Process() {
  const [active, set] = useState(0)
  const [visible, setVisible] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [restart, setRestart] = useState(0)
  const cards = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(Boolean(entry?.isIntersecting))
    })
    observer.observe(cards.current!)
    const visibility = () => setHidden(document.hidden)
    visibility()
    document.addEventListener('visibilitychange', visibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return (
    <section className="panel">
      <Eyebrow>How It Works</Eyebrow>
      <h2>Simple. Transparent. Done Right.</h2>
      <p>See what happens from the first visit to the final walkthrough.</p>
      <p className="mt-5 text-left text-sm font-semibold">
        Step {active + 1} of {steps.length}
      </p>
      <div className="steps" ref={cards} data-paused={hidden || !visible}>
        {steps.map(([title, body], i) => {
          return (
            <button
              key={title}
              aria-expanded={active === i}
              onClick={() => {
                set(i)
                setRestart((value) => value + 1)
              }}
            >
              <img src={asset(`/${stepPhotos[i]}.webp`)} alt="" loading="lazy" />
              <b>{i + 1}</b>
              <strong>{title}</strong>
              {active === i && (
                <>
                  <span>{body}</span>
                  <i
                    key={restart}
                    className="step-progress"
                    aria-hidden="true"
                    onAnimationEnd={() => set((current) => (current + 1) % steps.length)}
                  />
                </>
              )}
            </button>
          )
        })}
      </div>
      <EstimateLink />
    </section>
  )
}

export function Reviews() {
  const [current, set] = useState(1)
  return (
    <section className="panel auto-carousel" id="testimonials">
      <Eyebrow>What Clients Say</Eyebrow>
      <h2>What Our Customers Say</h2>
      <div className="reviews" aria-live="off" aria-label="Customer reviews" aria-roledescription="carousel">
        {reviews.map(({ name, text, rating }, i) => {
          const position = (i - current + 3) % 3
          return (
            <article
              key={name}
              data-position={position}
              aria-hidden={position !== 0}
            >
              <div className="flex justify-between">
                <span className="text-amber-500" aria-label={rating + ' stars'}>
                  {'★'.repeat(rating)}
                </span>
                <b className="text-brand">G</b>
              </div>
              <blockquote>“{text}”</blockquote>
              <div className="reviewer">
                <b>{name[0]}</b>
                <div>
                  <strong>{name}</strong>
                  <p>Google Review</p>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="controls">
        <button
          aria-label="Previous review"
          onClick={() => set((current + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        {reviews.map((review, i) => (
          <button
            key={review.name}
            aria-label={'Review by ' + review.name}
            aria-pressed={current === i}
            onClick={() => set(i)}
          >
            <span />
          </button>
        ))}
        <button aria-label="Next review" onClick={() => set((current + 1) % 3)}>
          <ArrowRight />
        </button>
      </div>
      <CarouselClock reset={current} onAdvance={() => set((value) => (value + 1) % reviews.length)} />
      <div className="review-actions">
        <Action icon="star" href="/testimonials/">
          See All Testimonials
        </Action>
        <a
          href={socials.Google}
          className="google-reviews"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="See more reviews on Google"
        >
          <span aria-hidden="true" className="text-xs text-amber-300">
            &#9733;
          </span>
          See More Reviews
          <span className="ml-1 grid size-6 place-items-center rounded-full bg-white shadow">
            <GoogleMark />
          </span>
        </a>
      </div>
    </section>
  )
}
