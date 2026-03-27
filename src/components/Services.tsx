'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  UserCircle,
  Globe,
  CalendarStar,
  Sparkle,
} from '@phosphor-icons/react'

const services = [
  {
    icon: UserCircle,
    title: 'Consultoria Personalizada',
    description:
      'Atendimento individual com especialistas em beleza para encontrar os produtos ideais para você.',
  },
  {
    icon: Globe,
    title: 'Marcas Internacionais',
    description:
      'Seleção exclusiva das melhores marcas de cosméticos premium do mundo, sempre com novidades.',
  },
  {
    icon: CalendarStar,
    title: 'Eventos Exclusivos',
    description:
      'Workshops, lançamentos e eventos especiais para nossas clientes mais especiais.',
  },
  {
    icon: Sparkle,
    title: 'Experiência Premium',
    description:
      'Ambiente acolhedor e sofisticado onde cada visita é uma experiência única de bem-estar.',
  },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="servicos" className="py-32 bg-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-16 md:gap-24">
          {/* Left: heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:sticky md:top-28 self-start"
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-5">
              Nossos Diferenciais
            </p>
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              O que nos
              <br />
              <span className="text-zinc-400">torna únicos</span>
            </h2>
            <p className="mt-6 text-zinc-500 text-base leading-relaxed max-w-[42ch]">
              O cuidado especial com cada detalhe da sua experiência é o que
              define a Cutelaria do Isaías.
            </p>
          </motion.div>

          {/* Right: list — divide-y instead of cards (anti-card-overuse rule) */}
          <div className="divide-y divide-zinc-100">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-8 flex items-start gap-6 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0 group-hover:bg-rose-100 transition-colors duration-200">
                    <Icon size={20} className="text-rose-400" weight="fill" />
                  </div>
                  <div>
                    <h3 className="text-zinc-900 font-medium tracking-tight mb-2">
                      {s.title}
                    </h3>
                    <p className="text-zinc-500 text-sm leading-relaxed max-w-[50ch]">
                      {s.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
