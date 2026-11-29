import Link from 'next/link'
import { Heart, Sparkles } from 'lucide-react'

/**
 * Rodapé da campanha de Natal
 */
export function Footer() {
  return (
    <footer className="w-full bg-emerald-950/90 border-t border-amber-500/20 py-8 px-4 text-center mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
        <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-sm">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Igreja Viva em Células — Campanha de Natal</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>
        <p className="text-sm text-emerald-200/80 max-w-md">
          &ldquo;Cada um dê conforme determinou em seu coração, não com tristeza ou por obrigação, pois Deus ama quem dá com alegria.&rdquo; — 2 Coríntios 9:7
        </p>
        <div className="flex items-center gap-1 text-xs text-emerald-400/60 pt-2 border-t border-emerald-900/60 w-full justify-center">
          <span>Feito com</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          <span>para abençoar os ministérios e departamentos da nossa igreja</span>
        </div>
      </div>
    </footer>
  )
}
