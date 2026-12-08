import { useState } from 'react'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { menuList, umkmInfo } from '../data/menuData.js'

const HERO_PRODUCT_IMAGE =
  'https://commons.wikimedia.org/wiki/Special:FilePath/IndonesianFood_JusAlpokat.JPG?width=900'

function HeroSection() {
  const [imgError, setImgError] = useState(false)
  const startingItem = menuList.reduce((low, item) => (item.price < low.price ? item : low))
  const favorites = menuList.filter((item) => item.isPopular)

  return (
    <section id="beranda" className="px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">{umkmInfo.subtitle}</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-normal tracking-tight text-balance text-forest-deep sm:text-7xl">
            {umkmInfo.name}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Tersedia {menuList.length} varian pokat dan durian kocok es krim, mulai{' '}
            <span className="font-semibold text-caramel">{startingItem.priceLabel}</span>.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <span className="bezel">
              <a href="#menu" className="btn-primary">
                Lihat Menu
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </span>
            <a href="#lokasi" className="text-sm font-semibold text-forest underline-offset-8 hover:underline">
              Cara ke gerobak
            </a>
          </div>
          <ul className="mt-12 flex flex-col gap-3 border-t border-stone-200/80 pt-6 text-sm sm:flex-row sm:gap-8">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-forest" strokeWidth={1.5} aria-hidden="true" />
              {umkmInfo.location}
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-forest" strokeWidth={1.5} aria-hidden="true" />
              {umkmInfo.openingHours}
            </li>
          </ul>
        </div>

        <div className="mx-auto w-full max-w-sm rounded-t-full rounded-b-3xl bg-sage p-3 shadow-sm ring-1 ring-forest/10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl bg-forest/10">
            {!imgError ? (
              <img
                src={HERO_PRODUCT_IMAGE}
                alt={`Foto produk utama ${umkmInfo.name} ${umkmInfo.subtitle}`}
                loading="eager"
                decoding="async"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <p className="font-display text-2xl text-forest-deep italic">{umkmInfo.name}</p>
                <p className="mt-2 text-xs font-semibold tracking-widest text-forest uppercase">
                  {umkmInfo.subtitle}
                </p>
              </div>
            )}
            <span className="glass absolute bottom-3 left-3 rounded-full px-3.5 py-1 text-xs font-semibold text-forest-deep">
              Menu Favorit · Mulai {startingItem.priceLabel}
            </span>
          </div>

          <div className="glass mt-3 rounded-2xl px-5 py-3">
            <p className="font-display text-lg text-forest-deep italic">Favorit</p>
            <ul className="mt-1 divide-y divide-stone-200/80">
              {favorites.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="text-forest-deep">{item.name}</span>
                  <span className="font-display text-lg text-caramel">{item.priceLabel}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
