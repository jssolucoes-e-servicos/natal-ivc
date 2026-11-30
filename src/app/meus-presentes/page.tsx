'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Heart, 
  Phone, 
  Sparkles, 
  Gift, 
  CheckCircle2, 
  ExternalLink, 
  AlertCircle, 
  RefreshCw, 
  LogOut, 
  XCircle, 
  MapPin, 
  FileText, 
  Copy, 
  Check, 
  Key,
  Edit2,
  X,
  ArrowRight,
  Layers
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { formatCurrency, formatPhone } from '@/lib/utils'
import { ReservationItem } from '@/lib/gifts-service'

export default function MeusPresentesPage() {
  // Estado de autenticação do usuário
  const [phone, setPhone] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [userName, setUserName] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Modal / Edição de Minha Conta (Nome do irmão)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [newNameInput, setNewNameInput] = useState('')
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  // Fluxo de envio do OTP
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [isLoadingOtp, setIsLoadingOtp] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [authError, setAuthError] = useState('')
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null)

  // Lista de reservas do usuário
  const [myReservations, setMyReservations] = useState<ReservationItem[]>([])
  const [isLoadingReservations, setIsLoadingReservations] = useState(false)
  const [actionMessage, setActionMessage] = useState('')

  // Modal para confirmar compra com palavra-chave de entrega
  const [confirmModalRes, setConfirmModalRes] = useState<ReservationItem | null>(null)
  const [inputDeliveryKeyword, setInputDeliveryKeyword] = useState('')
  const [isSubmittingPurchase, setIsSubmittingPurchase] = useState(false)

  // Modal para editar apenas a palavra-chave de entrega
  const [editKeywordRes, setEditKeywordRes] = useState<ReservationItem | null>(null)
  const [editKeywordValue, setEditKeywordValue] = useState('')
  const [isSavingKeyword, setIsSavingKeyword] = useState(false)

  // Cópia de dados da igreja
  const [copiedField, setCopiedField] = useState<string | null>(null)

  // Envs de Entrega
  const deliveryAddress = process.env.NEXT_PUBLIC_DELIVERY_ADDRESS || 'Rua Tobago, 710'
  const deliveryRef = process.env.NEXT_PUBLIC_DELIVERY_REFERENCE || 'SILK PRINT GRÁFICA  - A/C Jackson'
  const deliveryCity = process.env.NEXT_PUBLIC_DELIVERY_CITY || 'Porto Alegre - RS'
  const deliveryCep = process.env.NEXT_PUBLIC_DELIVERY_CEP || '91790-530'
  const deliveryPhone = process.env.NEXT_PUBLIC_DELIVERY_PHONE || '(51) 98248-8374'

  // Envs da Igreja para Nota Fiscal
  const churchName = process.env.NEXT_PUBLIC_CHURCH_NAME || 'Igreja Viva em Células'
  const churchCnpj = process.env.NEXT_PUBLIC_CHURCH_CNPJ || '00.000.000/0001-00'
  const churchRazao = process.env.NEXT_PUBLIC_CHURCH_RAZAO || 'Igreja Viva em Células'
  const churchAddress = process.env.NEXT_PUBLIC_CHURCH_ADDRESS || 'Avenida Dr. João Dentice, 241'
  const churchCity = process.env.NEXT_PUBLIC_CHURCH_CITY || 'Porto Alegre - RS'
  const churchCep = process.env.NEXT_PUBLIC_CHURCH_CEP || '91790-050'
  const churchPhone = process.env.NEXT_PUBLIC_CHURCH_PHONE || '(51) 93618-3218'

  // Ao montar, verifica se já há telefone salvo na sessão
  useEffect(() => {
    try {
      const savedPhone = localStorage.getItem('igreja_natal_user_phone')
      const savedName = localStorage.getItem('igreja_natal_user_name')
      if (savedPhone) {
        setPhone(savedPhone)
        if (savedName) setUserName(savedName)
        setIsAuthenticated(true)
        loadUserProfile(savedPhone)
        loadMyReservations(savedPhone)
      }
    } catch {
      // Ignora erro de storage
    }
  }, [])

  // Carrega perfil atualizado do doador do servidor
  const loadUserProfile = async (userPhone: string) => {
    try {
      const res = await fetch(`/api/user/profile?phone=${encodeURIComponent(userPhone)}`)
      if (res.ok) {
        const data = await res.json()
        if (data.name && data.name !== 'Irmão(ã) em Cristo' && data.name !== 'Membro da Igreja') {
          setUserName(data.name)
          try {
            localStorage.setItem('igreja_natal_user_name', data.name)
          } catch {}
        }
      }
    } catch (err) {
      console.error('Erro ao sincronizar perfil:', err)
    }
  }

  // Atualizar nome na Minha Conta
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNameInput.trim()) return

    setIsSavingProfile(true)
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          name: newNameInput.trim(),
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setUserName(newNameInput.trim())
        try {
          localStorage.setItem('igreja_natal_user_name', newNameInput.trim())
        } catch {}
        setIsEditingProfile(false)
        setActionMessage('Seu nome foi atualizado com sucesso!')
        setTimeout(() => setActionMessage(''), 4000)
        // Recarrega as reservas para refletir o novo nome
        loadMyReservations(phone)
      } else {
        alert(data.error || 'Erro ao atualizar nome.')
      }
    } catch (err) {
      console.error(err)
      alert('Erro de conexão ao salvar nome.')
    } finally {
      setIsSavingProfile(false)
    }
  }

  // Carrega reservas deste telefone
  const loadMyReservations = async (userPhone: string) => {
    setIsLoadingReservations(true)
    try {
      const res = await fetch(`/api/gifts/my-gifts?phone=${encodeURIComponent(userPhone)}`)
      const data = await res.json()
      if (res.ok) {
        setMyReservations(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoadingReservations(false)
    }
  }

  // 1. Enviar OTP via WhatsApp (Evolution API)
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = phone.replace(/\D/g, '')
    if (clean.length < 10) {
      setAuthError('Por favor, informe seu celular com DDD.')
      return
    }

    setIsLoadingOtp(true)
    setAuthError('')
    setDevOtpHint(null)

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: clean }),
      })

      const data = await res.json()

      if (!res.ok) {
        setAuthError(data.error || 'Erro ao enviar código via WhatsApp.')
        return
      }

      setStep('otp')
      if (data.devCode) {
        setDevOtpHint(data.devCode)
      }
    } catch (err) {
      console.error(err)
      setAuthError('Erro de conexão com o servidor.')
    } finally {
      setIsLoadingOtp(false)
    }
  }

  // 2. Verificar código OTP digitado
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otpCode.trim()) return

    setIsVerifying(true)
    setAuthError('')

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phone.replace(/\D/g, ''),
          code: otpCode.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setAuthError(data.error || 'Código incorreto ou expirado.')
        return
      }

      setIsAuthenticated(true)
      if (data.user?.name) setUserName(data.user.name)

      try {
        localStorage.setItem('igreja_natal_user_phone', phone)
        if (data.user?.name) localStorage.setItem('igreja_natal_user_name', data.user.name)
      } catch {
        // Ignora
      }

      loadMyReservations(phone)
    } catch (err) {
      console.error(err)
      setAuthError('Erro ao validar o código.')
    } finally {
      setIsVerifying(false)
    }
  }

  // 3. Confirmar Compra
  const openConfirmModal = (resItem: ReservationItem) => {
    setConfirmModalRes(resItem)
    setInputDeliveryKeyword(resItem.deliveryKeyword || '')
  }

  const handleConfirmPurchase = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!confirmModalRes) return

    setIsSubmittingPurchase(true)
    try {
      const res = await fetch('/api/gifts/confirm-purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reservationId: confirmModalRes.id,
          phone,
          deliveryKeyword: inputDeliveryKeyword.trim() || undefined,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#fbbf24', '#ffffff'],
        })
        setActionMessage('Compra confirmada com sucesso! Que Deus recompense grandemente sua generosidade!')
        setTimeout(() => setActionMessage(''), 5000)
        setConfirmModalRes(null)
        loadMyReservations(phone)
      } else {
        alert(data.error || 'Não foi possível confirmar a compra.')
      }
    } catch (err) {
      console.error(err)
      alert('Erro de conexão ao confirmar compra.')
    } finally {
      setIsSubmittingPurchase(false)
    }
  }

  // 4. Salvar palavra-chave de entrega
  const openEditKeywordModal = (resItem: ReservationItem) => {
    setEditKeywordRes(resItem)
    setEditKeywordValue(resItem.deliveryKeyword || '')
  }

  const handleSaveKeyword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editKeywordRes) return

    setIsSavingKeyword(true)
    try {
      const res = await fetch('/api/gifts/update-keyword', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reservationId: editKeywordRes.id,
          phone,
          deliveryKeyword: editKeywordValue.trim(),
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setActionMessage('Palavra-chave de entrega atualizada com sucesso!')
        setTimeout(() => setActionMessage(''), 4000)
        setEditKeywordRes(null)
        loadMyReservations(phone)
      } else {
        alert(data.error || 'Não foi possível atualizar a palavra-chave.')
      }
    } catch (err) {
      console.error(err)
      alert('Erro de conexão ao salvar palavra-chave.')
    } finally {
      setIsSavingKeyword(false)
    }
  }

  // 5. Cancelar Reserva
  const handleCancelReservation = async (reservationId: string) => {
    if (
      !confirm(
        'Deseja realmente cancelar esta reserva? As unidades voltarão para a lista pública do departamento para que outro irmão possa abençoar.'
      )
    ) {
      return
    }

    try {
      const res = await fetch('/api/gifts/cancel-reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reservationId, phone }),
      })

      const data = await res.json()

      if (res.ok) {
        setActionMessage('Reserva cancelada. As unidades voltaram para a lista pública do departamento.')
        setTimeout(() => setActionMessage(''), 4000)
        loadMyReservations(phone)
      } else {
        alert(data.error || 'Não foi possível cancelar a reserva.')
      }
    } catch (err) {
      console.error(err)
      alert('Erro de conexão ao cancelar reserva.')
    }
  }

  // Logout
  const handleLogout = () => {
    try {
      localStorage.removeItem('igreja_natal_user_phone')
      localStorage.removeItem('igreja_natal_user_name')
    } catch {
      // Ignora
    }
    setIsAuthenticated(false)
    setPhone('')
    setOtpCode('')
    setStep('phone')
    setMyReservations([])
  }

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  // SE NÃO ESTÁ AUTENTICADO: FORMULÁRIO DE LOGIN COM OTP WHATSAPP
  if (!isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-3xl bg-emerald-950/80 border border-amber-500/30 backdrop-blur-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-red-950/80">
              <Heart className="w-7 h-7 fill-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Meus Presentes</h1>
            <p className="text-xs text-emerald-200/80 mt-1">
              Acesse com seu WhatsApp para acompanhar os itens que você assumiu, confirmar compras ou cadastrar palavras-chave de entrega.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-900/70 border border-red-500/50 text-red-100 text-xs mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {devOtpHint && (
            <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs mb-4">
              💡 <strong>Código gerado:</strong> {devOtpHint} (digite abaixo)
            </div>
          )}

          {step === 'phone' ? (
            /* Passo 1: Informar Celular */
            <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Seu Celular / WhatsApp:
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="(51) 98888-7777"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
                <span className="text-[11px] text-emerald-300/60 mt-1 block">
                  Enviaremos um código rápido de 6 dígitos via WhatsApp.
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoadingOtp}
                className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-md mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoadingOtp ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Enviando WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <span>Receber Código no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Passo 2: Digitar Código OTP */
            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-amber-300">
                    Código de 6 dígitos:
                  </label>
                  <button
                    type="button"
                    onClick={() => setStep('phone')}
                    className="text-[11px] text-emerald-300 hover:underline"
                  >
                    Alterar número
                  </button>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  required
                  placeholder="000000"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center tracking-widest text-2xl font-black py-3 rounded-xl bg-emerald-900/50 border border-emerald-700/60 text-white focus:outline-none focus:border-amber-400 font-mono"
                />
                <span className="text-[11px] text-emerald-300/70 mt-1.5 block text-center">
                  Enviado para {phone} via WhatsApp
                </span>
              </div>

              <button
                type="submit"
                disabled={isVerifying || otpCode.length < 6}
                className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Validando...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-slate-950" />
                    <span>Confirmar e Acessar</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    )
  }

  // TELA DE RESERVAS DO USUÁRIO
  const totalValue = myReservations.reduce(
    (acc, curr) => acc + (curr.gift?.price ? curr.gift.price * curr.quantity : 0),
    0
  )

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-8">
      {/* Cabeçalho do Usuário */}
      <div className="p-6 rounded-3xl bg-emerald-950/70 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shadow-lg flex-shrink-0">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                Área do Doador
              </span>
              <button
                onClick={() => {
                  setNewNameInput(userName || '')
                  setIsEditingProfile(true)
                }}
                className="text-xs text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 underline underline-offset-2 ml-1"
                title="Atualizar seu nome"
              >
                <Edit2 className="w-3 h-3" />
                <span>Minha Conta</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">
                {userName || 'Irmão(ã) em Cristo'}
              </h1>
            </div>
            <span className="text-xs text-emerald-300/80 font-mono">
              WhatsApp: {formatPhone(phone)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setNewNameInput(userName || '')
              setIsEditingProfile(true)
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-900/60 border border-emerald-700 text-amber-300 hover:text-white"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Editar Meu Nome</span>
          </button>
          <button
            onClick={() => loadMyReservations(phone)}
            disabled={isLoadingReservations}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-900/60 border border-emerald-700 text-emerald-200 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingReservations ? 'animate-spin' : ''}`} />
            <span>Atualizar</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-red-950/60 border border-red-800 text-red-200 hover:bg-red-900/60"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair</span>
          </button>
        </div>
      </div>

      {actionMessage && (
        <div className="p-4 rounded-xl bg-emerald-900/90 border border-emerald-500 text-emerald-100 text-sm font-semibold flex items-center gap-2 shadow-lg animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-amber-300 flex-shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Lista de Reservas */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>Seus Presentes Assumidos ({myReservations.length})</span>
          </h2>
          {totalValue > 0 && (
            <span className="text-sm font-bold text-amber-300">
              Total: {formatCurrency(totalValue)}
            </span>
          )}
        </div>

        {myReservations.length === 0 ? (
          <div className="py-14 px-4 text-center rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-emerald-900/60 flex items-center justify-center text-amber-400 mb-3">
              <Gift className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              Você ainda não assumiu nenhum presente!
            </h3>
            <p className="text-sm text-emerald-200/70 max-w-md mb-4">
              Nossos ministérios prepararam listas lindas para este Natal.
              Escolha um departamento e faça parte dessa bênção!
            </p>
            <Link
              href="/departamentos"
              className="px-6 py-2.5 rounded-xl font-bold text-sm bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors shadow-md"
            >
              Escolher um Presente
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {myReservations.map((resItem) => {
              const isPurchased = resItem.status === 'PURCHASED'
              const gift = resItem.gift

              return (
                <div
                  key={resItem.id}
                  className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all ${
                    isPurchased
                      ? 'bg-emerald-950/80 border-emerald-500/60 shadow-md'
                      : 'bg-emerald-950/60 border-amber-500/30 shadow-md'
                  }`}
                >
                  {/* Foto e Informações */}
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-emerald-900/50 overflow-hidden flex-shrink-0 border border-amber-400/30">
                      {gift?.imageUrl ? (
                        <img
                          src={gift.imageUrl}
                          alt={gift.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-emerald-400">
                          <Gift className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold text-amber-400 uppercase">
                          {gift?.department?.name || 'Departamento'}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30 flex items-center gap-1">
                          <Layers className="w-3 h-3" />
                          <span>{resItem.quantity} {resItem.quantity === 1 ? 'unidade' : 'unidades'}</span>
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                            isPurchased
                              ? 'bg-emerald-800 text-emerald-100 border border-emerald-500'
                              : 'bg-red-900/80 text-amber-200 border border-amber-400/40'
                          }`}
                        >
                          {isPurchased ? 'COMPRA CONFIRMADA 🎉' : 'RESERVADO POR VOCÊ'}
                        </span>
                      </div>

                      <h3 className="font-bold text-white text-base leading-snug">
                        {gift?.title || 'Presente'}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs">
                        {gift?.price && (
                          <span className="text-emerald-300 font-extrabold text-sm">
                            {formatCurrency(gift.price * resItem.quantity)}
                            {resItem.quantity > 1 && (
                              <span className="text-xs font-normal text-emerald-300/70 ml-1">
                                ({formatCurrency(gift.price)} cada)
                              </span>
                            )}
                          </span>
                        )}
                        {gift?.externalUrl && (
                          <a
                            href={gift.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-amber-300 hover:text-amber-200 underline font-medium"
                          >
                            <span>Link do Produto</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      {/* Exibição da Palavra-chave de entrega cadastrada */}
                      {resItem.deliveryKeyword ? (
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-400/30 text-xs">
                          <Key className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-emerald-200 font-medium">Palavra-chave de Entrega:</span>
                          <span className="font-mono font-bold text-amber-300 uppercase">{resItem.deliveryKeyword}</span>
                          <button
                            onClick={() => openEditKeywordModal(resItem)}
                            className="text-emerald-300 hover:text-white underline text-[11px] ml-1 flex items-center gap-1"
                          >
                            <Edit2 className="w-3 h-3" />
                            <span>Alterar</span>
                          </button>
                        </div>
                      ) : isPurchased ? (
                        <div className="mt-2">
                          <button
                            onClick={() => openEditKeywordModal(resItem)}
                            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 underline"
                          >
                            <Key className="w-3.5 h-3.5" />
                            <span>Adicionar palavra-chave de entrega do ML</span>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Ações: Confirmar Compra ou Cancelar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-shrink-0">
                    {!isPurchased ? (
                      <>
                        <button
                          onClick={() => openConfirmModal(resItem)}
                          className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-950/40 flex items-center justify-center gap-1.5 transition-all"
                        >
                          <CheckCircle2 className="w-4 h-4 text-slate-950" />
                          <span>Já Comprei / Confirmar</span>
                        </button>

                        <button
                          onClick={() => handleCancelReservation(resItem.id)}
                          className="py-2.5 px-3 rounded-xl text-xs font-semibold text-red-300 bg-red-950/40 border border-red-800/60 hover:bg-red-900/40 flex items-center justify-center gap-1 transition-colors"
                          title="Liberar presente para outra pessoa"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Cancelar</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col gap-1.5 items-end">
                        <div className="flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-900/50 py-2 px-3 rounded-xl border border-emerald-600/40">
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Pronto para entrega na igreja!</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* MODAL 1: CONFIRMAR COMPRA COM PALAVRA-CHAVE */}
      {confirmModalRes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-emerald-950 to-[#041a10] border border-amber-400/40 p-6 shadow-2xl flex flex-col gap-4">
            <button
              onClick={() => setConfirmModalRes(null)}
              className="absolute top-4 right-4 text-emerald-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 border border-amber-400/30">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Confirmar Compra</h3>
                <span className="text-xs text-amber-400">{confirmModalRes.gift?.title} ({confirmModalRes.quantity}x)</span>
              </div>
            </div>

            <p className="text-xs text-emerald-200/90 leading-relaxed">
              Que notícia maravilhosa! Ao confirmar, saberemos que este item já está comprado e a caminho da igreja.
            </p>

            {/* Campo Palavra-Chave de Entrega */}
            <form onSubmit={handleConfirmPurchase} className="flex flex-col gap-4 pt-2">
              <div className="p-3.5 rounded-2xl bg-emerald-900/40 border border-amber-500/30 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span>Palavra-chave / Código de Entrega (Opcional):</span>
                </label>
                <input
                  type="text"
                  placeholder="Ex: AZUL, 384, ou palavra do Mercado Livre"
                  value={inputDeliveryKeyword}
                  onChange={(e) => setInputDeliveryKeyword(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950 border border-emerald-700 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
                />
                <span className="text-[11px] text-emerald-300/80 leading-normal">
                  Muitas compras do Mercado Livre exigem que quem recebe informe uma palavra-chave ao entregador. Se a loja já informou, digite acima. (Você também poderá editar mais tarde).
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmModalRes(null)}
                  disabled={isSubmittingPurchase}
                  className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950 border border-emerald-800 hover:bg-emerald-900/50"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingPurchase}
                  className="w-2/3 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {isSubmittingPurchase ? 'Confirmando...' : 'Confirmar Compra'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDITAR PALAVRA-CHAVE DE ENTREGA */}
      {editKeywordRes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-emerald-950 to-[#041a10] border border-amber-400/40 p-6 shadow-2xl flex flex-col gap-4">
            <button
              onClick={() => setEditKeywordRes(null)}
              className="absolute top-4 right-4 text-emerald-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 border border-amber-400/30">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Palavra-chave de Entrega</h3>
                <span className="text-xs text-amber-400">{editKeywordRes.gift?.title}</span>
              </div>
            </div>

            <form onSubmit={handleSaveKeyword} className="flex flex-col gap-4 pt-1">
              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Código ou Palavra do Mercado Livre / Transportadora:
                </label>
                <input
                  type="text"
                  placeholder="Ex: AZUL, 384, etc."
                  value={editKeywordValue}
                  onChange={(e) => setEditKeywordValue(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950 border border-emerald-700 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
                />
                <span className="text-[11px] text-emerald-300/80 mt-1 block">
                  Necessário para a equipe na gráfica liberar o recebimento do pacote junto ao entregador.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEditKeywordRes(null)}
                  disabled={isSavingKeyword}
                  className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950 border border-emerald-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSavingKeyword}
                  className="w-2/3 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md"
                >
                  {isSavingKeyword ? 'Salvando...' : 'Salvar Palavra-chave'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Minha Conta (Atualizar Nome) */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-emerald-950 to-[#041a10] border border-amber-400/40 p-6 shadow-2xl flex flex-col gap-4">
            <button
              onClick={() => setIsEditingProfile(false)}
              className="absolute top-4 right-4 text-emerald-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 border border-amber-400/30">
                <Edit2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Minha Conta</h3>
                <span className="text-xs text-emerald-300">Atualize seu nome de cadastro</span>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4 pt-1">
              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Seu Nome Completo:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: João da Silva"
                  value={newNameInput}
                  onChange={(e) => setNewNameInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
                <span className="text-[11px] text-emerald-300/80 mt-1 block">
                  Telefone cadastrado: <strong>{formatPhone(phone)}</strong>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  disabled={isSavingProfile}
                  className="w-1/3 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950 border border-emerald-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSavingProfile || !newNameInput.trim()}
                  className="w-2/3 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md disabled:opacity-50"
                >
                  {isSavingProfile ? 'Salvando...' : 'Salvar Nome'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CARD DE INSTRUÇÕES DE ENTREGA & DADOS FISCAIS */}
      <div className="rounded-3xl bg-emerald-950/70 border border-amber-400/30 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-amber-300 font-bold text-sm uppercase tracking-wider">
          <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <span>Instruções para Entrega dos Itens</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-emerald-100/90 leading-relaxed">
          {/* Opção 1 */}
          <div className="p-4 rounded-2xl bg-emerald-900/30 border border-emerald-800/50 flex flex-col gap-2">
            <h4 className="font-bold text-amber-300 text-sm">
              Opção 1: Entregar Pessoalmente
            </h4>
            <p>
              Você pode levar o presente embalado diretamente na secretaria da igreja nos cultos de <strong>quarta-feira (19h30)</strong> ou <strong>domingo (10h e 18h)</strong>.
            </p>
            <p className="text-emerald-300/80">
              Endereço da Igreja: {churchAddress}, {churchCity}.
            </p>
          </div>

          {/* Opção 2 */}
          <div className="p-4 rounded-2xl bg-emerald-900/30 border border-emerald-800/50 flex flex-col gap-2">
            <h4 className="font-bold text-amber-300 text-sm">
              Opção 2: Envio Direto da Loja Online
            </h4>
            <p>
              Ao finalizar a compra no Mercado Livre ou Shopee, informe o endereço de recebimento dos itens:
            </p>
            <div className="p-2.5 rounded-xl bg-emerald-950 border border-emerald-700/60 font-mono text-[11px] text-amber-200 flex items-center justify-between">
              <div>
                <span><strong>Endereço:</strong> {deliveryAddress}</span> <br />
                <span><strong>Referência:</strong> {deliveryRef}</span> <br />
                <span>{deliveryCity} • CEP {deliveryCep} • Tel: {deliveryPhone}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(`${deliveryAddress}, ${deliveryRef}, ${deliveryCity}, CEP ${deliveryCep}`, 'addr')
                }
                className="p-1.5 rounded text-amber-300 hover:bg-emerald-800 flex-shrink-0"
                title="Copiar endereço"
              >
                {copiedField === 'addr' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dados Fiscais */}
        <div className="pt-3 border-t border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-emerald-200">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>
              <strong>Dados da Igreja para Nota Fiscal:</strong> {churchRazao} • <strong>CNPJ:</strong> {churchCnpj}
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(churchCnpj, 'cnpj')}
            className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-white font-semibold self-start sm:self-auto"
          >
            {copiedField === 'cnpj' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>CNPJ Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar CNPJ</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
