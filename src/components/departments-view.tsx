'use client'

import React, { useState } from 'react'
import { 
  Gift, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  User, 
  Heart, 
  ArrowLeft,
  X,
  AlertCircle
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { formatCurrency, formatPhone } from '@/lib/utils'

export interface Department {
  id: string
  name: string
  slug: string
  description?: string | null
  imageUrl?: string | null
  icon?: string | null
}

export interface GiftItem {
  id: string
  departmentId: string
  title: string
  description?: string | null
  price?: number | null
  imageUrl?: string | null
  externalUrl?: string | null
  status: 'AVAILABLE' | 'RESERVED'
}

interface Props {
  initialDepartments: Department[]
  initialGifts: GiftItem[]
  defaultDeptSlug?: string
}

export function DepartmentsView({
  initialDepartments,
  initialGifts,
  defaultDeptSlug,
}: Props) {
  // Filtro de departamento selecionado (null = todos)
  const [selectedDeptSlug, setSelectedDeptSlug] = useState<string | null>(
    defaultDeptSlug || null
  )

  // Lista local de presentes para atualização instantânea pós-reserva
  const [gifts, setGifts] = useState<GiftItem[]>(initialGifts)

  // Modal de Detalhes
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null)

  // Estado do formulário de reserva
  const [isReserving, setIsReserving] = useState(false)
  const [donorName, setDonorName] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [reserveSuccess, setReserveSuccess] = useState(false)

  // Encontra o departamento ativo
  const activeDepartment = initialDepartments.find(
    (d) => d.slug === selectedDeptSlug
  )

  // Filtra presentes disponíveis pelo departamento selecionado
  const filteredGifts = gifts.filter((gift) => {
    if (gift.status !== 'AVAILABLE') return false
    if (!activeDepartment) return true
    return gift.departmentId === activeDepartment.id
  })

  // Dispara confetes festivos de Natal
  const triggerChristmasConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#b91c1c', '#f59e0b', '#15803d', '#ffffff'],
    })
  }

  // Abre modal para ver detalhes
  const handleOpenGiftDetails = (gift: GiftItem) => {
    setSelectedGift(gift)
    setIsReserving(false)
    setReserveSuccess(false)
    setErrorMessage('')
    setDonorName('')
    setDonorPhone('')
  }

  // Fecha modal
  const handleCloseModal = () => {
    setSelectedGift(null)
    setIsReserving(false)
    setReserveSuccess(false)
    setErrorMessage('')
  }

  // Trata envio do micro-formulário
  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedGift) return

    if (!donorName.trim()) {
      setErrorMessage('Por favor, informe o seu nome completo.')
      return
    }

    const cleanPhone = donorPhone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setErrorMessage('Por favor, informe seu telefone com DDD (ex: 11 98888-7777).')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/gifts/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          giftId: selectedGift.id,
          donorName: donorName.trim(),
          donorPhone: donorPhone.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.error || 'Não foi possível reservar o presente.')
        setIsSubmitting(false)
        return
      }

      // Sucesso na reserva: remove imediatamente da lista disponível
      setGifts((prev) => prev.filter((g) => g.id !== selectedGift.id))
      setReserveSuccess(true)
      setIsReserving(false)
      triggerChristmasConfetti()
    } catch (err) {
      console.error(err)
      setErrorMessage('Ocorreu um erro de conexão. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-10">
      {/* Cabeçalho da Página */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Escolha um Departamento & Presenteie</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Lista de Presentes de Natal
        </h1>
        <p className="text-sm sm:text-base text-emerald-100/80">
          Selecione um ministério abaixo para visualizar os presentes cadastrados. 
          Ao assumir um presente, ele sairá da lista para que outro membro não compre o mesmo item!
        </p>
      </div>

      {/* Carrossel / Grid de Departamentos */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
            Departamentos com Listas
          </h2>
          {selectedDeptSlug && (
            <button
              onClick={() => setSelectedDeptSlug(null)}
              className="text-xs text-amber-300 hover:underline flex items-center gap-1 font-medium"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Ver todos os ministérios</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {/* Botão Ver Todos */}
          <button
            onClick={() => setSelectedDeptSlug(null)}
            className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all ${
              selectedDeptSlug === null
                ? 'bg-gradient-to-b from-red-700 to-red-900 border-amber-400 text-white shadow-md shadow-red-950/80 scale-[1.02]'
                : 'bg-emerald-950/50 border-emerald-800/60 text-emerald-100/80 hover:bg-emerald-900/40 hover:text-white'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300 mb-2">
              <Gift className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold leading-tight">Todos os Ministérios</span>
          </button>

          {/* Cards dos Departamentos */}
          {initialDepartments.map((dept) => {
            const isSelected = selectedDeptSlug === dept.slug
            const deptGiftsCount = gifts.filter(
              (g) => g.departmentId === dept.id && g.status === 'AVAILABLE'
            ).length

            return (
              <button
                key={dept.id}
                onClick={() => setSelectedDeptSlug(dept.slug)}
                className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-gradient-to-b from-red-700 to-red-900 border-amber-400 text-white shadow-md shadow-red-950/80 scale-[1.02]'
                    : 'bg-emerald-950/50 border-emerald-800/60 text-emerald-100/80 hover:bg-emerald-900/40 hover:text-white'
                }`}
              >
                {/* Miniatura ou avatar */}
                <div className="w-10 h-10 rounded-full overflow-hidden mb-2 border border-amber-500/30 flex-shrink-0 bg-emerald-900">
                  <img
                    src={dept.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=200&q=80'}
                    alt={dept.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-bold leading-tight line-clamp-2">
                  {dept.name}
                </span>
                <span className="text-[10px] text-amber-300/80 mt-1 font-medium">
                  {deptGiftsCount} {deptGiftsCount === 1 ? 'presente' : 'presentes'}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Descrição do departamento selecionado (quando ativo) */}
      {activeDepartment && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/40 via-emerald-950/60 to-red-950/40 border border-amber-500/30 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-14 h-14 rounded-xl overflow-hidden border border-amber-400/40 flex-shrink-0">
            <img
              src={activeDepartment.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80'}
              alt={activeDepartment.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-amber-300">
              {activeDepartment.name}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              {activeDepartment.description}
            </p>
          </div>
        </div>
      )}

      {/* Grade de Presentes Disponíveis */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>Presentes Disponíveis</span>
            <span className="text-sm font-normal text-amber-300/80">
              ({filteredGifts.length} {filteredGifts.length === 1 ? 'item' : 'itens'})
            </span>
          </h2>
        </div>

        {filteredGifts.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-emerald-900/60 flex items-center justify-center text-amber-400 mb-3">
              <Gift className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              Todos os presentes desta lista já foram abençoados!
            </h3>
            <p className="text-sm text-emerald-200/70 max-w-md mb-4">
              Glória a Deus! A congregação já assumiu todos os itens deste departamento.
              Dê uma olhada nos outros ministérios para participar!
            </p>
            {selectedDeptSlug && (
              <button
                onClick={() => setSelectedDeptSlug(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors"
              >
                Ver todos os departamentos
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGifts.map((gift) => {
              const dept = initialDepartments.find((d) => d.id === gift.departmentId)

              return (
                <div
                  key={gift.id}
                  className="rounded-2xl bg-emerald-950/60 border border-amber-500/20 overflow-hidden flex flex-col hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-950/30 group"
                >
                  {/* Foto do Presente */}
                  <div className="relative h-48 w-full bg-emerald-900/40 overflow-hidden">
                    <img
                      src={
                        gift.imageUrl ||
                        'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80'
                      }
                      alt={gift.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-80" />
                    
                    {/* Tag de Departamento */}
                    {dept && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-950/85 text-amber-300 border border-amber-400/30 backdrop-blur-sm">
                        {dept.name}
                      </span>
                    )}

                    {/* Preço Estimado */}
                    {gift.price && (
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-red-900/90 text-white border border-amber-400/40 text-sm font-bold shadow-md">
                        {formatCurrency(gift.price)}
                      </div>
                    )}
                  </div>

                  {/* Informações */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-base text-white line-clamp-2 mb-2 group-hover:text-amber-300 transition-colors">
                        {gift.title}
                      </h3>
                      <p className="text-xs text-emerald-100/70 line-clamp-2">
                        {gift.description || 'Presente especial para abençoar nosso ministério neste Natal.'}
                      </p>
                    </div>

                    <button
                      onClick={() => handleOpenGiftDetails(gift)}
                      className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-950/40 flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      <Gift className="w-4 h-4 text-slate-950" />
                      <span>Ver Detalhes & Presentear</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* MODAL DE DETALHES & MICRO-FORMULÁRIO DE DOAÇÃO */}
      {selectedGift && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-emerald-950 to-[#041a10] border border-amber-400/40 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão Fechar */}
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Cabeçalho Visual */}
            <div className="relative h-44 w-full bg-emerald-900/60 overflow-hidden flex-shrink-0">
              <img
                src={
                  selectedGift.imageUrl ||
                  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80'
                }
                alt={selectedGift.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
              {selectedGift.price && (
                <div className="absolute bottom-3 right-4 px-3 py-1.5 rounded-lg bg-red-800/90 text-amber-200 border border-amber-400/40 text-base font-extrabold shadow-lg">
                  {formatCurrency(selectedGift.price)}
                </div>
              )}
            </div>

            {/* Corpo do Modal */}
            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
              {/* Título e Descrição */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {initialDepartments.find((d) => d.id === selectedGift.departmentId)?.name}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 leading-snug">
                  {selectedGift.title}
                </h3>
              </div>

              {selectedGift.description && (
                <p className="text-sm text-emerald-100/80 leading-relaxed bg-emerald-900/30 p-3 rounded-xl border border-emerald-800/40">
                  {selectedGift.description}
                </p>
              )}

              {/* Link do Produto (Mercado Livre / Shopee) */}
              {selectedGift.externalUrl && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-400/20 text-xs">
                  <span className="text-amber-200 font-medium">
                    Link de referência do produto:
                  </span>
                  <a
                    href={selectedGift.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold underline"
                  >
                    <span>Abrir na Loja</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* FEEDBACK DE SUCESSO */}
              {reserveSuccess ? (
                <div className="py-6 px-4 text-center rounded-2xl bg-gradient-to-b from-red-900/50 to-emerald-900/50 border border-amber-400/50 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 mb-3 shadow-lg">
                    <Heart className="w-8 h-8 fill-slate-950" />
                  </div>
                  <h4 className="text-lg font-bold text-amber-300 mb-1">
                    Que bênção! Presente Confirmado!
                  </h4>
                  <p className="text-sm text-emerald-100/90 max-w-sm mb-4 leading-relaxed">
                    Muito obrigado por seu carinho, <strong>{donorName}</strong>! 
                    Esse presente já foi reservado e removido da lista pública.
                  </p>
                  <p className="text-xs text-amber-200/80 bg-emerald-950/60 p-3 rounded-lg border border-amber-400/20 mb-4">
                    🎁 <strong>Como entregar:</strong> Você pode comprar pelo link indicado ou em outra loja de sua preferência e entregar no culto especial de Natal da igreja!
                  </p>
                  <button
                    onClick={handleCloseModal}
                    className="w-full py-2.5 rounded-xl font-bold text-sm bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
                  >
                    Concluir
                  </button>
                </div>
              ) : isReserving ? (
                /* MICRO-FORMULÁRIO DE DOAÇÃO */
                <form onSubmit={handleConfirmReservation} className="flex flex-col gap-3 pt-2">
                  <div className="bg-red-950/40 border border-red-800/50 rounded-xl p-3 text-xs text-red-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Ao confirmar, o presente será retirado da lista pública para ninguém mais escolher.</span>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-red-900/80 border border-red-500 text-red-100 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Campo Nome */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>Seu Nome Completo:</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Maria da Silva"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Campo Telefone */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      <span>Seu Telefone / WhatsApp:</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 98888-7777"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(formatPhone(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Botões do Formulário */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsReserving(false)}
                      disabled={isSubmitting}
                      className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950 border border-emerald-800/80 hover:bg-emerald-900/50"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 border border-amber-400/50 shadow-md shadow-red-950/60 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Confirmando...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-amber-300" />
                          <span>Confirmar Presente</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* BOTÃO PRINCIPAL DE QUERO PRESENTEAR */
                <div className="pt-2">
                  <button
                    onClick={() => setIsReserving(true)}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-base text-white bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 border border-amber-400/50 shadow-lg shadow-red-950/80 flex items-center justify-center gap-2 group transition-all hover:scale-[1.02] active:scale-95 gold-glow"
                  >
                    <Gift className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
                    <span>Quero Dar Esse Presente!</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
