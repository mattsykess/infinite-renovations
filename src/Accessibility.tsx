import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

import { useLauncher } from './useLauncher'

const sizes = [100, 115, 130, 145] as const
const options = [
  [
    'lexend',
    'Dyslexia-Friendly Font',
    'Lexend — wider spacing & cleaner letterforms',
  ],
  ['contrast', 'High Contrast', 'Boost contrast for low-vision users'],
  ['dark', 'Dark Mode', 'Reduce eye strain in low-light environments'],
  ['paused', 'Pause Animations', 'Pause motion across the site'],
  ['highlight', 'Highlight Links', 'Outline all links with a visible border'],
] as const

type Settings = { size: (typeof sizes)[number] } & Record<
  (typeof options)[number][0],
  boolean
>
const defaults: Settings = {
  size: 100,
  lexend: false,
  contrast: false,
  dark: false,
  paused: false,
  highlight: false,
}
const storageKey = 'infinite-accessibility'

function apply(settings: Settings) {
  const root = document.documentElement
  root.style.fontSize = settings.size === 100 ? '' : settings.size + '%'
  root.classList.toggle('large-type', settings.size !== 100)
  for (const [key] of options) root.classList.toggle(key, settings[key])
}

export function Accessibility() {
  const launcher = useLauncher()
  const [settings, set] = useState(defaults)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
      const next = { ...defaults }
      if (sizes.includes(saved?.size)) next.size = saved.size
      for (const [key] of options) next[key] = saved?.[key] === true
      apply(next)
      set(next)
    } catch {
      /* Storage may be unavailable. */
    }
  }, [])
  function update(next: Settings) {
    apply(next)
    set(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* Keep the settings for this page. */
    }
  }
  return (
    <aside className="access" aria-label="Accessibility">
      <button
        type="button"
        className="access-launch"
        {...launcher.handlers}
        style={launcher.style}
        title="Drag or use arrow keys to move"
        aria-description="Drag or use arrow keys to move"
        popoverTarget="access-panel"
        aria-label="Accessibility settings"
      >
        <svg
          width="25"
          height="25"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
          aria-hidden="true"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="12" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
          <path d="M8.5 10.5h7M10.6 10.5v5.8q1.4 1.3 2.8 0v-5.8" />
        </svg>
      </button>
      <div
        popover="auto"
        id="access-panel"
        style={launcher.panelStyle}
        role="dialog"
        aria-labelledby="access-title"
      >
        <div className="access-top">
          <div>
            <h2 id="access-title">Accessibility</h2>
            <p>Customize your experience</p>
          </div>
          <button
            onClick={() => {
              update(defaults)
              launcher.reset()
            }}
          >
            Reset
          </button>
          <button
            popoverTarget="access-panel"
            popoverTargetAction="hide"
            aria-label="Close settings"
          >
            <X size={16} />
          </button>
        </div>
        <div className="access-body">
          <div className="access-card" role="group" aria-label="Text size">
            <strong>Text Size</strong>
            <div className="access-sizes">
              {sizes.map((size) => (
                <button
                  key={size}
                  aria-pressed={settings.size === size}
                  onClick={() => update({ ...settings, size })}
                >
                  {size}%
                </button>
              ))}
            </div>
          </div>
          {options.map(([key, title, description]) => (
            <button
              key={key}
              className="access-card"
              role="switch"
              aria-checked={settings[key]}
              aria-labelledby={'option-' + key}
              aria-describedby={'help-' + key}
              onClick={() => update({ ...settings, [key]: !settings[key] })}
            >
              <span>
                <strong id={'option-' + key}>{title}</strong>
                <span id={'help-' + key}>{description}</span>
              </span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
