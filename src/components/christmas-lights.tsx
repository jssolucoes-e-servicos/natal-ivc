import React from 'react'

/**
 * Componente decorativo de luzes de Natal penduradas no topo da página
 */
export function ChristmasLights() {
  const colors = [
    'christmas-light-gold',
    'christmas-light-red',
    'christmas-light-green',
    'christmas-light-gold',
    'christmas-light-red',
    'christmas-light-green',
  ]

  return (
    <div className="w-full overflow-hidden select-none pointer-events-none py-1.5 flex justify-around items-center border-b border-amber-500/20 bg-emerald-950/40 backdrop-blur-sm">
      {Array.from({ length: 24 }).map((_, i) => {
        const colorClass = colors[i % colors.length]
        return (
          <div key={i} className="flex flex-col items-center">
            {/* Suporte da lâmpada */}
            <div className="w-1 h-1.5 bg-emerald-900 rounded-t-sm" />
            {/* Lâmpada brilhante */}
            <div className={`w-2.5 h-3.5 rounded-full ${colorClass} bg-current shadow-sm`} />
          </div>
        )
      })}
    </div>
  )
}
