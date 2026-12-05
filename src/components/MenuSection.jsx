import { ArrowUpRight } from 'lucide-react'
import { buildWhatsAppUrl, menuList } from '../data/menuData.js'

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

// TODO (pemilik file): foto per varian, filter, keranjang pesanan.
function MenuSection() {
  return (
    <section id="menu" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Daftar Menu</p>
        <h2 className="heading mt-4">Dikocok, lalu diberi es krim.</h2>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menuList.map((item, index) => (
            <li
              key={item.id}
              className={`flex flex-col rounded-2xl border border-stone-200/80 p-7 transition-all hover:-translate-y-0.5 hover:border-forest/30 motion-reduce:transform-none ${
                index === 0 ? 'bg-sage sm:col-span-2 lg:col-span-3' : 'bg-white/60'
              }`}
            >
              <div className="flex min-h-6 items-center justify-between">
                <span className="font-display text-sm text-stone-500 italic">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.isPopular && (
                  <span className="rounded-full border border-caramel/40 bg-canvas px-3 py-1 text-[10px] font-semibold tracking-widest text-forest uppercase">
                    Populer
                  </span>
                )}
              </div>
              <h3 className={`mt-6 font-display text-forest-deep ${index === 0 ? 'text-3xl' : 'text-xl'}`}>
                {item.name}
              </h3>
              <p className="mt-2 grow text-sm leading-relaxed">{item.description}</p>
              <div className="mt-8 flex items-end justify-between border-t border-stone-300/60 pt-5">
                <p className="text-caramel">
                  <span className="font-display text-3xl" aria-hidden="true">
                    {item.priceLabel}
                  </span>
                  <span className="sr-only">{rupiah.format(item.price)}</span>
                </p>
                <a
                  href={buildWhatsAppUrl(`Halo, saya mau pesan ${item.name} (${rupiah.format(item.price)}).`)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Pesan ${item.name}`}
                  className="inline-flex items-center gap-1 rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-canvas"
                >
                  Pesan
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default MenuSection
