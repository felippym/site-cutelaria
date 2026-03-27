'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const brands = [
  { id: 1,  name: 'Keune' },
  { id: 2,  name: 'Wella' },
  { id: 3,  name: 'Kérastase' },
  { id: 4,  name: 'La Roche-Posay' },
  { id: 5,  name: 'Lancôme' },
  { id: 6,  name: 'NARS' },
  { id: 7,  name: 'Urban Decay' },
  { id: 8,  name: 'Isdin' },
  { id: 9,  name: 'Sol de Janeiro' },
  { id: 10, name: 'Kiko Milano' },
  { id: 11, name: 'Payot' },
  { id: 12, name: 'Natura' },
  { id: 13, name: 'O Boticário' },
  { id: 14, name: 'Vichy' },
  { id: 15, name: 'Redken' },
  { id: 16, name: 'MAC' },
]

function BrandLogo({ name }: { name: string }) {
  return (
    <div className="h-16 w-16 flex items-center justify-center rounded-2xl border border-rose-200 bg-white hover:bg-rose-100 hover:border-rose-300 transition-all duration-300 shrink-0 cursor-default select-none p-2" title={name}>
      <img src="/cosmetic.png" alt={name} className="w-full h-full object-contain" />
    </div>
  )
}

const track = [...brands, ...brands]

export default function BrandsCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="relative overflow-hidden bg-rose-50" ref={ref}>
      {/* Quebra superior: zinc-50 (Keune) → rose-50 */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-zinc-50 to-transparent pointer-events-none z-10" />
      {/* Quebra inferior: rose-50 → white (Wella) */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

      <div className="relative z-0 pt-16 pb-28">
        {/* Header */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-3">
              Nossas Marcas
            </p>
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              +100 marcas premium
              <br />
              <span className="text-zinc-400">em um só lugar</span>
            </h2>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-rose-50 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-rose-50 to-transparent pointer-events-none" />

          <div className="flex gap-3 mb-3">
            <motion.div
              className="flex gap-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              {track.map((brand, i) => (
                <BrandLogo key={`a-${brand.id}-${i}`} name={brand.name} />
              ))}
            </motion.div>
          </div>

          <div className="flex gap-3">
            <motion.div
              className="flex gap-3"
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            >
              {track.map((brand, i) => (
                <BrandLogo key={`b-${brand.id}-${i}`} name={brand.name} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
