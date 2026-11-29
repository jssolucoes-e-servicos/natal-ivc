import Link from 'next/link'
import { Sparkles, ArrowRight, Gift } from 'lucide-react'
import { getDepartments, getGifts } from '@/lib/gifts-service'

export const dynamic = 'force-dynamic'

export default async function DepartamentosIndexPage() {
  const departments = await getDepartments()
  const allAvailableGifts = await getGifts(undefined, false)

  // Filtrar apenas departamentos que possuem presentes disponíveis
  const activeDepartments = departments
    .map((dept) => {
      const availableGifts = allAvailableGifts.filter((g) => g.departmentId === dept.id)
      const totalUnits = availableGifts.reduce((acc, g) => acc + g.availableQuantity, 0)
      return {
        ...dept,
        availableGiftsCount: availableGifts.length,
        totalAvailableUnits: totalUnits,
      }
    })
    .filter((dept) => dept.availableGiftsCount > 0)

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-14 flex flex-col gap-10">
      {/* Cabeçalho */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/70 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Ministérios da Igreja Viva em Células</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
          Escolha um Departamento
        </h1>
        <p className="text-base sm:text-lg text-emerald-100/80 leading-relaxed">
          Cada ministério preparou uma lista especial de necessidades e presentes de Natal.
          Selecione o departamento que você deseja abençoar para abrir a lista exclusiva de itens!
        </p>
      </div>

      {/* Grade de Cards dos Departamentos */}
      {activeDepartments.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-3xl bg-emerald-950/60 border border-amber-500/30">
          <Gift className="w-14 h-14 text-amber-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Todos os presentes já foram abençoados!</h3>
          <p className="text-emerald-100/80 text-base max-w-lg mx-auto">
            Agradecemos a todos que participaram da nossa Árvore de Gratidão. Não há mais itens pendentes para apadrinhar no momento.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeDepartments.map((dept) => {
            const deptGiftsCount = dept.totalAvailableUnits

            return (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.slug}`}
                className="group relative overflow-hidden rounded-3xl bg-emerald-950/70 border border-amber-500/20 hover:border-amber-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-red-950/40 flex flex-col"
              >
                {/* Foto de Capa do Departamento */}
                <div className="h-52 w-full relative overflow-hidden bg-emerald-900">
                  <img
                    src={
                      dept.imageUrl ||
                      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'
                    }
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />

                  {/* Badge de Presentes Disponíveis */}
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border bg-red-800/90 text-amber-200 border-amber-400/40 shadow-md">
                      {deptGiftsCount} {deptGiftsCount === 1 ? 'presente disponível' : 'presentes disponíveis'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-white drop-shadow">
                      {dept.name}
                    </h2>
                  </div>
                </div>

                {/* Descrição e Botão de Ação */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-xs sm:text-sm text-emerald-100/80 line-clamp-3 leading-relaxed">
                    {dept.description || 'Lista de presentes preparados com amor pelos líderes do ministério.'}
                  </p>

                  <div className="pt-3 border-t border-emerald-900/80 flex items-center justify-between text-sm font-bold text-amber-300 group-hover:text-amber-200">
                    <span className="flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-amber-400" />
                      <span>Ver {dept.availableGiftsCount} {dept.availableGiftsCount === 1 ? 'item' : 'itens'}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
