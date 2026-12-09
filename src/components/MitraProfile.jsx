import { useState } from 'react'
import { UserRound } from 'lucide-react'
import { umkmInfo } from '../data/menuData.js'

const MITRA_PHOTO = '/images/pak-sumardi.jpg'
const GEROBAK_PHOTO = '/images/gerobak-pokat-kocok.jpg'

function MitraProfile() {
  const [mitraError, setMitraError] = useState(false)
  const [gerobakError, setGerobakError] = useState(false)

  const facts = [
    { label: 'Usia', value: `${umkmInfo.owner.age} tahun` },
    { label: 'Lama usaha', value: umkmInfo.businessAge },
    { label: 'Cabang', value: umkmInfo.branchNote },
  ]

  return (
    <section id="profil" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="mx-auto w-full max-w-xs">
            <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-sage p-3 ring-1 ring-forest/10">
              <div className="grid h-full w-full place-items-center overflow-hidden rounded-t-full rounded-b-2xl bg-forest/10 text-forest">
                {!mitraError ? (
                  <img
                    src={MITRA_PHOTO}
                    alt={`Foto ${umkmInfo.owner.name}, pemilik ${umkmInfo.name}`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setMitraError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <UserRound className="size-16" strokeWidth={1} aria-hidden="true" />
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Profil Mitra</p>
            <h2 className="heading mt-4">{umkmInfo.owner.name}</h2>
            <p className="mt-4">
              Pemilik {umkmInfo.name}, {umkmInfo.subtitle}.
            </p>
            <p className="mt-6 leading-relaxed">
              Sudah {umkmInfo.businessAge} {umkmInfo.owner.name} berjualan pokat kocok es krim dari satu gerobak di{' '}
              {umkmInfo.location}. Dari gerobak itu, mahasiswa dan warga sekitar kampus datang untuk segelas pokat
              kocok yang dibuat langsung di tempat.
            </p>
          </div>
        </div>

        <figure className="mt-14 overflow-hidden rounded-3xl bg-sage ring-1 ring-forest/10">
          <div className="grid aspect-[16/9] place-items-center bg-forest/10 text-center">
            {!gerobakError ? (
              <img
                src={GEROBAK_PHOTO}
                alt={`Gerobak ${umkmInfo.name} di ${umkmInfo.location}`}
                loading="lazy"
                decoding="async"
                onError={() => setGerobakError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <p className="px-6 font-display text-2xl text-forest-deep italic">{umkmInfo.name}</p>
            )}
          </div>
          <figcaption className="px-5 py-3 text-sm text-stone-600">Gerobak di {umkmInfo.location}</figcaption>
        </figure>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-200/80 text-center sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-canvas px-4 py-7">
              <dt className="text-xs tracking-widest text-stone-500 uppercase">{fact.label}</dt>
              <dd className="mt-2 font-display text-2xl text-forest-deep">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default MitraProfile
