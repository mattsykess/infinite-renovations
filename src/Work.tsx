import { asset } from './site'
import { useState, useRef } from 'react'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import { Action, Eyebrow } from './ui/Primitives'
import { EstimateLink } from './Layout'
import { projects, comparisons, type Project } from './data/projects'

function Gallery({ project }: { project: Project }) {
  const [index, set] = useState(0)
  const { photos, title } = project
  const photo = photos[index]!
  return (
    <div className="relative h-full overflow-hidden bg-navy">
      <img
        className="h-full min-h-48 w-full object-cover"
        src={asset(photo.src)}
        alt={photo.alt}
      />
      {project.featured && (
        <span className="absolute top-4 left-4 rounded bg-royal px-3 py-1 text-xs font-bold text-white uppercase">
          Featured
        </span>
      )}
      {photos.length > 1 && (
        <>
          <span
            aria-live="polite"
            className="absolute top-3 right-3 rounded-full bg-black/65 px-3 text-xs leading-6 text-white"
          >
            {index + 1} / {photos.length}
          </span>
          {[-1, 1].map((step) => (
            <button
              key={step}
              aria-label={
                (step < 0 ? 'Previous' : 'Next') + ' photo of ' + title
              }
              onClick={() =>
                set((index + step + photos.length) % photos.length)
              }
              className={
                'absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white hover:bg-brand focus-visible:outline-white ' +
                (step < 0 ? 'left-3' : 'right-3')
              }
            >
              {step < 0 ? <ChevronLeft /> : <ChevronRight />}
            </button>
          ))}
          <div
            className="absolute inset-x-0 bottom-3 flex justify-center gap-2"
            aria-hidden="true"
          >
            {photos.map((p, i) => (
              <span
                key={p.src}
                className={
                  'size-2 rounded-full shadow ' +
                  (index === i ? 'bg-white' : 'bg-white/50')
                }
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function Work() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [detail, select] = useState<Project | (typeof comparisons)[number]>()
  function open(item: NonNullable<typeof detail>) {
    select(item)
    dialog.current?.showModal()
  }
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-7">
      <div className="mb-9 flex flex-col items-center gap-3 text-center">
        <Eyebrow>Our Portfolio</Eyebrow>
        <h1 className="text-[clamp(1.6rem,3vw,2rem)]">
          Built With Pride Across Chicagoland
        </h1>
        <p>
          Explore kitchen remodeling, interior renovation and painting projects.
        </p>
      </div>
      <div className="space-y-8">
        {projects.map((project) => (
          <article
            key={project.title}
            className="grid overflow-hidden rounded-lg border border-white bg-paper/90 shadow-panel md:grid-cols-2"
          >
            <Gallery project={project} />
            <div className="flex flex-col items-start justify-center gap-3 p-6 lg:p-8">
              <p className="text-xs font-bold tracking-wide text-royal uppercase">
                {project.category} · {project.year}
              </p>
              <h2 className="text-xl">{project.title}</h2>
              <p className="flex items-center gap-1 text-xs">
                <MapPin size={14} />
                {project.location}
              </p>
              <p className="mb-2">{project.description}</p>
              <Action icon="eye" onClick={() => open(project)}>
                View project details
              </Action>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-14 mb-9 flex flex-col items-center gap-3 text-center">
        <Eyebrow>Before &amp; After</Eyebrow>
        <h2>The Infinite Renovations Difference</h2>
        <p>See how these Chicagoland interiors changed.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((item) => (
          <button
            key={item.title}
            onClick={() => open(item)}
            aria-label={'Enlarge ' + item.title}
            className="relative overflow-hidden rounded-lg border-2 border-white bg-paper text-left shadow-panel hover:shadow-lg"
          >
            <img
              loading="lazy"
              className="aspect-square w-full object-cover"
              src={asset(item.src)}
              alt={item.alt}
            />
            <span className="absolute top-3 left-3 rounded bg-royal px-2 py-1 text-xs font-bold text-white">
              Before &amp; After
            </span>
            <span className="block p-4 text-xs font-bold text-heading">
              {item.title} — before &amp; after
              <small className="mt-1 block font-normal text-body">
                Infinite Renovations
              </small>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="work-title"
        className="m-auto max-h-[90dvh] w-[min(92%,680px)] rounded-panel bg-paper p-5 text-body backdrop:bg-navy/70"
      >
        <button
          aria-label="Close"
          className="sticky top-0 float-right rounded-full bg-white p-2 shadow"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2 id="work-title" className="mb-5 mr-12 text-xl">
          {detail?.title}
        </h2>
        {detail &&
          ('photos' in detail ? (
            <>
              {detail.photos.length === 1 && (
                <img
                  className="mb-4 w-full rounded-lg"
                  src={asset(detail.photos[0]!.src)}
                  alt={detail.photos[0]!.alt}
                />
              )}
              <p>
                {detail.location} · {detail.year}
              </p>
              <p className="my-3">{detail.description}</p>
              <ul className="mb-5 list-inside list-disc">
                {detail.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <EstimateLink />
            </>
          ) : (
            <img
              className="mx-auto max-h-[70dvh] w-full object-contain"
              src={asset(detail.src)}
              alt={detail.alt}
            />
          ))}
      </dialog>
    </div>
  )
}
