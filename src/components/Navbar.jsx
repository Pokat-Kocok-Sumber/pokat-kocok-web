import { useState } from 'react'
import { Leaf, Menu, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl, navLinks, umkmInfo } from '../data/menuData.js'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className="sticky top-0 z-40 px-3 pt-3"
      onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
    >
      <div className="relative mx-auto max-w-6xl">
        <nav
          aria-label="Navigasi utama"
          className="glass flex h-16 items-center justify-between gap-3 rounded-full pr-2 pl-3"
        >
          <a href="#beranda" onClick={closeMenu} className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage text-forest">
              <Leaf className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-sm text-forest-deep sm:text-base">
                {umkmInfo.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.2em] text-stone-500 uppercase">
                {umkmInfo.subtitle}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-sage hover:text-forest-deep"
              >
                {link.label}
              </a>
            ))}
            <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer" className="btn-primary ml-3">
              <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
              Pesan
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            className="grid size-11 shrink-0 place-items-center rounded-full text-forest hover:bg-sage md:hidden"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {/* Di luar <nav> agar blur-nya tetap bekerja */}
        {isOpen && (
          <div
            id="menu-mobile"
            className="glass absolute inset-x-0 top-full mt-2 rounded-3xl bg-white/95 p-3 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-2xl px-4 py-3 font-medium text-forest-deep hover:bg-sage"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="btn-primary mt-2 w-full"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Pesan via WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
