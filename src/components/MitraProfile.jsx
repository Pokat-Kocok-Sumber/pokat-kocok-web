import { UserRound } from 'lucide-react'
import { umkmInfo } from '../data/menuData.js'

// TODO (pemilik file): foto mitra dan cerita usaha dari hasil wawancara.
function MitraProfile() {
  const facts = [
    { label: 'Usia', value: `${umkmInfo.owner.age} tahun` },
    { label: 'Lama usaha', value: umkmInfo.businessAge },
    { label: 'Cabang', value: umkmInfo.branchNote },
  ]

  return (
    <section id="profil" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-sage text-forest ring-1 ring-forest/10">
          <UserRound className="size-8" strokeWidth={1.25} aria-hidden="true" />
        </span>
        <p className="eyebrow mt-8">Profil Mitra</p>
        <h2 className="heading mt-4">{umkmInfo.owner.name}</h2>
        <p className="mt-4">
          Pemilik {umkmInfo.name}, {umkmInfo.subtitle}.
        </p>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-200/80 sm:grid-cols-3">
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
