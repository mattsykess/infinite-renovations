import { useEffect, useState, type SubmitEvent } from 'react'
import { Action } from './ui/Primitives'
import { useLocation } from 'react-router-dom'
import { areas } from './data/areas'
import { services } from './data/home'
import { business, callUrl } from './data/business'

export function useEstimateService() {
  const { search } = useLocation()
  const [service, choose] = useState('')
  useEffect(() => {
    const id = new URLSearchParams(search).get('service')
    choose(services.find((s) => s.id === id)?.title ?? '')
  }, [search])
  return { service, choose }
}

export function Estimate({
  service,
  choose,
  contact = false,
}: {
  contact?: boolean
  service: string
  choose: (value: string) => void
}) {
  const city = new URLSearchParams(useLocation().search).get('city') ?? ''
  const [state, set] = useState<'idle' | 'pending' | 'success' | 'error'>(
    'idle',
  )
  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'pending') return
    const form = e.currentTarget
    const data = new FormData(form)
    set('pending')
    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(20000),
      })
      if (!response.ok || (await response.json()).sent !== true) throw Error()
      form.reset()
      choose('')
      set('success')
    } catch {
      set('error')
    }
  }
  return (
    <section id="estimate" className="panel">
      <h2>{contact ? 'Tell Us About Your Remodel' : 'Ready to Start Your Project?'}</h2>
      <p>
        {contact
          ? 'Tell us which room you’re updating and when you’d like to start. We’ll follow up within one business day to discuss your free estimate.'
          : 'Request a free estimate. We’ll reply within one business day.'}
      </p>
      <form
        method="post"
        action="/api/estimate"
        className={contact ? 'mx-auto max-w-4xl' : undefined}
        encType="multipart/form-data"
        onSubmit={submit}
        onChange={() => {
          if (state !== 'pending') set('idle')
        }}
      >
        <fieldset className="estimate" disabled={state === 'pending'}>
          <label>
            Full name *
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              pattern=".*\p{L}.*"
              title="Enter your name using letters."
              placeholder="John Smith"
            />
          </label>
          <label>
            Phone *
            <input
              name="phone"
              autoComplete="tel"
              type="tel"
              required
              maxLength={30}
              placeholder="(847) 555-1234"
              onChange={(e) => {
                e.target.setCustomValidity(
                  /^1?\d{10}$/.test(e.target.value.replace(/\D/g, '')) &&
                    /^[0-9()+ .-]+$/.test(e.target.value)
                    ? ''
                    : 'Enter a 10-digit phone number.',
                )
              }}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              pattern=".+@.+\..+"
              title="Enter an email like name@example.com."
              maxLength={254}
              autoComplete="email"
              placeholder="john@example.com"
            />
          </label>
          <label>
            Service needed
            <select
              name="service"
              value={service}
              onChange={(e) => choose(e.target.value)}
            >
              <option value="">Select a service…</option>
              {services.map((s) => (
                <option key={s.id}>{s.title}</option>
              ))}
            </select>
          </label>
          <label className="col-span-full">
            City
            <input
              name="city"
              defaultValue={areas.includes(city) ? city : ''}
              list="cities"
              autoComplete="address-level2"
              maxLength={100}
              placeholder="Enter your city or area"
            />
          </label>
          <datalist id="cities">
            {areas.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </datalist>
          <label className="col-span-full">
            Project details
            <textarea
              name="details"
              rows={4}
              maxLength={4000}
              placeholder="Describe your project, timeline or questions…"
            />
          </label>
          <label className="col-span-full">
            Project photo (optional · JPEG, PNG or WebP up to 3 MB)
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0]
                e.target.setCustomValidity(
                  file &&
                    (file.size > 3000000 ||
                      !['image/jpeg', 'image/png', 'image/webp'].includes(
                        file.type,
                      ))
                    ? 'Choose a JPEG, PNG or WebP up to 3 MB.'
                    : '',
                )
              }}
            />
          </label>
          <div className="col-span-full mt-2 flex flex-wrap items-center gap-5">
            <div>
              <Action icon="estimate" submit>
                {state === 'pending' ? 'Sending…' : 'Request a free estimate'}
              </Action>
            </div>
            <span role="status">
              {state === 'success' ? (
                'Request sent. We’ll reply within one business day.'
              ) : state === 'error' ? (
                <>
                  We couldn’t confirm sending. Please try again or call{' '}
                  <a className="underline" href={callUrl}>
                    {business.phone}
                  </a>
                  .
                </>
              ) : null}
            </span>
          </div>
        </fieldset>
        {contact && (
          <p className="mt-4 text-left text-xs">
            By submitting this form, you agree that Infinite Renovations may contact you about this project.
          </p>
        )}
      </form>
    </section>
  )
}
