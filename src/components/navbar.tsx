import Link from 'next/link'
import { Gift, Sparkles, HeartHandshake, ShieldCheck, Heart } from 'lucide-react'

/**
 * Barra de navegação principal da campanha de Natal
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-emerald-950/85 backdrop-blur-md border-b border-amber-500/20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-2.5 sm:gap-3 group transition-transform hover:scale-105"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-red-950/50 flex-shrink-0">
            <Gift className="w-5 h-5 text-amber-100" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-semibold tracking-wider text-amber-400 uppercase flex items-center gap-1.5">
              <span>Igreja Viva em Células</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            </div>
            <div className="text-sm sm:text-base font-bold text-slate-100 leading-tight">
              Natal da Gratidão
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          {/* Botão Departamentos */}
          <Link
            href="/departamentos"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-emerald-100 bg-emerald-900/40 border border-emerald-700/50 hover:bg-emerald-900/70 hover:text-white transition-all"
          >
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Departamentos</span>
          </Link>

          {/* Botão Meus Presentes */}
          <Link
            href="/meus-presentes"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-950/40 transition-all hover:scale-105 active:scale-95"
          >
            <Heart className="w-4 h-4 fill-slate-950" />
            <span>Meus Presentes</span>
          </Link>

          {/* Botão Admin */}
          <Link
            href="/admin"
            className="p-2 rounded-full text-emerald-300/60 hover:text-amber-300 hover:bg-emerald-900/40 transition-colors"
            title="Painel Administrativo"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
