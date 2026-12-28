import { asset } from './site'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { business as b, callUrl } from './data/business'
import { services, socials } from './data/home'
import { Action } from './ui/Primitives'

const about = [
  ['Testimonials', '/testimonials/'],
  ['Connect with Ryan', '/ryan/'],
]
const serviceLinks = [2, 1, 0, 4, 3, 5].map((i) => [
  services[i]!.title,
  services[i]!.path,
])
const company = [
  ['About Us', '/about/'],
  ['Completed Work', '/completed-work/'],
  ['Service Areas', '/service-areas/'],
  ['Contact Us', '/contact/'],
  ['Privacy Policy', '/privacy-policy/'],
]

function Dropdown({
  title,
  items,
  href,
}: {
  title: string
  items: string[][]
  href: string
}) {
  const [open, set] = useState(false)
  const { pathname } = useLocation()
  const trigger = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) set(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])
  return (
    <div
      className="dropdown"
      ref={root}
      onMouseEnter={() => {
        if (matchMedia('(hover:hover) and (min-width:1024px)').matches)
          set(true)
      }}
      onMouseLeave={() => {
        if (!root.current?.querySelector(':focus-visible')) set(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false)
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) set(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation()
          set(false)
          trigger.current?.focus()
        }
      }}
    >
      {title === 'Services' || title === 'About' ? null : (
        <a href={href} aria-current={pathname === href ? 'page' : undefined}>
          {title}
        </a>
      )}
      <button
        ref={trigger}
        className={title === 'Services' || title === 'About' ? 'dropdown-trigger' : undefined}
        aria-expanded={open}
        aria-label={title + ' submenu'}
        onClick={(e) =>
          set(
            e.detail &&
              matchMedia('(hover:hover) and (min-width:1024px)').matches
              ? true
              : !open,
          )
        }
      >
        {(title === 'Services' || title === 'About') && <span>{title}</span>}
        <ChevronDown size={15} className={open ? 'rotate-180' : ''} />
      </button>
      {open && (
        <div className="submenu">
          {title === 'Services' && (
            <h3 className="px-5 pt-4 text-base text-royal">Remodeling</h3>
          )}
          {items.map(([label, url]) => (
            <a className="rowlink" key={label} href={url!}>
              <ChevronRight size={14} />
              {label}
            </a>
          ))}
          {title === 'Services' && (
            <div className="p-4">
              <EstimateLink />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function EstimateLink() {
  const { pathname } = useLocation()
  const service = services.find((s) => s.path === pathname)
  const target = service
    ? `/contact/?service=${service.id}#estimate`
    : pathname === '/' ? '/#estimate' : '/contact/#estimate'
  return (
    <Action icon="estimate" href={target}>
      Get a free estimate
    </Action>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const [open, set] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  return (
    <header
      id="home"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          set(false)
          menu.current?.focus()
        }
      }}
    >
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <div className="strip">
        <a href={callUrl}>
          <Phone />
          {b.phone}
        </a>
        <a href={'mailto:' + b.email}>
          <Mail />
          {b.email}
        </a>
        <span>
          <MapPin />
          Schaumburg, IL · Serving Chicagoland Since {b.since}
        </span>
      </div>
      <div className="bar">
        <a className="logo" href="/" onClick={() => set(false)}>
          <img src={asset('/logo.png')} alt={b.name} />
        </a>
        <button
          className="menu"
          ref={menu}
          onClick={() => set(!open)}
          aria-expanded={open}
          aria-label="Main menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main"
          data-open={open}
          onClick={(e) => {
            if ((e.target as Element).closest('a')) set(false)
          }}
        >
          <a href="/" aria-current={pathname === '/' ? 'page' : undefined}>
            Home
          </a>
          <Dropdown title="About" href="/about/" items={about} />
          <Dropdown title="Services" href={services[0]!.path} items={serviceLinks} />
          <a
            href="/completed-work/"
            aria-current={pathname === '/completed-work/' ? 'page' : undefined}
          >
            Completed Work
          </a>
          <a
            href="/service-areas/"
            aria-current={pathname === '/service-areas/' ? 'page' : undefined}
          >
            Service Areas
          </a>
          <a href="/contact/" aria-current={pathname === '/contact/' ? 'page' : undefined}>
            Contact
          </a>
        </nav>
        <Action icon="phone" href={callUrl}>
          {b.phone}
        </Action>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="foot">
        <div>
          <a href="/">
            <img src={asset('/logo.png')} width="118" alt={b.name} />
          </a>
          <p>Serving Chicagoland homeowners since {b.since}.</p>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(socials).map(([name, url], i) => (
              <a
                className="social"
                key={name}
                href={url}
                aria-label={name}
                title={name}
              >
                {['f', '◎', 'in', '▶', 'G', '✱'][i]}
              </a>
            ))}
          </div>
        </div>
        {[serviceLinks, company].map((links, i) => (
          <div key={i}>
            <h3>{i ? 'Company' : 'Remodeling'}</h3>
            {links.map(([label, url]) => (
              <a href={url!} key={label}>
                {label}
              </a>
            ))}
          </div>
        ))}
        <div>
          <h3>Contact</h3>
          <a href={callUrl}>
            <Phone />
            {b.phone}
          </a>
          <a href={'mailto:' + b.email}>
            <Mail />
            {b.email}
          </a>
          <p>
            <MapPin />
            {b.address}
          </p>
          <p>
            <Clock />
            {b.hours}
          </p>
        </div>
      </div>
      <div className="bg-royal px-4 py-3 text-xs font-semibold text-white">
        <div className="mx-auto flex max-w-[1350px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p>
            No Hassle - 100% Satisfaction Guarantee!&nbsp;&nbsp; © {new Date().getFullYear()} {b.name}. All rights reserved.
          </p>
          <a className="underline underline-offset-2" href="/privacy-policy/">
            Privacy Policy &amp; SMS Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
