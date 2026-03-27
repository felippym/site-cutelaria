'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
} from '@phosphor-icons/react'

const stores = [
  {
    name: 'Loja Leblon',
    neighborhood: 'Leblon',
    address: 'Rua Dias Ferreira, 123 — Leblon, Rio de Janeiro — RJ',
    phone: '(21) 3456-7890',
    hours: 'Seg a Sáb: 9h às 20h | Dom: 10h às 18h',
    image: '/loja-leblon.png',
    objectPosition: 'top center',
  },
  {
    name: 'Loja Ipanema',
    neighborhood: 'Ipanema',
    address: 'Rua Visconde de Pirajá, 456 — Ipanema, Rio de Janeiro — RJ',
    phone: '(21) 3456-7891',
    hours: 'Seg a Sáb: 9h às 20h | Dom: 10h às 18h',
    image: '/loja-ipanema.png',
    objectPosition: 'center',
  },
]

export default function Stores() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="lojas" className="py-32 bg-zinc-50" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
            Nossas Lojas
          </p>
          <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] max-w-xl">
            Dois endereços no coração
            <br />
            <span className="text-zinc-400">do Rio de Janeiro</span>
          </h2>
          <p className="mt-5 text-zinc-500 text-base leading-relaxed max-w-[55ch]">
            Cada loja com sua personalidade única e o mesmo padrão de excelência que
            nos define há mais de uma década.
          </p>
        </motion.div>

        {/* Zig-zag layout — NOT 3-column equal cards (banned by skill) */}
        <div className="space-y-12">
          {stores.map((store, i) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.15,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-zinc-200/60 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] ${
                i % 2 === 1 ? 'md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-72 md:h-full min-h-[320px]">
                <img
                  src={store.image}
                  alt={store.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: store.objectPosition }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/20 to-transparent" />
                <div className="absolute top-6 left-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-zinc-700 border border-white/60">
                    {store.neighborhood}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-zinc-900 text-2xl font-semibold tracking-tight mb-6">
                  {store.name}
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-rose-400 mt-0.5 shrink-0" weight="fill" />
                    <span className="text-zinc-500 text-sm leading-relaxed">
                      {store.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-rose-400 shrink-0" weight="fill" />
                    <span className="text-zinc-500 text-sm">{store.phone}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-rose-400 mt-0.5 shrink-0" weight="fill" />
                    <span className="text-zinc-500 text-sm leading-relaxed">
                      {store.hours}
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-100">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-900 text-sm font-medium tracking-tight hover:text-rose-500 transition-colors duration-200"
                  >
                    Como chegar
                    <ArrowUpRight size={15} weight="bold" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
