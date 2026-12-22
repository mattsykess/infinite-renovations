import type { ReactNode } from 'react'

export function SectionPanel({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl rounded-panel border border-brand bg-paper/95 shadow-panel">
      {children}
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-brand uppercase before:h-px before:w-7 before:bg-current after:h-px after:w-7 after:bg-current">
      {children}
    </p>
  )
}

export function GoogleMark() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3q0-1.3-.2-2.3H12v4.5h6.5a6 6 0 0 1-2.4 3.6l3.9 3c2.3-2.1 3.5-5.1 3.5-8.8"
      />
      <path
        fill="#34A853"
        d="M12 24q4.8 0 8-2.9l-3.9-3A7.3 7.3 0 0 1 5.2 14.3l-4 3.1A12 12 0 0 0 12 24"
      />
      <path
        fill="#FBBC05"
        d="M5.2 14.3a7 7 0 0 1 0-4.6l-4-3.1a12 12 0 0 0 0 10.8z"
      />
      <path
        fill="#EA4335"
        d="M5.2 9.7A7.2 7.2 0 0 1 17 6.6l3.5-3.4A12 12 0 0 0 1.2 6.6z"
      />
    </svg>
  )
}

const paths = {
  house: 'M2 11L12 2L22 11M5 9V21H19V9M10 21V14H14V21',
  gallery: 'M2 4H22V20H2ZM2 17L9 10L15 16L18 13L22 17M16 8H17',
  star: 'M12 2l3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3L7 14.4l-5-5 7-1Z',
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
  message: 'M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4Z',
  estimate:
    'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M9 2h6v5H9z M8 14l3 3 5-6',
  phone:
    'M6 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3a2 2 0 0 0-1.6-2l-3.5-.8-2.3 2.1a16 16 0 0 1-6-6L10 8 8 4a2 2 0 0 0-2-1Z',
}

type ActionProps = { icon: keyof typeof paths; children: ReactNode } & (
  | { href: string; onClick?: never; submit?: never }
  | { submit: true; href?: never }
  | { onClick: () => void; href?: never }
)

export function Action(props: ActionProps) {
  const { icon, children, href } = props
  const content = (
    <>
      <span className="grid size-11 place-items-center rounded-full border-2 border-white bg-linear-to-br from-brand to-royal text-white shadow-button ring-2 ring-brand">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d={paths[icon]} />
        </svg>
      </span>
      {children}
    </>
  )
  return href !== undefined ? (
    <a className="action" href={href}>
      {content}
    </a>
  ) : (
    <button
      type={'onClick' in props ? 'button' : 'submit'}
      onClick={'onClick' in props ? props.onClick : undefined}
      className="action"
    >
      {content}
    </button>
  )
}
