import { useState } from 'react'
import { Brain, Droplet, Eye, HeartPulse, Leaf, Scale } from 'lucide-react'
import { avocadoBenefits } from '../data/menuData.js'

const EDUCATION_PHOTO = '/images/edukasi-alpukat.jpg'

const icons = {
  otak: Brain,
  kolesterol: Droplet,
  mata: Eye,
  'berat-badan': Scale,
  jantung: HeartPulse,
}

function EducationSection() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="edukasi" className="border-t border-stone-200/80 px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">Edukasi</p>
          <h2 className="heading mt-4">Kebaikan dalam sebutir alpukat.</h2>
          <div className="mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-sage ring-1 ring-forest/10">
            {!imgError ? (
              <img
                src={EDUCATION_PHOTO}
                alt="Buah alpukat segar"
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center text-forest">
                <Leaf className="size-12" strokeWidth={1} aria-hidden="true" />
              </div>
            )}
          </div>
          <p className="mt-6 flex gap-3 rounded-2xl bg-sage p-6 text-sm leading-relaxed text-forest-deep">
            <Leaf className="size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {avocadoBenefits.nutritionNote}
          </p>
        </div>
        <ol className="divide-y divide-stone-200/80 border-y border-stone-200/80 self-start">
          {avocadoBenefits.items.map((benefit) => {
            const Icon = icons[benefit.id] ?? Leaf
            return (
              <li key={benefit.id} className="flex items-center gap-5 py-6">
                <Icon className="size-6 shrink-0 text-forest" strokeWidth={1.25} aria-hidden="true" />
                <span className="font-display text-xl text-forest-deep">{benefit.title}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default EducationSection
