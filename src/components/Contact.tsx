'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { InstagramLogo, Clock, WhatsappLogo, ArrowRight } from '@phosphor-icons/react'
import { whatsappHref, WHATSAPP_DISPLAY } from '../whatsapp'

const msgLeblon = 'Olá! Vim pelo site da Cutelaria do Isaías — Loja Leblon.'
const msgIpanema = 'Olá! Vim pelo site da Cutelaria do Isaías — Loja Ipanema.'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contato"
      className="relative py-20 md:py-24 bg-zinc-50 border-t border-zinc-200/60"
      ref={ref}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl lg:max-w-none lg:pr-4"
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
              Entre em Contato
            </p>
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Estamos aqui para
              <br />
              <span className="text-zinc-400">ajudar você</span>
            </h2>
            <p className="mt-5 text-zinc-500 text-base leading-relaxed max-w-[50ch]">
              Entre em contato e tire suas dúvidas sobre produtos e serviços. Escolha a loja e fale
              conosco pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 max-w-md">
              <a
                href={whatsappHref(msgLeblon, 'leblon')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-zinc-900 text-white text-[15px] font-medium tracking-tight hover:bg-zinc-800 active:scale-[0.98] transition-all duration-200 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.35)]"
              >
                <WhatsappLogo size={22} weight="fill" className="text-emerald-400 shrink-0" />
                <span className="flex flex-col items-start gap-0.5 min-w-0">
                  <span className="leading-tight">WhatsApp · Loja Leblon</span>
                  <span className="text-xs font-normal text-zinc-400 tabular-nums">
                    {WHATSAPP_DISPLAY.leblon}
                  </span>
                </span>
                <ArrowRight size={18} weight="bold" className="opacity-80 shrink-0 ml-auto" />
              </a>
              <a
                href={whatsappHref(msgIpanema, 'ipanema')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white text-zinc-900 border border-zinc-200 text-[15px] font-medium tracking-tight hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98] transition-all duration-200"
              >
                <WhatsappLogo size={22} weight="fill" className="text-emerald-600 shrink-0" />
                <span className="flex flex-col items-start gap-0.5 min-w-0">
                  <span className="leading-tight">WhatsApp · Loja Ipanema</span>
                  <span className="text-xs font-normal text-zinc-500 tabular-nums">
                    {WHATSAPP_DISPLAY.ipanema}
                  </span>
                </span>
                <ArrowRight size={18} weight="bold" className="text-zinc-400 shrink-0 ml-auto" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-zinc-200/80 bg-white p-6 md:p-8 shadow-[0_4px_28px_-12px_rgba(0,0,0,0.08)] divide-y divide-zinc-100"
          >
            <div className="flex items-start gap-4 pb-6 md:pb-7">
              <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                <InstagramLogo size={18} className="text-rose-400" weight="fill" />
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-2">Instagram</p>
                <a
                  href="https://instagram.com/cutelariadoisaias"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 text-sm font-medium hover:text-zinc-900 transition-colors inline-flex items-center gap-1"
                >
                  @cutelariadoisaias
                  <ArrowRight size={14} weight="bold" className="text-zinc-400" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-6 md:pt-7">
              <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-rose-400" weight="fill" />
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-3">
                  Horário de funcionamento
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-6">
                    <span className="text-zinc-500">Segunda a sexta</span>
                    <span className="text-zinc-800 font-medium tabular-nums shrink-0">9h às 19h</span>
                  </div>
                  <div className="flex justify-between gap-6">
                    <span className="text-zinc-500">Sábado</span>
                    <span className="text-zinc-800 font-medium tabular-nums shrink-0">9h às 17h</span>
                  </div>
                  <div className="flex justify-between gap-6">
                    <span className="text-zinc-500">Domingo</span>
                    <span className="text-zinc-800 font-medium shrink-0">Fechado</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
