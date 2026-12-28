import { asset } from './site'
import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { business, callUrl } from './data/business'
import { Estimate, useEstimateService } from './Estimate'
import { proofs } from './Sections'
import { Action, Eyebrow } from './ui/Primitives'

const address = encodeURIComponent(business.address)
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + address
const details = [
  [Phone, 'Phone', business.phone, callUrl],
  [Mail, 'Email', business.email, 'mailto:' + business.email],
  [MapPin, 'Office', business.address, mapUrl],
  [Clock, 'Business hours', business.hours, null],
] as const

function LocationPanel() {
  const [office, setOffice] = useState(false)
  return (
    <div className="min-w-0">
      <div className="aspect-video overflow-hidden rounded-xl bg-mist">
        {office ? (
          <iframe
            title="Infinite Renovations office in Schaumburg"
            className="size-full border-0"
            src={'https://www.google.com/maps?q=' + address + '&output=embed'}
          />
        ) : (
          <a href="/service-areas/">
            <img
              className="size-full object-cover"
              src={asset('/maps/chicagoland.png')}
              alt="View our Chicagoland service areas"
              loading="lazy"
            />
          </a>
        )}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {['Service area', 'Office map'].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={office === (i === 1)}
            onClick={() => setOffice(i === 1)}
            className="rounded-full border border-brand px-4 py-2 text-xs font-bold text-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Contact() {
  const selection = useEstimateService()
  return (
    <div className="mx-auto max-w-[1208px] px-3 sm:px-7">
      <section className="grid items-center gap-8 px-2 py-9 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-6">
        <div>
          <h1>
            Contact Us
            <span className="mt-2 block text-royal">Let’s Plan Your Remodel</span>
          </h1>
          <p className="my-6 max-w-lg text-base text-navy">
            Need more room to cook, a bathroom that’s easier to use, or a
            finished basement for family nights? Tell us what you’d like to
            change and we’ll help you plan the work.
          </p>
          <div className="flex flex-col items-start gap-3">
            <Action icon="phone" href={callUrl}>Call our team</Action>
            <Action icon="estimate" href="#estimate">Get a free estimate</Action>
          </div>
        </div>
        <img
          className="aspect-[3/2] w-full rounded-panel border-8 border-white/60 object-cover shadow-panel"
          src={asset('/open-kitchen.webp')}
          alt="Open kitchen with pendant lights and a wide island overlooking the family room"
        />
      </section>

      <ul className="mx-auto grid max-w-[1080px] gap-y-5 rounded-xl bg-white px-4 py-6 shadow-panel sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-blueprint">
        {proofs.map(([Icon, title, text]) => (
          <li key={title} className="flex items-center gap-3 px-3">
            <Icon aria-hidden="true" className="size-6 shrink-0 text-brand" />
            <div>
              <strong className="text-navy">{title}</strong>
              <p className="mt-1 text-xs">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="panel grid items-center gap-8 text-left lg:grid-cols-2">
        <div className="min-w-0">
          <Eyebrow>Get in touch</Eyebrow>
          <h2>Talk to Our Schaumburg Team</h2>
          <p>
            Call during office hours or send us a few details by email.
            A photo of the space and rough measurements can help us
            understand what you have in mind.
          </p>
          <dl className="mt-6 grid gap-4">
            {details.map(([Icon, label, value, href]) => (
              <div key={label} className="relative pl-13">
                <dt className="text-xs font-bold text-brand uppercase">
                  <Icon aria-hidden="true" className="absolute top-0 left-0 size-10 rounded-lg bg-brand p-2.5 text-white" />
                  {label}
                </dt>
                <dd className="font-semibold wrap-anywhere">
                  {href ? <a className="hover:underline" href={href}>{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <LocationPanel />
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-royal px-6 py-5 text-white sm:px-8">
        <div>
          <strong className="font-heading text-lg">Not sure where to start?</strong>
          <p>Browse our remodeling services before requesting an estimate.</p>
        </div>
        <Action icon="house" href="/services/">Explore services</Action>
      </div>
      <Estimate {...selection} contact />
    </div>
  )
}
