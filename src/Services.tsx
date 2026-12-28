import { asset, serviceIntro, serviceImage } from './site'
import { CircleCheck } from 'lucide-react'
import { EstimateLink } from './Layout'
import { Eyebrow } from './ui/Primitives'
import { services } from './data/home'
import { projectBenefits, serviceDetails, servicePages } from './data/serviceDetails'

function Check() {
  return (
    <CircleCheck
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-brand"
    />
  )
}

export function Services({ service }: { service?: (typeof services)[number] }) {
  const page = service && servicePages[service.id]
  return (
    <div className="mx-auto max-w-[1080px] space-y-10 px-4 py-8 sm:px-7">
      <section className="grid gap-7 rounded-panel bg-paper/95 p-5 shadow-panel sm:p-8 lg:grid-cols-2 lg:gap-10">
        <figure className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist lg:aspect-auto lg:min-h-80">
          {serviceImage ? (
            <div className="contents" data-service-image="" dangerouslySetInnerHTML={{ __html: serviceImage }} />
          ) : (
          <img
            className="absolute inset-0 size-full object-cover"
            src={asset(service ? `/${service.id}-showcase.webp` : '/open-kitchen.webp')}
            alt={page?.alt ?? 'Open kitchen with a marble island, pendant lights and pale wood flooring'}
          />
          )}
        </figure>
        <div>
          {service && (
            <a href="/services/" className="text-xs font-bold text-brand underline underline-offset-4">
              All services
            </a>
          )}
          <h1 className="mt-2 mb-4 leading-tight">{service?.title ?? 'Interior Remodeling Services'}</h1>
          {serviceIntro ? (
            <div data-service-intro="" dangerouslySetInnerHTML={{ __html: serviceIntro }} />
          ) : (
          <p id="service-intro">{page?.intro ?? `
            Transform the interior of your home with Infinite Renovations.
            Whether you’re finishing an unused basement, updating a dated
            kitchen or refreshing a bathroom, our team handles the details from
            demolition to the final walkthrough.
          `}</p>
          )}
          <div className="my-5 space-y-2 text-[13px] leading-snug text-heading">
            {page ? page.items.map((item) => (
              <p key={item} className="flex gap-2"><Check />{item}</p>
            )) : services.map(({ id, path }) => (
              <section
                key={id}
                id={id}
                tabIndex={-1}
                className="flex scroll-mt-52 gap-2 rounded target:bg-mist target:ring-4 target:ring-mist"
              >
                <Check />
                <h2 className="font-sans text-[13px] leading-snug font-normal">
                  <a href={path} className="text-brand underline underline-offset-2">{serviceDetails[id]}</a>
                </h2>
              </section>
            ))}
            <p className="flex gap-2">
              <Check />
              Full project management with one point of contact
            </p>
          </div>
          <EstimateLink />
        </div>
      </section>
      <section className="rounded-panel bg-paper/95 px-5 py-10 shadow-panel sm:px-8">
        <Eyebrow>Why Choose Us</Eyebrow>
        <h2 className="mt-2 mb-8">What Sets Us Apart</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projectBenefits.map((text) => (
            <li
              key={text}
              className="space-y-2 border border-slate-100 bg-white p-4 text-[13px] leading-snug shadow-sm"
            >
              <Check />
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
