import { Clock, MapPin, PartyPopper, ShoppingBag } from 'lucide-react'
import { buildWhatsAppUrl, umkmInfo } from '../data/menuData.js'

const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  umkmInfo.location,
)}&t=&z=17&ie=UTF8&iwloc=&output=embed`

function LocationSection() {
  const details = [
    { Icon: MapPin, label: 'Alamat', value: umkmInfo.location, note: umkmInfo.branchNote },
    { Icon: Clock, label: 'Jam buka', value: umkmInfo.openingHours },
    { Icon: ShoppingBag, label: 'Pesan antar', value: umkmInfo.deliveryPlatforms.join(' · ') },
  ]

  return (
    <section id="lokasi" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Lokasi</p>
          <h2 className="heading mt-4">Mampir ke gerobak kami.</h2>
          <ul className="mt-10 divide-y divide-stone-200/80">
            {details.map(({ Icon, label, value, note }) => (
              <li key={label} className="flex gap-4 py-5">
                <Icon className="mt-1 size-5 shrink-0 text-forest" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-xs tracking-widest text-stone-500 uppercase">{label}</p>
                  <p className="mt-1 text-forest-deep">{value}</p>
                  {note && <p className="mt-1 text-sm font-semibold text-forest">{note}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 overflow-hidden rounded-2xl border border-stone-200/80 bg-sage/40 shadow-sm">
            <iframe
              title={`Peta lokasi ${umkmInfo.location}`}
              src={mapsEmbedUrl}
              className="h-64 w-full border-0 sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="flex flex-col items-start justify-end rounded-3xl bg-sage p-8 sm:p-12">
          <PartyPopper className="size-8 text-forest" strokeWidth={1.25} aria-hidden="true" />
          <p className="mt-6 font-display text-3xl leading-snug text-balance text-forest-deep">
            {umkmInfo.specialOrder}
          </p>
          <span className="bezel mt-10">
            <a
              href={buildWhatsAppUrl('Halo, saya mau tanya pesanan untuk acara.')}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Tanya Pesanan Acara
            </a>
          </span>
        </div>
      </div>
    </section>
  )
}

export default LocationSection
