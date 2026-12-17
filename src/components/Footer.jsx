import { buildWhatsAppUrl, navLinks, umkmInfo } from '../data/menuData.js'

const linkClass = 'transition-colors hover:text-forest-deep hover:underline underline-offset-4'

function Footer() {
  const contacts = [
    { ...umkmInfo.whatsapp.primary, label: 'Utama' },
    { ...umkmInfo.whatsapp.secondary, label: 'Cadangan' },
  ]

  return (
    <footer className="border-t border-stone-200/80 px-5 pt-20">
      <div className="mx-auto max-w-6xl">
        <img
          src="/images/logo-pokat-kocok-sumber.jpg"
          alt="Logo Pokat Kocok Sumber Es Krim"
          className="w-44 rounded-3xl ring-1 ring-stone-200 sm:w-52"
          loading="lazy"
        />
        <p className="eyebrow mt-8">{umkmInfo.subtitle}</p>
        <p className="heading mt-4 max-w-2xl">{umkmInfo.name}</p>

        <div className="mt-14 grid gap-10 border-t border-stone-200/80 pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Navigasi footer">
            <h2 className="eyebrow">Jelajahi</h2>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow">Kunjungi</h2>
            <p className="mt-4">
              <a href={umkmInfo.mapsUrl} target="_blank" rel="noreferrer" className={linkClass}>
                {umkmInfo.location}
              </a>
            </p>
            <p className="mt-3">{umkmInfo.openingHours}</p>
            <p className="mt-3 font-semibold text-forest">{umkmInfo.branchNote}</p>
          </div>
          <div>
            <h2 className="eyebrow">WhatsApp</h2>
            <ul className="mt-4 space-y-3">
              {contacts.map((contact) => (
                <li key={contact.number}>
                  <a
                    href={buildWhatsAppUrl(undefined, contact.number)}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {contact.display}
                  </a>{' '}
                  <span className="text-stone-500">({contact.label})</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Pesanan</h2>
            <p className="mt-4">{umkmInfo.deliveryPlatforms.join(' · ')}</p>
            <p className="mt-3">{umkmInfo.specialOrder}</p>
          </div>
        </div>

        <p className="mt-14 border-t border-stone-200/80 pt-6 pb-28 text-xs text-stone-500">
          © {new Date().getFullYear()} {umkmInfo.name}. Dimiliki oleh {umkmInfo.owner.label}.
        </p>
      </div>
    </footer>
  )
}

export default Footer
