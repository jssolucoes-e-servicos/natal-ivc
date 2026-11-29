'use client'

import React, { useState } from 'react'
import Link from 'next/link'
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
  AlertCircle,
  MapPin,
  FileText,
  Copy,
  Check,
  Layers
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { formatCurrency, formatPhone } from '@/lib/utils'
import { DepartmentItem, GiftItem } from '@/lib/gifts-service'

interface Props {
  department: DepartmentItem
  initialGifts: GiftItem[]
}

export function DepartmentGiftsView({ department, initialGifts }: Props) {
  const [gifts, setGifts] = useState<GiftItem[]>(initialGifts)
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null)

  // Estados do formulário de reserva
  const [isReserving, setIsReserving] = useState(false)
  const [donorName, setDonorName] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [reserveQuantity, setReserveQuantity] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [reserveSuccess, setReserveSuccess] = useState(false)
  const [reservedCountInfo, setReservedCountInfo] = useState(1)

  // Estado para copiar dados
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const churchName = process.env.NEXT_PUBLIC_CHURCH_NAME || 'Igreja Viva em Células'
  const churchCnpj = process.env.NEXT_PUBLIC_CHURCH_CNPJ || '00.000.000/0001-00'
  const churchRazao = process.env.NEXT_PUBLIC_CHURCH_RAZAO || 'Igreja Viva em Células'
  const churchAddress = process.env.NEXT_PUBLIC_CHURCH_ADDRESS || 'Avenida Dr. João Dentice, 241'
  const churchCity = process.env.NEXT_PUBLIC_CHURCH_CITY || 'Porto Alegre - RS'
  const churchCep = process.env.NEXT_PUBLIC_CHURCH_CEP || '91790-050'
  const churchPhone = process.env.NEXT_PUBLIC_CHURCH_PHONE || '(51) 93618-3218'

  const deliveryAddress = process.env.NEXT_PUBLIC_DELIVERY_ADDRESS || 'Rua Tobago, 710'
  const deliveryRef = process.env.NEXT_PUBLIC_DELIVERY_REFERENCE || 'SILK PRINT GRÁFICA  - A/C Jackson'
  const deliveryCity = process.env.NEXT_PUBLIC_DELIVERY_CITY || 'Porto Alegre - RS'
  const deliveryCep = process.env.NEXT_PUBLIC_DELIVERY_CEP || '91790-530'
  const deliveryPhone = process.env.NEXT_PUBLIC_DELIVERY_PHONE || '(51) 98248-8374'

  const availableGifts = gifts.filter((g) => g.availableQuantity > 0)

  const triggerConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#b91c1c', '#f59e0b', '#15803d', '#ffffff'],
    })
  }

  const handleOpenModal = (gift: GiftItem) => {
    setSelectedGift(gift)
    setIsReserving(false)
    setReserveSuccess(false)
    setErrorMessage('')
    setDonorName('')
    setDonorPhone('')
    setReserveQuantity(1)
  }

  const handleCloseModal = () => {
    setSelectedGift(null)
    setIsReserving(false)
    setReserveSuccess(false)
    setErrorMessage('')
  }

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedGift) return

    if (!donorName.trim()) {
      setErrorMessage('Por favor, digite seu nome completo.')
      return
    }

    const cleanPhone = donorPhone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setErrorMessage('Por favor, informe seu telefone com DDD (ex: 51 98888-7777).')
      return
    }

    if (reserveQuantity < 1 || reserveQuantity > selectedGift.availableQuantity) {
      setErrorMessage(`Escolha uma quantidade entre 1 e ${selectedGift.availableQuantity}.`)
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch('/api/gifts/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          giftId: selectedGift.id,
          donorName: donorName.trim(),
          donorPhone: donorPhone.trim(),
          quantity: reserveQuantity,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorMessage(data.error || 'Não foi possível reservar o presente.')
        setIsSubmitting(false)
        return
      }

      // Salva no localStorage para acesso facilitado a "Meus Presentes"
      try {
        localStorage.setItem('igreja_natal_user_phone', donorPhone.trim())
        localStorage.setItem('igreja_natal_user_name', donorName.trim())
      } catch {
        // Ignora caso storage não esteja disponível
      }

      // Atualiza o estado dos presentes localmente
      setGifts((prev) =>
        prev
          .map((g) => {
            if (g.id === selectedGift.id) {
              const newAvail = g.availableQuantity - reserveQuantity
              const newReserved = g.reservedQuantity + reserveQuantity
              return {
                ...g,
                availableQuantity: newAvail,
                reservedQuantity: newReserved,
                isFullyReserved: newAvail === 0,
              }
            }
            return g
          })
          .filter((g) => g.availableQuantity > 0)
      )

      setReservedCountInfo(reserveQuantity)
      setReserveSuccess(true)
      setIsReserving(false)
      triggerConfetti()
    } catch (err) {
      console.error(err)
      setErrorMessage('Erro de conexão ao realizar reserva. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-8">
      {/* Botão de Voltar */}
      <div>
        <Link
          href="/departamentos"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-300 bg-emerald-950/80 border border-amber-500/30 hover:bg-emerald-900/60 hover:text-white transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ver todos os Departamentos</span>
        </Link>
      </div>

      {/* Banner do Departamento */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-emerald-950 shadow-2xl">
        <div className="h-56 sm:h-72 w-full relative">
          <img
            src={department.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80'}
            alt={department.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041a10] via-[#041a10]/70 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-800/90 text-amber-200 text-xs font-bold border border-amber-400/30 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Lista Oficial de Natal</span>
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white drop-shadow-md">
                {department.name}
              </h1>
              {department.description && (
                <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl mt-2 leading-relaxed">
                  {department.description}
                </p>
              )}
            </div>

            <div className="flex-shrink-0 px-4 py-2 rounded-2xl bg-emerald-900/80 border border-amber-400/30 text-center">
              <span className="block text-2xl font-black text-amber-300">
                {availableGifts.length}
              </span>
              <span className="text-[11px] font-semibold text-emerald-200 uppercase tracking-wider">
                {availableGifts.length === 1 ? 'Item com Unidades Disponíveis' : 'Itens com Unidades Disponíveis'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grade de Presentes do Departamento */}
      <div>
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-emerald-800/60">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>Presentes Cadastrados deste Departamento</span>
          </h2>
        </div>

        {availableGifts.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-900/60 flex items-center justify-center text-amber-400 mb-3">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Que bênção! Todos os presentes deste ministério já foram abençoados!
            </h3>
            <p className="text-sm text-emerald-200/80 max-w-md mb-6 leading-relaxed">
              Nossa congregação já assumiu todos os itens do {department.name}. 
              Visite outros departamentos para participar da nossa Árvore de Gratidão!
            </p>
            <Link
              href="/departamentos"
              className="px-6 py-3 rounded-xl font-bold text-sm bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors shadow-md"
            >
              Conhecer Outros Departamentos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableGifts.map((gift) => (
              <div
                key={gift.id}
                className="rounded-2xl bg-emerald-950/70 border border-amber-500/20 overflow-hidden flex flex-col hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-950/30 group"
              >
                {/* Foto do Produto */}
                <div className="relative h-52 w-full bg-emerald-900/40 overflow-hidden">
                  <img
                    src={
                      gift.imageUrl ||
                      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80'
                    }
                    alt={gift.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-80" />

                  {/* Badge de Unidades Disponíveis */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/90 text-amber-300 border border-amber-400/30 backdrop-blur-md flex items-center gap-1">
                    <Layers className="w-3 h-3 text-amber-400" />
                    <span>
                      {gift.availableQuantity} de {gift.quantity} {gift.quantity === 1 ? 'unidade' : 'unidades'}
                    </span>
                  </div>

                  {/* Preço do Produto */}
                  {gift.price && (
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-red-800/95 text-amber-200 border border-amber-400/40 text-sm font-extrabold shadow-lg">
                      {formatCurrency(gift.price)}
                    </div>
                  )}
                </div>

                {/* Dados do Presente */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-base text-white line-clamp-2 mb-2 group-hover:text-amber-300 transition-colors">
                      {gift.title}
                    </h3>
                    <p className="text-xs text-emerald-100/70 line-clamp-2 leading-relaxed">
                      {gift.description || 'Presente especial para equipar nosso departamento neste Natal.'}
                    </p>
                  </div>

                  <button
                    onClick={() => handleOpenModal(gift)}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-950/40 flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Gift className="w-4 h-4 text-slate-950" />
                    <span>Ver Detalhes & Presentear</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL DE DETALHES, INSTRUÇÕES E RESERVA */}
      {selectedGift && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-xl rounded-2xl bg-gradient-to-b from-emerald-950 to-[#041a10] border border-amber-400/40 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão Fechar */}
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Foto do Produto Ampliada */}
            <div className="relative h-48 w-full bg-emerald-900/60 overflow-hidden flex-shrink-0">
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
                <div className="absolute bottom-3 right-4 px-3.5 py-1.5 rounded-xl bg-red-800/95 text-amber-200 border border-amber-400/40 text-base font-black shadow-lg">
                  {formatCurrency(selectedGift.price)}
                </div>
              )}
            </div>

            {/* Conteúdo com Scroll */}
            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {department.name}
                  </span>
                  <span className="text-xs font-bold text-emerald-300 bg-emerald-900/70 px-2.5 py-0.5 rounded-full border border-emerald-600/40">
                    {selectedGift.availableQuantity} {selectedGift.availableQuantity === 1 ? 'unidade restante' : 'unidades restantes'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1 leading-snug">
                  {selectedGift.title}
                </h3>
              </div>

              {selectedGift.description && (
                <p className="text-sm text-emerald-100/80 leading-relaxed bg-emerald-900/30 p-3.5 rounded-xl border border-emerald-800/40">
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
                    <span>Ver na Loja (ML/Shopee)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* CARD DE INSTRUÇÕES DE COMPRA & DADOS FISCAIS */}
              <div className="rounded-xl bg-emerald-900/40 border border-amber-400/30 p-4 text-xs flex flex-col gap-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Instruções de Compra & Entrega dos Itens</span>
                </div>

                <div className="flex flex-col gap-1 text-emerald-100/90 leading-relaxed">
                  <p>
                    <strong>1. Onde entregar pessoalmente:</strong> No endereço da igreja nos cultos ou durante a semana.
                  </p>
                  <p>
                    <strong>2. Entrega da compra online (Mercado Livre / Shopee):</strong> Utilize o endereço de recebimento dos itens da campanha:
                  </p>
                  <div className="p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-700/60 font-mono text-[11px] text-amber-200 flex items-center justify-between gap-2 mt-1">
                    <div>
                      <span><strong>Endereço:</strong> {deliveryAddress}</span> <br />
                      <span><strong>Referência:</strong> {deliveryRef}</span> <br />
                      <span>{deliveryCity} • CEP {deliveryCep} • Tel: {deliveryPhone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${deliveryAddress}, ${deliveryRef}, ${deliveryCity}, CEP ${deliveryCep}`,
                          'addr'
                        )
                      }
                      className="p-1.5 rounded text-amber-300 hover:bg-emerald-800 flex-shrink-0"
                      title="Copiar endereço de entrega"
                    >
                      {copiedField === 'addr' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Dados da Igreja para Nota Fiscal */}
                <div className="pt-2 border-t border-emerald-800/60 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Dados da Igreja para Nota Fiscal:</span>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-950/70 text-[11px] text-emerald-200/90 flex items-center justify-between">
                    <div>
                      <span><strong>Razão Social:</strong> {churchRazao}</span> <br />
                      <span><strong>CNPJ:</strong> {churchCnpj}</span> <br />
                      <span><strong>Endereço:</strong> {churchAddress}, {churchCity}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(churchCnpj, 'cnpj')}
                      className="p-1.5 rounded text-amber-300 hover:bg-emerald-800 flex-shrink-0"
                      title="Copiar CNPJ"
                    >
                      {copiedField === 'cnpj' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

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
                    Você assumiu <strong>{reservedCountInfo} {reservedCountInfo === 1 ? 'unidade' : 'unidades'}</strong> deste presente.
                  </p>
                  <p className="text-xs text-amber-200/90 bg-emerald-950/60 p-3 rounded-lg border border-amber-400/20 mb-4">
                    Enviamos os detalhes para o seu WhatsApp! Você também pode acompanhar e confirmar a compra a qualquer momento no menu <strong>Meus Presentes</strong>.
                  </p>
                  <button
                    onClick={handleCloseModal}
                    className="w-full py-2.5 rounded-xl font-bold text-sm bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
                  >
                    Concluir
                  </button>
                </div>
              ) : isReserving ? (
                /* MICRO-FORMULÁRIO DE DOAÇÃO COM SELETOR DE QUANTIDADE */
                <form onSubmit={handleConfirmReservation} className="flex flex-col gap-3 pt-2">
                  <div className="bg-red-950/40 border border-red-800/50 rounded-xl p-3 text-xs text-red-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>Escolha a quantidade que deseja doar e informe seus dados.</span>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-red-900/80 border border-red-500 text-red-100 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Quantidade a doar */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-amber-300 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Quantas unidades você vai presentear?</span>
                      </span>
                      <span className="text-emerald-300 font-normal">
                        (Máximo: {selectedGift.availableQuantity})
                      </span>
                    </label>
                    <div className="flex items-center gap-3">
                      <select
                        value={reserveQuantity}
                        onChange={(e) => setReserveQuantity(parseInt(e.target.value, 10))}
                        className="px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white font-bold text-sm focus:outline-none focus:border-amber-400 w-32"
                      >
                        {Array.from({ length: selectedGift.availableQuantity }).map((_, i) => (
                          <option key={i + 1} value={i + 1} className="bg-emerald-950 text-white">
                            {i + 1} {i + 1 === 1 ? 'unidade' : 'unidades'}
                          </option>
                        ))}
                      </select>

                      {selectedGift.price && (
                        <span className="text-xs text-amber-200 font-semibold">
                          Total: {formatCurrency(selectedGift.price * reserveQuantity)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Nome Completo */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>Seu Nome Completo:</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Carlos Eduardo"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Telefone / WhatsApp */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      <span>Seu Celular / WhatsApp:</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(51) 98888-7777"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(formatPhone(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Botões */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsReserving(false)}
                      disabled={isSubmitting}
                      className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950 border border-emerald-800 hover:bg-emerald-900/50"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 border border-amber-400/50 shadow-md shadow-red-950/60 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Reservando...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-amber-300" />
                          <span>Confirmar {reserveQuantity}x Presente</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* BOTÃO QUERO DAR ESSE PRESENTE */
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
