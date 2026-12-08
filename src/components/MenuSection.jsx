import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { buildWhatsAppUrl, menuList } from '../data/menuData.js'

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

function MenuSection() {
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(menuList.map((item) => [item.id, 1])),
  )

  const updateQuantity = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }))
  }

  return (
    <section id="menu" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Daftar Menu</p>
        <h2 className="heading mt-4">Dikocok, lalu diberi es krim.</h2>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {menuList.map((item, index) => {
            const qty = quantities[item.id] ?? 1
            const totalPrice = item.price * qty
            const whatsappMessage = `Halo, saya mau pesan ${qty} porsi ${item.name} (${rupiah.format(item.price)}/porsi, total ${rupiah.format(totalPrice)}).`

            return (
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
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300/60 pt-5">
                  <div>
                    <p className="text-caramel">
                      <span className="font-display text-3xl" aria-hidden="true">
                        {item.priceLabel}
                      </span>
                      <span className="sr-only">{rupiah.format(item.price)}</span>
                    </p>
                    {qty > 1 && (
                      <p className="mt-0.5 text-xs font-medium text-stone-500">
                        Total {rupiah.format(totalPrice)}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div
                      className="inline-flex items-center rounded-full border border-forest/20 bg-canvas/80 p-0.5"
                      role="group"
                      aria-label={`Jumlah porsi ${item.name}`}
                    >
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={qty <= 1}
                        aria-label={`Kurangi porsi ${item.name}`}
                        className="inline-flex size-7 items-center justify-center rounded-full text-forest transition-colors hover:bg-sage disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="min-w-7 text-center text-sm font-semibold text-forest-deep tabular-nums"
                        aria-live="polite"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Tambah porsi ${item.name}`}
                        className="inline-flex size-7 items-center justify-center rounded-full text-forest transition-colors hover:bg-sage"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Pesan ${qty} porsi ${item.name}`}
                      className="inline-flex items-center gap-1 rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-canvas"
                    >
                      Pesan
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default MenuSection
