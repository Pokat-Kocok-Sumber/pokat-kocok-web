import { useState } from 'react'
import { Bot, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl } from '../data/menuData.js'

// TODO (pemilik file): input chat dan koneksi ke backend API.
// Jangan simpan API key di frontend; panggil lewat backend sendiri.
function PokatBot() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          id="pokatbot-panel"
          role="dialog"
          aria-label="PokatBot"
          className="glass w-72 max-w-[calc(100vw-2rem)] rounded-3xl bg-white/90 p-5"
        >
          <p className="flex items-center gap-2 border-b border-stone-200/80 pb-3 font-display text-lg text-forest-deep">
            <Bot className="size-5" strokeWidth={1.5} aria-hidden="true" />
            PokatBot
          </p>
          <p className="py-4 text-sm leading-relaxed">
            Halo! PokatBot sedang disiapkan. Sementara itu, tanya langsung lewat WhatsApp, ya.
          </p>
          <a
            href={buildWhatsAppUrl('Halo, saya mau bertanya.')}
            target="_blank"
            rel="noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Chat WhatsApp
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="pokatbot-panel"
        aria-label={isOpen ? 'Tutup PokatBot' : 'Buka PokatBot'}
        className="glass grid size-16 place-items-center rounded-full p-1.5 transition-all hover:-translate-y-0.5 motion-reduce:transform-none"
      >
        <span className="grid size-full place-items-center rounded-full bg-forest text-canvas">
          {isOpen ? <X className="size-5" /> : <Bot className="size-6" strokeWidth={1.5} />}
        </span>
      </button>
    </div>
  )
}

export default PokatBot
