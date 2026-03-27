'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const brands = [
  { id: 1, name: 'Macrilan', src: '/brands/macrilan.png' },
  { id: 2, name: 'Payot', src: '/brands/payot.png' },
  { id: 3, name: 'Nina Secrets', src: '/brands/nina-secrets.png' },
  { id: 4, name: 'Mari Maria', src: '/brands/mari-maria.png' },
  { id: 5, name: 'Franciny Ehlke', src: '/brands/franciny.png' },
  { id: 6, name: 'Vizzela', src: '/brands/vizzela.png' },
  { id: 7, name: 'Ruby Rose', src: '/brands/ruby-rose.png' },
  { id: 8, name: 'Mascavo', src: '/brands/mascavo.png' },
  { id: 9, name: 'Schwarzkopf', src: '/brands/schwarzkopf.png' },
  { id: 10, name: 'Revlon', src: '/brands/revlon.png' },
  { id: 11, name: 'Hidratei', src: '/brands/hidratei.png' },
  { id: 12, name: 'Arvensis', src: '/brands/arvensis.png' },
  { id: 13, name: 'Kérastase', src: '/brands/kerastase.png' },
  { id: 14, name: 'Lola Cosmetics', src: '/brands/lola.png' },
  { id: 15, name: 'Sh+rd', src: '/brands/sh-rd.png' },
  { id: 16, name: 'Boca Rosa', src: '/brands/boca-rosa.png' },
  { id: 17, name: "D'Vines", src: '/brands/dvines.png' },
  { id: 18, name: 'Redken', src: '/brands/redken.png' },
  { id: 19, name: 'Haskell', src: '/brands/haskell.png' },
  { id: 20, name: "L'Oréal Professionnel", src: '/brands/loreal.png' },
  { id: 21, name: 'Moroccanoil', src: '/brands/moroccanoil.png' },
  { id: 22, name: 'Keune', src: '/brands/keune.png' },
  { id: 23, name: 'Truss', src: '/brands/truss.png' },
  { id: 24, name: 'Wella', src: '/brands/wella.png' },
  { id: 25, name: 'Luisance', src: '/brands/luisance.png' },
  { id: 26, name: 'Bruna Tavares', src: '/brands/bruna-tavares.png' },
  { id: 27, name: 'Dailus', src: '/brands/dailus.png' },
  { id: 28, name: 'Océane', src: '/brands/oceane.png' },
  { id: 29, name: 'Elizavecca', src: '/brands/elizavecca.png' },
  { id: 30, name: 'Senscience', src: '/brands/senscience.png' },
  { id: 31, name: 'Braé', src: '/brands/brae.png' },
  { id: 32, name: 'Widi Care', src: '/brands/widi-care.png' },
  { id: 33, name: 'Ruby Kisses', src: '/brands/ruby-kisses.png' },
]

function BrandLogo({ name, src }: { name: string; src: string }) {
  return (
    <div
      className="h-[4.5rem] min-w-[7.5rem] max-w-[9rem] p-1.5 rounded-2xl border border-rose-200/80 bg-white shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] hover:border-rose-300 hover:shadow-[0_8px_24px_-12px_rgba(225,29,72,0.15)] transition-all duration-300 shrink-0 cursor-default select-none"
      title={name}
    >
      <div className="h-full w-full min-h-0 min-w-0">
        <img
          src={src}
          alt={name}
          className="block h-full w-full object-contain object-center"
        />
      </div>
    </div>
  )
}

const track = [...brands, ...brands]

export default function BrandsCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="relative overflow-hidden bg-rose-50" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-zinc-50 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

      <div className="relative z-0 pt-16 pb-28">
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

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-rose-50 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-rose-50 to-transparent pointer-events-none" />

          <div className="flex gap-3 mb-3">
            <motion.div
              className="flex gap-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            >
              {track.map((brand, i) => (
                <BrandLogo key={`a-${brand.id}-${i}`} name={brand.name} src={brand.src} />
              ))}
            </motion.div>
          </div>

          <div className="flex gap-3">
            <motion.div
              className="flex gap-3"
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
            >
              {track.map((brand, i) => (
                <BrandLogo key={`b-${brand.id}-${i}`} name={brand.name} src={brand.src} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
