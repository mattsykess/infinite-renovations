import { asset } from './site'
import { Clock, House, ClipboardCheck, MapPin } from 'lucide-react'
import { areas } from './data/areas'
import { business, callUrl } from './data/business'
import { EstimateLink } from './Layout'
import { Action } from './ui/Primitives'

const facts = [
  [House, 'Serving since ' + business.since, 'Chicagoland homeowners'],
  [ClipboardCheck, 'Free estimates', 'For your renovation'],
  [MapPin, 'Schaumburg, IL', 'Locally based'],
  [Clock, 'One business day', 'To reply to your request'],
] as const

export function Areas() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-6 lg:pt-16">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 md:grid-cols-[.84fr_1fr]">
        <div className="flex flex-col items-start gap-3 px-3">
          <h1 className="mb-3 text-[clamp(2rem,3.6vw,3.4rem)]!">
            Home Remodeling{' '}
            <span className="block text-brand">
              in Chicago’s Northwest Suburbs
            </span>
          </h1>
          <Action icon="house" href="/services/basement-finishing/">
            Our Services
          </Action>
          <EstimateLink />
        </div>
        <figure className="rounded-panel border border-white bg-white/40 p-2 shadow-panel sm:p-3">
          <img
            src={asset('/maps/chicagoland.png')}
            alt="Illustration of the Chicago skyline and suburban map markers"
            width="1408"
            height="768"
          />
        </figure>
      </div>
      <ul className="mx-auto my-10 grid max-w-[1250px] gap-y-5 rounded-xl bg-white/95 py-6 shadow-panel sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([Icon, title, text]) => (
          <li
            key={title}
            className="flex items-center gap-4 px-6 sm:justify-center lg:border-r lg:border-mist last:border-0"
          >
            <Icon className="size-7 shrink-0 text-brand" strokeWidth={1.6} />
            <div>
              <strong className="text-navy">{title}</strong>
              <p className="text-slate-600">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <section className="rounded-panel border border-brand bg-paper/95 p-4 text-center shadow-panel sm:p-9">
        <h2 className="text-[clamp(1.65rem,3vw,2.5rem)]">
          Serving Northwest Suburban Chicago
        </h2>
        <p className="my-5 text-base">
          Based in Schaumburg, we help homeowners plan interior renovations
          across Chicagoland.
        </p>
        <p className="mb-7 text-xs">Call to confirm availability at your address.</p>
        <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((city) => (
            <article
              key={city}
              className="area-card relative isolate flex min-h-60 flex-col items-start gap-5 overflow-hidden rounded-xl border border-blueprint bg-white p-5 xl:min-h-80 xl:p-7"
            >
              <img
                loading="lazy"
                src={
                  asset('/maps/' + city.toLowerCase().replaceAll(' ', '-') + '.jpg')
                }
                className="absolute inset-0 -z-20 size-full object-cover opacity-35"
                alt=""
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-b from-white via-white/80 to-white/10" />
              <h3 className="flex items-center gap-2 text-xl xl:text-2xl">
                <MapPin className="size-7 shrink-0 fill-brand text-white drop-shadow-md" />
                {city}, IL
              </h3>
              <p className="grow xl:text-base">
                Kitchen and bathroom remodeling, basement finishing, painting,
                flooring and home repairs.
              </p>
              <Action
                icon="message"
                href={'/contact/?city=' + encodeURIComponent(city) + '#estimate'}
              >
                Discuss your project
              </Action>
            </article>
          ))}
          <article className="flex flex-col items-start gap-5 rounded-xl border border-blueprint bg-mist p-6 lg:col-span-2">
            <h3 className="text-xl xl:text-2xl">
              Want to see some completed projects?
            </h3>
            <p className="grow xl:text-base">
              Explore before-and-after photos from our interior renovations.
            </p>
            <Action icon="gallery" href="/completed-work/">
              View completed work
            </Action>
          </article>
        </div>
        <div className="mt-8 rounded-xl bg-mist p-6 sm:p-9">
          <h2>Don’t See Your Area?</h2>
          <p className="my-5 text-base">
            Call to check whether we cover your location.
          </p>
          <Action icon="phone" href={callUrl}>
            {business.phone}
          </Action>
        </div>
      </section>
    </div>
  )
}
