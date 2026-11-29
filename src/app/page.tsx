import Link from 'next/link'
import { 
  Gift, 
  Sparkles, 
  Heart, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  ShoppingBag, 
  Calendar 
} from 'lucide-react'
import { getDepartments, getGifts } from '@/lib/gifts-service'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const departments = await getDepartments()
  const allAvailableGifts = await getGifts(undefined, false)

  // Filtrar apenas departamentos que possuem presentes disponíveis
  const departmentsWithAvailableGifts = departments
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
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full py-16 md:py-24 px-4 overflow-hidden flex flex-col items-center text-center">
        {/* Glow dourado e vermelho de fundo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Badge festivo */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/60 border border-amber-400/40 text-amber-300 text-xs md:text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm gold-border">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Campanha de Natal • Igreja Viva em Células</span>
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Árvore de Gratidão: <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent drop-shadow-sm">
              Presenteie Nossos Ministérios
            </span>
          </h1>

          {/* Subtítulo caloroso e explicativo */}
          <p className="text-base sm:text-lg md:text-xl text-emerald-100/90 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            O Natal é tempo de celebrar o maior presente que a humanidade já recebeu: <strong>Jesus</strong>! 
            Neste fim de ano, convidamos você e sua família a abençoarem os departamentos da nossa igreja através de presentes 
            que equiparão cada ministério para o próximo ano.
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/departamentos"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base md:text-lg text-white bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 border border-amber-400/50 shadow-lg shadow-red-950/80 transition-all hover:scale-105 active:scale-95 group gold-glow"
            >
              <Gift className="w-6 h-6 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>Quero Presentear</span>
              <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#como-funciona"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-amber-200/90 bg-emerald-950/70 border border-emerald-700/50 hover:bg-emerald-900/60 hover:text-white transition-all text-base"
            >
              <span>Como Funciona?</span>
            </a>
          </div>
        </div>
      </section>

      {/* Seção Explicativa: Como Funciona */}
      <section id="como-funciona" className="w-full py-16 px-4 bg-emerald-950/40 border-y border-amber-500/15 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              Passo a Passo Simples
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Como Você Pode Participar
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Passo 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-900/30 border border-amber-500/20 relative group hover:border-amber-400/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black text-xl mb-4 shadow-md shadow-amber-950/40">
                1
              </div>
              <h4 className="text-lg font-bold text-amber-300 mb-2">
                Escolha o Departamento
              </h4>
              <p className="text-sm text-emerald-100/80 leading-relaxed">
                Navegue pelas áreas da nossa igreja (Viva Kids, Louvor, Jovens, Mídia, Ação Social) e veja a lista de necessidades preparadas pelos líderes.
              </p>
            </div>

            {/* Passo 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-900/30 border border-amber-500/20 relative group hover:border-amber-400/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-black text-xl mb-4 shadow-md shadow-red-950/60">
                2
              </div>
              <h4 className="text-lg font-bold text-amber-300 mb-2">
                Escolha o Presente
              </h4>
              <p className="text-sm text-emerald-100/80 leading-relaxed">
                Clique no presente desejado para ver detalhes, foto e valor estimado com o link de compra (Mercado Livre ou Shopee).
              </p>
            </div>

            {/* Passo 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-900/30 border border-amber-500/20 relative group hover:border-amber-400/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white font-black text-xl mb-4 shadow-md shadow-emerald-950/60">
                3
              </div>
              <h4 className="text-lg font-bold text-amber-300 mb-2">
                Confirme e Entregue
              </h4>
              <p className="text-sm text-emerald-100/80 leading-relaxed">
                Informe seu nome e WhatsApp. O item é reservado para você comprar e entregar na igreja no culto de Natal!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Departamentos com Listas */}
      <section className="w-full py-16 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
              Ministérios Participantes
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Departamentos com Lista de Presentes
            </h3>
          </div>
          <Link
            href="/departamentos"
            className="flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <span>Ver todos os presentes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {departmentsWithAvailableGifts.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-3xl bg-emerald-950/60 border border-amber-500/30">
            <Gift className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h4 className="text-xl font-bold text-white mb-2">Todos os presentes foram reservados!</h4>
            <p className="text-emerald-100/80 text-sm max-w-md mx-auto">
              Glória a Deus! No momento todos os departamentos já tiveram seus presentes apadrinhados por nossos irmãos.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {departmentsWithAvailableGifts.map((dept) => (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-emerald-950/60 border border-amber-500/20 hover:border-amber-400/60 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-red-950/30 flex flex-col"
              >
                {/* Imagem de Capa do Departamento */}
                <div className="h-44 w-full relative overflow-hidden bg-emerald-900">
                  <img
                    src={dept.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'}
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
                  
                  {/* Badge com quantidade de presentes disponíveis */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-red-800/90 text-amber-200 text-xs font-bold backdrop-blur-md border border-amber-400/40 shadow-md">
                      {dept.totalAvailableUnits} {dept.totalAvailableUnits === 1 ? 'disponível' : 'disponíveis'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h4 className="text-xl font-bold text-white drop-shadow">
                      {dept.name}
                    </h4>
                  </div>
                </div>

                {/* Descrição e Botão */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-emerald-200/80 mb-4 line-clamp-2">
                    {dept.description || 'Lista de necessidades do ministério.'}
                  </p>
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-300 group-hover:text-amber-200 pt-2 border-t border-emerald-900/60">
                    <span>Ver {dept.availableGiftsCount} {dept.availableGiftsCount === 1 ? 'item' : 'itens'} deste ministério</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Versículo / Mensagem Inspiradora */}
      <section className="w-full py-16 px-4 bg-gradient-to-r from-red-950/60 via-emerald-950/80 to-red-950/60 border-t border-amber-500/20 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center mx-auto mb-4 text-amber-300">
            <Heart className="w-6 h-6 fill-amber-300/30" />
          </div>
          <blockquote className="text-lg sm:text-xl md:text-2xl font-serif italic text-amber-100/90 leading-relaxed mb-4">
            &ldquo;Porque Deus tanto amou o mundo que deu o seu Filho Unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna.&rdquo;
          </blockquote>
          <p className="text-sm text-amber-300 font-semibold tracking-wider uppercase">
            João 3:16
          </p>
        </div>
      </section>
    </div>
  )
}
