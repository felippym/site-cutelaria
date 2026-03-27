'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { WhatsappLogo, ArrowRight, Funnel, Play } from '@phosphor-icons/react'
import { whatsappHref } from '../whatsapp'

// ─── Shared data ────────────────────────────────────────────────────────────
export const categories = ['Todos', 'Cabelo', 'Skincare', 'Maquiagem', 'Perfumaria']

export const products = [
  {
    id: 1,
    name: 'Shampoo Nutritive',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-1.webp',
    badge: 'Mais vendido',
    badgeColor: 'bg-rose-500',
  },
  {
    id: 2,
    name: 'Condicionador Care',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-2.webp',
    badge: 'Novo',
    badgeColor: 'bg-emerald-500',
  },
  {
    id: 3,
    name: 'Máscara Blend',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-3.webp',
    badge: null,
    badgeColor: '',
  },
  {
    id: 4,
    name: 'Óleo Treatment',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-4.jpg',
    badge: 'Exclusivo',
    badgeColor: 'bg-amber-500',
  },
  {
    id: 5,
    name: 'Sérum Brilliance',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-5.webp',
    badge: null,
    badgeColor: '',
  },
  {
    id: 6,
    name: 'Leave-in Vital',
    brand: 'Keune',
    category: 'Cabelo',
    image: '/keune-6.webp',
    badge: 'Mais vendido',
    badgeColor: 'bg-rose-500',
  },
  {
    id: 7,
    name: 'Paleta de Sombras Nude',
    brand: 'Urban Decay',
    category: 'Maquiagem',
    image: 'https://picsum.photos/seed/product-palette/600/700',
    badge: 'Novo',
    badgeColor: 'bg-emerald-500',
  },
  {
    id: 8,
    name: 'Body Splash Romântico',
    brand: 'Sol de Janeiro',
    category: 'Perfumaria',
    image: 'https://picsum.photos/seed/product-body/600/700',
    badge: null,
    badgeColor: '',
  },
]

// ─── ProductCard ─────────────────────────────────────────────────────────────
function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide`}>
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-all duration-300 flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100">
          <a
            href={whatsappHref(`Olá! Tenho interesse no produto: ${product.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-zinc-900 text-xs font-semibold px-4 py-2.5 rounded-xl active:scale-[0.97] transition-transform duration-150 shadow-lg"
          >
            <WhatsappLogo size={15} weight="fill" className="text-emerald-500" />
            Pedir via WhatsApp
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-1 px-1">
        <span className="text-zinc-400 text-xs tracking-wide">{product.brand}</span>
        <h3 className="text-zinc-900 text-sm font-medium tracking-tight leading-snug">
          {product.name}
        </h3>
      </div>
    </motion.div>
  )
}

// ─── CategoryFilter + ProductGrid (shared sub-components) ───────────────────
function CategoryFilter({ active, onChange }: { active: string; onChange: (c: string) => void }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      <Funnel size={15} className="text-zinc-400 shrink-0" />
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
            active === cat
              ? 'bg-zinc-900 text-white'
              : 'bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-400 hover:text-zinc-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

function ProductGrid({ active }: { active: string }) {
  const filtered = active === 'Todos' ? products : products.filter((p) => p.category === active)
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10"
      >
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}

function WhatsAppCatalogLink({ className }: { className?: string }) {
  return (
    <a
      href={whatsappHref('Olá! Gostaria de ver o catálogo completo.')}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 text-zinc-700 text-sm font-medium hover:border-zinc-900 hover:text-zinc-900 transition-all duration-200 ${className ?? ''}`}
    >
      <WhatsappLogo size={16} weight="fill" className="text-emerald-500" />
      Ver catálogo completo
      <ArrowRight size={14} />
    </a>
  )
}

// ─── Section 1: Vídeo Keune + Catálogo ──────────────────────────────────────
export function CatalogWithVideo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('Todos')
  const [playing, setPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) { videoRef.current.pause(); setPlaying(false) }
    else { videoRef.current.play(); setPlaying(true) }
  }

  return (
    <section className="py-32 bg-zinc-50" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
              Em destaque
            </p>
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Linha Keune
              <br />
              <span className="text-zinc-400">cuidado de alto padrão</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block"
          >
            <WhatsAppCatalogLink />
          </motion.div>
        </div>

        {/* Video + grid side by side */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 mb-10"
        >
          {/* Vídeo Keune */}
          <div
            className="relative rounded-3xl overflow-hidden bg-zinc-900 cursor-pointer group"
            style={{ minHeight: '420px' }}
            onClick={togglePlay}
          >
            <video
              ref={videoRef}
              src="/keune.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />

            {/* Play/pause button */}
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                {playing
                  ? <span className="w-3.5 h-3.5 flex gap-1"><span className="w-1 h-full bg-white rounded-sm block"/><span className="w-1 h-full bg-white rounded-sm block"/></span>
                  : <Play size={20} weight="fill" className="text-white ml-0.5" />
                }
              </div>
            </div>

            {/* Label */}
            <div className="absolute bottom-5 left-5">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-medium">
                Keune — Linha Profissional
              </span>
            </div>
          </div>

          {/* Grid compacto — 3 colunas dentro do painel direito */}
          <div>
            <div className="mb-5">
              <CategoryFilter active={active} onChange={setActive} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8"
              >
                {(active === 'Todos' ? products : products.filter(p => p.category === active))
                  .slice(0, 6)
                  .map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Mobile CTA */}
        <div className="flex md:hidden justify-center mt-6">
          <WhatsAppCatalogLink />
        </div>
      </div>
    </section>
  )
}

// ─── Section 2: Catálogo completo ───────────────────────────────────────────
export default function Catalog() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('Todos')

  return (
    <section className="py-32 bg-zinc-50" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
              Vitrine &amp; Catálogo
            </p>
            <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Produtos selecionados
              <br />
              <span className="text-zinc-400">para você</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block"
          >
            <WhatsAppCatalogLink />
          </motion.div>
        </div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <CategoryFilter active={active} onChange={setActive} />
        </motion.div>

        {/* Full grid */}
        <ProductGrid active={active} />

        {/* Mobile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex md:hidden justify-center"
        >
          <WhatsAppCatalogLink />
        </motion.div>

      </div>
    </section>
  )
}
