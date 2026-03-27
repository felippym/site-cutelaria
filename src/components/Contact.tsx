'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { EnvelopeSimple, Phone, InstagramLogo, Clock } from '@phosphor-icons/react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<FormState>('idle')

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Nome é obrigatório'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'E-mail inválido'
    if (!form.message.trim()) e.message = 'Mensagem é obrigatória'
    return e
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setErrors({})
    setState('loading')
    setTimeout(() => setState('success'), 1800)
  }

  const inputBase =
    'w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all duration-200'

  return (
    <section id="contato" className="py-32 bg-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
            Entre em Contato
          </p>
          <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            Estamos aqui para
            <br />
            <span className="text-zinc-400">ajudar você</span>
          </h2>
          <p className="mt-5 text-zinc-500 text-base leading-relaxed max-w-[52ch]">
            Entre em contato conosco e agende sua visita. Nossa equipe de
            especialistas está pronta para atender você.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-12 md:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {state === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-64 flex flex-col items-start justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10l4 4 8-8" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-zinc-900 text-xl font-semibold tracking-tight mb-2">
                  Mensagem enviada!
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-[40ch]">
                  Em breve entraremos em contato. Obrigada pela sua mensagem.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-700 text-sm font-medium">Seu nome</label>
                  <input
                    className={inputBase}
                    placeholder="Nome completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && (
                    <p className="text-rose-500 text-xs">{errors.name}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-700 text-sm font-medium">Seu e-mail</label>
                  <input
                    type="email"
                    className={inputBase}
                    placeholder="voce@exemplo.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  {errors.email && (
                    <p className="text-rose-500 text-xs">{errors.email}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-700 text-sm font-medium">
                    Seu telefone{' '}
                    <span className="text-zinc-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    type="tel"
                    className={inputBase}
                    placeholder="(21) 9 8765-4321"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-700 text-sm font-medium">Sua mensagem</label>
                  <textarea
                    rows={5}
                    className={`${inputBase} resize-none`}
                    placeholder="Como podemos ajudar você?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errors.message && (
                    <p className="text-rose-500 text-xs">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={state === 'loading'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zinc-900 text-white text-sm font-medium tracking-tight hover:bg-zinc-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 mt-2"
                >
                  {state === 'loading' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando…
                    </>
                  ) : (
                    'Enviar mensagem'
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info — divide-y approach */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-zinc-100"
          >
            <div className="pb-7 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 mt-0.5">
                <EnvelopeSimple size={17} className="text-rose-400" weight="fill" />
              </div>
              <div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-1">E-mail</p>
                <a
                  href="mailto:contato@cutelariadoisaias.com.br"
                  className="text-zinc-700 text-sm hover:text-zinc-900 transition-colors"
                >
                  contato@cutelariadoisaias.com.br
                </a>
              </div>
            </div>

            <div className="py-7 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 mt-0.5">
                <Phone size={17} className="text-rose-400" weight="fill" />
              </div>
              <div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-1">Telefones</p>
                <p className="text-zinc-700 text-sm">Leblon: (21) 3456-7890</p>
                <p className="text-zinc-700 text-sm">Ipanema: (21) 3456-7891</p>
              </div>
            </div>

            <div className="py-7 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 mt-0.5">
                <InstagramLogo size={17} className="text-rose-400" weight="fill" />
              </div>
              <div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-1">Instagram</p>
                <a
                  href="https://instagram.com/cutelariadoisaias"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 text-sm hover:text-zinc-900 transition-colors"
                >
                  @cutelariadoisaias
                </a>
              </div>
            </div>

            <div className="pt-7 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 mt-0.5">
                <Clock size={17} className="text-rose-400" weight="fill" />
              </div>
              <div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest mb-1">
                  Horário de funcionamento
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between gap-8 text-sm">
                    <span className="text-zinc-500">Segunda a Sexta</span>
                    <span className="text-zinc-700 font-medium">9h às 20h</span>
                  </div>
                  <div className="flex justify-between gap-8 text-sm">
                    <span className="text-zinc-500">Sábado</span>
                    <span className="text-zinc-700 font-medium">9h às 20h</span>
                  </div>
                  <div className="flex justify-between gap-8 text-sm">
                    <span className="text-zinc-500">Domingo</span>
                    <span className="text-zinc-700 font-medium">10h às 18h</span>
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
