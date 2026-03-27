export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white py-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-900 font-semibold text-sm tracking-tight">
          Cutelaria do Isaías
        </p>
        <p className="text-zinc-400 text-xs text-center">
          &copy; {new Date().getFullYear()} Cutelaria do Isaías. Leblon &amp; Ipanema — Rio de Janeiro.
        </p>
        <a
          href="#inicio"
          className="text-zinc-400 text-xs hover:text-zinc-700 transition-colors"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  )
}
