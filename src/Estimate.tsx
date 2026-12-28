import { estimateUrl } from './site'
import { useEffect, useState, type SubmitEvent } from 'react'
import { Action } from './ui/Primitives'
import { useLocation } from 'react-router-dom'
import { areas } from './data/areas'
import { services } from './data/home'
import { business, callUrl } from './data/business'

function inputError(input: HTMLInputElement) {
  const value = input.value.trim()
  switch (input.name) {
    case 'name':
      if (!value) return 'Please enter your name, for example, Jordan Lee.'
      if (!/\p{L}/u.test(value)) return 'Your name needs at least one letter. Try Jordan Lee.'
      break
    case 'phone': {
      if (!value) return 'Please enter a phone number where we can reach you.'
      const digits = value.replace(/\D/g, '')
      if (digits.length < 10) return 'This number is too short. Include the area code, like (847) 555-1234.'
      if (!/^1?\d{10}$/.test(digits)) return 'Use 10 digits, with an optional 1 at the start. Leave out extensions.'
      if (!/^(?:1[ -]?)?(?:\(\d{3}\)|\d{3})[ -]?\d{3}[ -]?\d{4}$/.test(value))
        return 'Check the spacing and punctuation. Try 847-555-1234.'
      break
    }
    case 'email':
      if (!value) break
      if (!value.includes('@')) return 'Your email is missing @. Try jordan@example.com.'
      if (input.validity.typeMismatch || !/.+@.+\..+/.test(value) || value.includes('..'))
        return 'Check the address on both sides of @. Try jordan@example.com.'
      break
    case 'city':
      if (value && !/\p{L}/u.test(value)) return 'Enter a city name, like Schaumburg, or leave this field blank.'
      break
    case 'photo': {
      const file = input.files?.[0]
      if (!file) break
      if (!file.size) return 'This file is empty. Choose another photo.'
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
        return 'This file type isn’t supported. Choose a JPEG, PNG or WebP photo.'
      if (file.size > 3000000) return 'This photo is too large. Resize it or choose a photo up to 3 MB.'
    }
  }
  return ''
}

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
  const [errors, setErrors] = useState<Record<string, string>>({})
  function validate(input: HTMLInputElement) {
    const message = inputError(input)
    setErrors((prev) => ({ ...prev, [input.name]: message }))
  }
  function field(name: string) {
    return {
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      onBlur: (e: React.FocusEvent<HTMLInputElement>) => validate(e.currentTarget),
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        if (errors[name] || name === 'photo') validate(e.currentTarget)
      },
    }
  }
  function hint(name: string) {
    return errors[name] && (
      <span className="field-error" role="alert" id={name + '-error'}>
        {errors[name]}
      </span>
    )
  }
  const [state, set] = useState<'idle' | 'pending' | 'success' | 'error'>(
    'idle',
  )
  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'pending') return
    const form = e.currentTarget
    const messages: Record<string, string> = {}
    let first: HTMLInputElement | undefined
    for (const input of form.querySelectorAll('input')) {
      const message = inputError(input)
      if (message) {
        messages[input.name] = message
        first ??= input
      }
    }
    setErrors(messages)
    if (first) {
      first.focus()
      return
    }
    const data = new FormData(form)
    set('pending')
    try {
      const response = await fetch(estimateUrl, {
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
        noValidate
        method="post"
        action={estimateUrl}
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
              {...field('name')}
              autoComplete="name"
              required
              maxLength={120}
              placeholder="John Smith"
            />
            {hint('name')}
          </label>
          <label>
            Phone *
            <input
              {...field('phone')}
              autoComplete="tel"
              type="tel"
              onInput={(event) => {
                const input = event.currentTarget
                const raw = input.value
                const allowed = raw.replace(/[^0-9() -]/g, '')
                if (allowed === raw) return
                const cursor = raw.slice(0, input.selectionStart ?? raw.length)
                  .replace(/[^0-9() -]/g, '').length
                input.value = allowed
                input.setSelectionRange(cursor, cursor)
              }}
              required
              maxLength={30}
              placeholder="(847) 555-1234"
            />
            {hint('phone')}
          </label>
          <label>
            Email
            <input
              {...field('email')}
              type="email"
              maxLength={254}
              autoComplete="email"
              placeholder="john@example.com"
            />
            {hint('email')}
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
              {...field('city')}
              defaultValue={areas.includes(city) ? city : ''}
              list="cities"
              autoComplete="address-level2"
              maxLength={100}
              placeholder="Enter your city or area"
            />
            {hint('city')}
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
              {...field('photo')}
              type="file"
              accept="image/jpeg,image/png,image/webp"
            />
            {hint('photo')}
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
        <p className="mt-4 text-left text-xs">
          By submitting this form, you agree that Infinite Renovations may contact you about this project.{' '}
          <a className="font-semibold underline underline-offset-2" href="/privacy-policy/" target="_blank" rel="noopener">
            Privacy Policy (opens in a new tab)
          </a>
        </p>
      </form>
    </section>
  )
}
