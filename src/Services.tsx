import { CircleCheck } from 'lucide-react'
import { EstimateLink } from './Layout'
import { Eyebrow } from './ui/Primitives'
import { projectBenefits, serviceDetails } from './data/serviceDetails'

function Check() {
  return (
    <CircleCheck
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-brand"
    />
  )
}

export function Services() {
  return (
    <div className="mx-auto max-w-[1080px] space-y-10 px-4 py-8 sm:px-7">
      <h1 className="sr-only">Interior Remodeling Services</h1>
      <section className="grid gap-7 rounded-panel bg-paper/95 p-5 shadow-panel sm:p-8 lg:grid-cols-2 lg:gap-10">
        <figure className="relative aspect-[4/3] overflow-hidden bg-mist">
          <img
            className="size-full object-cover"
            src="/kitchen.svg"
            alt="Kitchen plan with an island and pendant lights"
          />
          <figcaption className="photo-label">
            Kitchen photo [TO CONFIRM]
          </figcaption>
        </figure>
        <div>
          <p>
            Transform the interior of your home with Infinite Renovations.
            Whether you’re finishing an unused basement, updating a dated
            kitchen or refreshing a bathroom, our team handles the details from
            demolition to the final walkthrough.
          </p>
          <div className="my-5 space-y-2 text-[13px] leading-snug text-heading">
            {Object.entries(serviceDetails).map(([id, description]) => (
              <section
                key={id}
                id={id}
                tabIndex={-1}
                className="flex scroll-mt-52 gap-2 rounded target:bg-mist target:ring-4 target:ring-mist"
              >
                <Check />
                <h2 className="font-sans text-[13px] leading-snug font-normal">
                  {description}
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
