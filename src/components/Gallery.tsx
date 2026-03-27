'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowsOut } from '@phosphor-icons/react'

const images = [
  { seed: 'gallery-vitrine', label: 'Vitrine elegante com produtos de beleza' },
  { seed: 'gallery-clients', label: 'Clientes experimentando produtos na loja' },
  { seed: 'gallery-consult', label: 'Área de consultoria de beleza' },
  { seed: 'gallery-display', label: 'Display de produtos premium' },
  { seed: 'gallery-entrance', label: 'Entrada elegante da loja' },
  { seed: 'gallery-session', label: 'Sessão de consultoria de beleza' },
]

function GalleryItem({
  src,
  label,
  index,
  onOpen,
}: {
  src: string
  label: string
  index: number
  onOpen: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative group rounded-2xl overflow-hidden cursor-pointer"
      style={{ aspectRatio: index % 3 === 0 ? '4/5' : '3/4' }}
      onClick={onOpen}
    >
      <img
        src={src}
        alt={label}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/30 transition-all duration-300 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
            <ArrowsOut size={18} className="text-zinc-700" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section className="py-32 bg-zinc-50" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="text-rose-400 text-xs font-medium tracking-[0.18em] uppercase mb-4">
            Nossa Galeria
          </p>
          <h2 className="text-zinc-900 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            Espaços que contam
            <br />
            <span className="text-zinc-400">nossa história</span>
          </h2>
        </motion.div>

        {/* Masonry-inspired asymmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <GalleryItem
              key={img.seed}
              src={`https://picsum.photos/seed/${img.seed}/600/800`}
              label={img.label}
              index={i}
              onOpen={() => setLightbox(`https://picsum.photos/seed/${img.seed}/1200/900`)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-zinc-950/90 flex items-center justify-center p-6 cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              src={lightbox}
              alt=""
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
