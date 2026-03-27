'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '10+', label: 'Anos de experiência' },
  { value: '2', label: 'Lojas exclusivas' },
  { value: '100+', label: 'Marcas premium' },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="sobre" className="py-32 bg-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Asymmetric 2-column split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left: Image with floating stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <video
                src="/cutelaria.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="/cutelaria.jpeg"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/30 to-transparent" />
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.12)] border border-zinc-100 p-6"
            >
              <div className="flex gap-8">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-2xl font-semibold text-zinc-900 tracking-tight">
                      {s.value}
                    </span>
                    <span className="text-xs text-zinc-400 mt-0.5 whitespace-nowrap">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:pt-8"
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
              Nossa Essência
            </p>

            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-7">
              Mais de uma década
              <br />
              <span className="text-zinc-400">de beleza autêntica</span>
            </h2>

            <div className="space-y-5 text-zinc-500 text-base leading-relaxed max-w-[55ch]">
              <p>
                Há mais de uma década, criamos experiências únicas de beleza no coração
                do Rio de Janeiro. Nossas lojas no Leblon e Ipanema são mais que pontos
                de venda — são santuários de bem-estar e autoestima.
              </p>
              <p>
                Acreditamos que cada mulher possui uma beleza única que merece ser
                celebrada. Por isso, oferecemos atendimento personalizado, produtos de
                alta qualidade e um ambiente acolhedor onde você pode se conectar com
                sua melhor versão.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-100">
              <a
                href="#lojas"
                className="inline-flex items-center gap-2 text-zinc-900 text-sm font-medium tracking-tight hover:gap-3 transition-all duration-200"
              >
                Conheça nossas lojas
                <span className="text-rose-400">&#8594;</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
