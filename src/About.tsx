import {GoogleMark} from './ui/Primitives'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  CalendarCheck,
  CircleCheck,
  Clock,
  Hammer,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react'
import { business as b, callUrl, ryanEmail } from './data/business'
import { testimonials } from './data/reviews'
import { Action, Eyebrow } from './ui/Primitives'
import { EstimateLink } from './Layout'

const values = [
  [
    Hammer,
    'Craftsmanship',
    'The details you see every day matter, from tile joints to the fit of a door.',
  ],
  [
    ShieldCheck,
    'Integrity',
    'We explain what needs attention and talk through your options.',
  ],
  [
    CircleCheck,
    'Accountability',
    'We walk through the finished space with you and listen to your feedback.',
  ],
  [
    Clock,
    'Reliability',
    'We discuss timing and keep you informed as work progresses.',
  ],
] as const

function Story() {
  return (
    <div className="story">
      <div className="about-banner">
        <h1>About {b.name}</h1>
        <p>Serving Chicagoland homeowners since {b.since}</p>
      </div>
      <section className="panel grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-left">
          <Eyebrow>Our Story</Eyebrow>
          <h2>A local team for the place you call home</h2>
          <p>
            Based in Schaumburg, Infinite Renovations helps homeowners across
            Chicagoland make better use of the space they already have.
          </p>
          <p>
            Sometimes that means turning an unfinished basement into a family
            room. Sometimes it’s as simple as fixing a sticking door or
            repainting the living room. We start by asking what you’d like to
            change and how you use the space.
          </p>
          <Action icon="message" href="/about/#ryan">
            Connect with Ryan
          </Action>
        </div>
        <img
          className="mx-auto w-full max-w-80 rounded-xl"
          src="/ryan-owner.png"
          alt="Ryan, owner of Infinite Renovations"
        />
      </section>
      <section className="panel">
        <Eyebrow>The Infinite Difference</Eyebrow>
        <h2>A closer look before work begins</h2>
        <p>
          During an on-site visit, we take measurements, check the surfaces
          involved and talk through your priorities. Your free estimate gives us
          a starting point for discussing materials, timing and budget.
        </p>
        <div className="my-8 grid gap-4 text-left md:grid-cols-3">
          {[
            [
              'Walk the space',
              'Show us what works, what gets in the way and what you?d like to keep.',
            ],
            [
              'Review the scope',
              'Discuss which surfaces, fixtures and finishes to repair or replace.',
            ],
            [
              'Plan the work',
              'Talk through the order of the work and which rooms you?ll need to access.',
            ],
          ].map(([title, body], i) => (
            <article
              key={title}
              className="rounded-lg bg-white p-6 shadow-panel"
            >
              <span className="font-heading text-3xl font-bold text-brand">
                0{i + 1}
              </span>
              <h3 className="my-3 text-lg">{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <h2>What to expect during renovation</h2>
        <p className="mx-auto max-w-xl">
          We prepare the room and protect nearby surfaces. When the work is
          complete, we walk through the space together so you can check the
          details and ask questions.
        </p>
      </section>
      <section className="panel">
        <h2>What We Stand For</h2>
        <div className="grid gap-5 py-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([Icon, title, body]) => (
            <article className="rounded-lg bg-mist p-5" key={title}>
              <Icon className="text-brand" />
              <h3 className="my-3 text-lg">{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <Action icon="message" href="/about/#testimonials">
          Read testimonials
        </Action>
      </section>
      <section className="panel">
        <h2>Ready to take the next step?</h2>
        <EstimateLink />
      </section>
    </div>
  )
}

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <span
      className="flex justify-center gap-1 text-amber-400"
      aria-hidden="true"
    >
      {Array.from({ length: rating }, (_, i) => (
        <Star key={i} size="1em" fill="currentColor" />
      ))}
    </span>
  )
}

function ReviewIntro() {
  const average =
    testimonials.reduce((sum, item) => sum + item.rating, 0) /
    testimonials.length
  return (
    <>
      <div className="review-intro">
        <div aria-hidden="true" className="ornaments">
          {testimonials.slice(1, 5).map((item) => (
            <div key={item.name}>
              <Stars rating={item.rating} />
              <p>?{item.text.split('. ')[0]}??</p>
              <b>{item.name} ? Google</b>
            </div>
          ))}
        </div>
        <Eyebrow>About / Testimonials</Eyebrow>
        <h1>What Our Customers Say</h1>
        <div className="my-4 text-2xl drop-shadow-md">
          <Stars />
        </div>
        <p className="mx-auto max-w-lg text-base font-medium">
          Read what Chicagoland homeowners shared on Google about working with
          Infinite Renovations.
        </p>
      </div>
      <div className="review-stats">
        <div>
          <strong>{average.toFixed(1)}</strong>
          <Stars />
          <span>Average of featured reviews</span>
        </div>
        <div>
          <strong>100+</strong>
          <span>
            Reviews across platforms
            <br />
            [TO CONFIRM]
          </span>
        </div>
        <a
          href="https://www.google.com/maps/place/?q=place_id:ChIJNem-zV8ND4gRe1vpOavTGGw"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GoogleMark/>
          Leave Us a Review
        </a>
      </div>
    </>
  )
}

function Testimonials() {
  return (
    <section id="testimonials">
      <ReviewIntro />
      <div className="wall">
        <Eyebrow>Customer Reviews</Eyebrow>
        <h2>Trusted by Chicagoland Families</h2>
        <p>Read what customers shared about their projects on Google.</p>
        <div className="grid gap-5 mt-10 text-left md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((r) => (
            <article key={r.name}>
              <div className="flex items-center justify-between">
                <span
                  aria-label={r.rating + ' stars'}
                  className="tracking-wider text-amber-400"
                >
                  {'★'.repeat(r.rating)}
                </span>
                <small className="rounded-full bg-paper px-2 font-bold tracking-widest text-royal">
                  G · GOOGLE
                </small>
              </div>
              <h3>
                <Zap size={13} className="shrink-0 fill-brand text-brand" />
                {r.highlight}
              </h3>
              <blockquote>“{r.text}”</blockquote>
              <strong>{r.name}</strong>
            </article>
          ))}
        </div>
        <div className="mt-9">
          <EstimateLink />
        </div>
      </div>
    </section>
  )
}

const contact = [
  [Phone, 'Call or text Ryan', b.phone, 'Call now', callUrl],
  [Mail, 'Send an email', ryanEmail, 'Send email', 'mailto:' + ryanEmail],
  [
    CalendarCheck,
    'Set an appointment',
    'Discuss your project',
    'Request a time',
    'mailto:' + ryanEmail + '?subject=Project%20walkthrough%20request',
  ],
] as const

function Ryan() {
  return (
    <section id="ryan">
      <div className="about-banner">
        <img
          className="mx-auto mb-5 size-28 rounded-full border-4 border-blueprint"
          src="/ryan-owner.png"
          alt="Ryan"
        />
        <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1 text-xs font-bold uppercase">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          Owner · Infinite Renovations
        </span>
        <h2>Hi, I’m Ryan.</h2>
        <p>
          I founded Infinite Renovations to give Chicagoland homeowners a
          contractor who’s honest, shows up on time, and stands behind every
          job. When you reach out, you’re talking directly to me.
        </p>
        <div className="mt-8">
          <Action icon="message" href="#reach">
            Let’s talk
          </Action>
        </div>
      </div>
      <section id="reach" className="panel">
        <Eyebrow>Reach Out</Eyebrow>
        <h2>Connect Directly with Ryan</h2>
        <p>Pick the way that works best for you.</p>
        <div className="direct">
          {contact.map(([Icon, title, detail, label, url]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{detail}</p>
              <a href={url}>{label}</a>
            </article>
          ))}
        </div>
      </section>
      <section className="panel grid gap-8 md:grid-cols-2 items-center">
        <div className="text-left">
          <Eyebrow>Why Work With Me</Eyebrow>
          <h2>Personal attention from start to finish</h2>
          <p>
            I built this company on word of mouth and neighbors recommending us
            to neighbors. Every project has my name on it, so every project gets
            my full attention.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'Locally owned in Schaumburg',
              'I personally oversee every project',
              'Free estimates',
              'Serving Chicagoland since ' + b.since,
              'You can call me directly',
            ].map((line) => (
              <li className="flex items-center gap-2" key={line}>
                <CircleCheck size={15} className="text-brand" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <figure className="rounded-xl border-l-3 border-royal bg-white p-7 text-left shadow-panel">
          <MessageSquare className="text-royal" />
          <blockquote className="my-5 font-heading text-xl font-bold text-heading">
            “My goal is simple: deliver the kind of work I’d want done on my own
            home.”
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <img
              className="size-10 rounded-full"
              src="/ryan-owner.png"
              alt=""
            />
            <div>
              <b>Ryan</b>
              <br />
              Owner, Infinite Renovations
            </div>
          </figcaption>
        </figure>
      </section>
      <section className="panel">
        <h2>Ready to Get Started?</h2>
        <p className="mb-6">
          Tell me about your project. I’ll reply within one business day.
        </p>
        <EstimateLink />
      </section>
    </section>
  )
}

export function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#reach') document.getElementById('reach')?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])
  return (
    <div className="about-page">
      <Story />
      <Testimonials />
      <Ryan />
    </div>
  )
}
