'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star, WhatsappLogo, HandHeart, Trophy, Sparkle } from '@phosphor-icons/react'

const floatingCards = [
  {
    id: 'experience',
    icon: Trophy,
    iconColor: 'text-amber-500',
    title: '24 anos',
    sub: 'de experiência',
    // top-left do vídeo
    position: 'top-[6%] -left-[10%]',
    delay: 0.8,
  },
  {
    id: 'google',
    icon: Star,
    iconColor: 'text-yellow-500',
    title: '4.9 / 5',
    sub: 'Avaliação Google',
    extra: '★★★★★',
    // top-right do vídeo
    position: 'top-[8%] -right-[12%]',
    delay: 1.0,
  },
  {
    id: 'satisfaction',
    icon: Sparkle,
    iconColor: 'text-rose-500',
    title: '98,3%',
    sub: 'de satisfação',
    // meio-direita
    position: 'top-[46%] -right-[14%]',
    delay: 1.15,
  },
  {
    id: 'whatsapp',
    icon: WhatsappLogo,
    iconColor: 'text-emerald-500',
    title: 'Entrega via',
    sub: 'WhatsApp',
    // bottom-left
    position: 'bottom-[10%] -left-[12%]',
    delay: 1.3,
  },
  {
    id: 'atendimento',
    icon: HandHeart,
    iconColor: 'text-pink-400',
    title: 'Atendimento',
    sub: 'personalizado',
    // bottom-right
    position: 'bottom-[12%] -right-[10%]',
    delay: 1.45,
  },
]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] bg-zinc-950 flex items-center overflow-hidden"
    >
      {/* Noise grain texture */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Subtle radial ambient glow behind the right column */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[55%] h-[80%] rounded-full bg-rose-900/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full pt-24 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* ── LEFT: Text ── */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-rose-300/80 text-xs font-medium tracking-[0.18em] uppercase mb-6"
            >
              Leblon &amp; Ipanema — Rio de Janeiro
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-white font-semibold tracking-tight leading-[1.05] text-[clamp(2.4rem,4.5vw,4rem)] mb-6"
            >
              Beleza que transcende
              <br />
              <span className="text-zinc-400">o tempo</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-zinc-400 text-base leading-relaxed max-w-[48ch] mb-10"
            >
              Experiências que inspiram. Sua beleza merece o melhor cuidado e atenção
              personalizada em dois endereços exclusivos no coração do Rio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#lojas"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-[15px] font-medium tracking-tight active:scale-[0.98] transition-all duration-200"
                style={{ backgroundColor: '#ffc200', color: '#18181b' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#e6af00')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ffc200')}
              >
                Descubra nossas lojas
                <ArrowRight size={16} weight="bold" />
              </a>
              <a
                href="#sobre"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl border border-white/20 text-white text-[15px] font-medium tracking-tight hover:border-white/40 hover:bg-white/5 active:scale-[0.98] transition-all duration-200"
              >
                Nossa essência
              </a>
            </motion.div>

            {/* ── Separator + Social proof ── */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-8 border-t border-white/10 flex items-center gap-5"
            >
              {/* Avatars stack */}
              <div className="flex -space-x-2.5">
                {[
                  'seed/avatar-camila/80/80',
                  'seed/avatar-renata/80/80',
                  'seed/avatar-julia/80/80',
                  'seed/avatar-beatriz/80/80',
                ].map((seed, i) => (
                  <div
                    key={seed}
                    className="w-9 h-9 rounded-full border-2 border-zinc-950 overflow-hidden"
                    style={{ zIndex: 4 - i }}
                  >
                    <img
                      src={`https://picsum.photos/${seed}`}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="w-px h-8 bg-white/10" />

              {/* Stars + text */}
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} weight="fill" className="text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-white text-sm font-semibold tracking-tight">4.9</span>
                  <span className="text-zinc-500 text-xs">no Google</span>
                </div>
                <p className="text-zinc-400 text-xs">
                  +350 clientes satisfeitas
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Video + floating cards ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[480px] md:max-w-none"
          >
            {/* Video container */}
            <div className="relative rounded-3xl overflow-hidden aspect-[9/14] md:aspect-[3/4] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.6)]">
              <video
                src="/cutelaria-hero.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="/cutelaria-hero.jpeg"
                className="absolute inset-0 w-full h-full object-cover"
              >
                {/* Fallback for browsers that don't support this video */}
                <img
                  src="/cutelaria-hero.jpeg"
                  alt="Cutelaria do Isaías"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </video>
              {/* Subtle vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* ── Floating cards ── */}
            {floatingCards.map((card) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: card.delay,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute ${card.position} z-20 hidden md:flex`}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 3.5 + Math.random() * 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: Math.random() * 1.5,
                    }}
                    className="flex items-center gap-3 bg-zinc-900/80 backdrop-blur-md rounded-2xl px-4 py-3 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] border border-white/10"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]`}>
                      <Icon size={18} className={card.iconColor} weight="fill" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-sm font-semibold tracking-tight leading-none">
                        {card.title}
                      </span>
                      {card.sub ? (
                        <span className="text-zinc-400 text-xs mt-0.5 whitespace-nowrap leading-none">
                          {card.sub}
                        </span>
                      ) : null}
                      {card.extra && (
                        <span className="text-yellow-400 text-[10px] mt-0.5 leading-none">
                          {card.extra}
                        </span>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}

            {/* Mobile: cards in a row below the video */}
            <div className="md:hidden mt-6 flex flex-wrap gap-2 justify-center">
              {floatingCards.map((card) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={`mobile-${card.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: card.delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)]"
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 backdrop-blur-sm bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
                      <Icon size={14} className={card.iconColor} weight="fill" />
                    </div>
                    <div>
                      <span className="text-white text-xs font-semibold">{card.title}</span>
                      {card.sub ? (
                        <span className="text-zinc-400 text-[10px] block leading-none mt-0.5">
                          {card.sub}
                        </span>
                      ) : null}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>
    </section>
  )
}
