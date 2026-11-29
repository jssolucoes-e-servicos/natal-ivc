'use client'

import React, { useState, useEffect } from 'react'
import { 
  ShieldCheck, 
  Lock, 
  Link as LinkIcon, 
  Sparkles, 
  Plus, 
  Trash2, 
  CheckCircle, 
  ExternalLink, 
  Phone, 
  User, 
  RefreshCw,
  Gift,
  AlertCircle,
  Building2,
  Edit,
  Layers,
  Filter,
  Check,
  X
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { DepartmentItem, GiftItem } from '@/lib/gifts-service'

export default function AdminPage() {
  // Autenticação simples
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authError, setAuthError] = useState('')

  // Aba ativa: 'gifts' | 'new-gift' | 'departments' | 'new-department'
  const [activeTab, setActiveTab] = useState<'gifts' | 'new-gift' | 'departments'>('gifts')

  // Filtros na lista de presentes
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'reserved' | 'available'>('all')

  // Dados
  const [departments, setDepartments] = useState<DepartmentItem[]>([])
  const [gifts, setGifts] = useState<GiftItem[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Formulário de Cadastro / Edição de Presente
  const [editingGiftId, setEditingGiftId] = useState<string | null>(null)
  const [linkInput, setLinkInput] = useState('')
  const [isScraping, setIsScraping] = useState(false)
  const [scrapeError, setScrapeError] = useState('')
  const [formDepartmentId, setFormDepartmentId] = useState('')
  const [formTitle, setFormTitle] = useState('')
  const [formDescription, setFormDescription] = useState('')
  const [formPrice, setFormPrice] = useState('')
  const [formQuantity, setFormQuantity] = useState('1')
  const [formImageUrl, setFormImageUrl] = useState('')
  const [formExternalUrl, setFormExternalUrl] = useState('')
  const [isSavingGift, setIsSavingGift] = useState(false)
  const [giftFeedback, setGiftFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  // Formulário de Cadastro / Edição de Departamento
  const [editingDeptId, setEditingDeptId] = useState<string | null>(null)
  const [deptName, setDeptName] = useState('')
  const [deptSlug, setDeptSlug] = useState('')
  const [deptDescription, setDeptDescription] = useState('')
  const [deptImageUrl, setDeptImageUrl] = useState('')
  const [isSavingDept, setIsSavingDept] = useState(false)
  const [deptFeedback, setDeptFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  // Carrega departamentos e lista completa de presentes
  const loadData = async (adminPass: string) => {
    setIsLoading(true)
    try {
      const [deptRes, giftsRes] = await Promise.all([
        fetch('/api/departments'),
        fetch('/api/gifts?includeReserved=true'),
      ])

      const deptData = await deptRes.json()
      const giftsData = await giftsRes.json()

      setDepartments(deptData)
      setGifts(giftsData)
      if (deptData.length > 0 && !formDepartmentId) {
        setFormDepartmentId(deptData[0].id)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!password) return
    setIsAuthenticated(true)
    loadData(password)
  }

  // Scraper de link
  const handleScrapeLink = async () => {
    if (!linkInput.trim()) return

    setIsScraping(true)
    setScrapeError('')
    try {
      const res = await fetch('/api/scrape-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: linkInput.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        setScrapeError(data.error || 'Não foi possível extrair dados do link.')
        return
      }

      setFormTitle(data.title || '')
      setFormDescription(data.description || '')
      if (data.price) setFormPrice(String(data.price))
      if (data.imageUrl) setFormImageUrl(data.imageUrl)
      setFormExternalUrl(data.externalUrl || linkInput.trim())
    } catch (err) {
      console.error(err)
      setScrapeError('Erro ao consultar o link. Você pode preencher os dados manualmente.')
    } finally {
      setIsScraping(false)
    }
  }

  // Prepara formulário para editar presente existente
  const handleEditGift = (gift: GiftItem) => {
    setEditingGiftId(gift.id)
    setFormDepartmentId(gift.departmentId)
    setFormTitle(gift.title)
    setFormDescription(gift.description || '')
    setFormPrice(gift.price ? String(gift.price) : '')
    setFormQuantity(String(gift.quantity || 1))
    setFormImageUrl(gift.imageUrl || '')
    setFormExternalUrl(gift.externalUrl || '')
    setLinkInput(gift.externalUrl || '')
    setActiveTab('new-gift')
    setGiftFeedback(null)
  }

  // Salva ou atualiza presente
  const handleSaveGift = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formTitle || !formDepartmentId) {
      setGiftFeedback({ type: 'error', message: 'Título e Departamento são obrigatórios.' })
      return
    }

    setIsSavingGift(true)
    setGiftFeedback(null)

    try {
      const endpoint = editingGiftId ? `/api/gifts/${editingGiftId}` : '/api/gifts'
      const method = editingGiftId ? 'PUT' : 'POST'

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formTitle,
          description: formDescription,
          price: formPrice ? parseFloat(formPrice) : undefined,
          imageUrl: formImageUrl,
          externalUrl: formExternalUrl,
          quantity: formQuantity ? parseInt(formQuantity, 10) : 1,
          departmentId: formDepartmentId,
          adminPassword: password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setGiftFeedback({ type: 'error', message: data.error || 'Erro ao salvar presente.' })
        setIsSavingGift(false)
        return
      }

      setGiftFeedback({
        type: 'success',
        message: editingGiftId ? 'Presente atualizado com sucesso!' : 'Presente cadastrado com sucesso!',
      })

      // Limpa formulário
      setEditingGiftId(null)
      setLinkInput('')
      setFormTitle('')
      setFormDescription('')
      setFormPrice('')
      setFormQuantity('1')
      setFormImageUrl('')
      setFormExternalUrl('')
      
      loadData(password)
      setActiveTab('gifts')
    } catch (err) {
      console.error(err)
      setGiftFeedback({ type: 'error', message: 'Erro de conexão ao salvar presente.' })
    } finally {
      setIsSavingGift(false)
    }
  }

  // Deleta presente
  const handleDeleteGift = async (id: string) => {
    if (!confirm('Deseja realmente remover este presente e todas as suas reservas?')) return

    try {
      const res = await fetch(`/api/gifts/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': password },
      })

      if (res.ok) {
        setGifts((prev) => prev.filter((g) => g.id !== id))
      } else {
        alert('Não foi possível remover o presente.')
      }
    } catch (err) {
      console.error(err)
      alert('Erro ao excluir presente.')
    }
  }

  // Prepara formulário para editar departamento
  const handleEditDept = (dept: DepartmentItem) => {
    setEditingDeptId(dept.id)
    setDeptName(dept.name)
    setDeptSlug(dept.slug)
    setDeptDescription(dept.description || '')
    setDeptImageUrl(dept.imageUrl || '')
    setDeptFeedback(null)
  }

  // Cancela edição de departamento
  const handleCancelDeptEdit = () => {
    setEditingDeptId(null)
    setDeptName('')
    setDeptSlug('')
    setDeptDescription('')
    setDeptImageUrl('')
    setDeptFeedback(null)
  }

  // Salva ou atualiza departamento
  const handleSaveDepartment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!deptName) {
      setDeptFeedback({ type: 'error', message: 'Nome do departamento é obrigatório.' })
      return
    }

    setIsSavingDept(true)
    setDeptFeedback(null)

    try {
      const endpoint = editingDeptId ? `/api/departments/${editingDeptId}` : '/api/departments'
      const method = editingDeptId ? 'PUT' : 'POST'

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: deptName,
          slug: deptSlug,
          description: deptDescription,
          imageUrl: deptImageUrl,
          adminPassword: password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setDeptFeedback({ type: 'error', message: data.error || 'Erro ao salvar departamento.' })
        setIsSavingDept(false)
        return
      }

      setDeptFeedback({
        type: 'success',
        message: editingDeptId ? 'Departamento atualizado com sucesso!' : 'Departamento criado com sucesso!',
      })

      handleCancelDeptEdit()
      loadData(password)
    } catch (err) {
      console.error(err)
      setDeptFeedback({ type: 'error', message: 'Erro de conexão ao salvar departamento.' })
    } finally {
      setIsSavingDept(false)
    }
  }

  // TELA DE LOGIN
  if (!isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-2xl bg-emerald-950/70 border border-amber-500/30 backdrop-blur-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white mx-auto mb-3 shadow-lg">
              <ShieldCheck className="w-6 h-6 text-amber-100" />
            </div>
            <h1 className="text-2xl font-bold text-white">Painel da Campanha</h1>
            <p className="text-xs text-emerald-200/80 mt-1">
              Área administrativa de presentes de Natal da Igreja Viva em Células
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {authError && (
              <div className="p-3 rounded-lg bg-red-900/60 border border-red-500/50 text-red-100 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                Senha Administrativa:
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-emerald-400 absolute left-3 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="Digite a senha..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-emerald-900/40 border border-emerald-700/60 text-white placeholder-emerald-400/50 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <span className="text-[11px] text-emerald-400/60 mt-1 block">
                Padrão: natalviva2026 (configurável no .env)
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md mt-2"
            >
              Acessar Painel
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Filtragem de presentes
  const filteredGifts = gifts.filter((g) => {
    if (selectedDeptFilter !== 'all' && g.departmentId !== selectedDeptFilter) return false
    if (statusFilter === 'reserved' && g.reservedQuantity === 0) return false
    if (statusFilter === 'available' && g.availableQuantity === 0) return false
    return true
  })

  // Estatísticas Rápidas
  const totalItems = gifts.length
  const totalUnitsDesired = gifts.reduce((acc, curr) => acc + (curr.quantity || 1), 0)
  const totalUnitsReserved = gifts.reduce((acc, curr) => acc + (curr.reservedQuantity || 0), 0)
  const totalRaised = gifts.reduce(
    (acc, curr) => acc + (curr.price ? curr.price * (curr.reservedQuantity || 0) : 0),
    0
  )

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-800/60">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Gestão da Campanha de Natal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Painel Administrativo
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadData(password)}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-900/50 border border-emerald-700 text-emerald-200 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Atualizar</span>
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-red-950/60 border border-red-800 text-red-200 hover:bg-red-900/60"
          >
            Sair
          </button>
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex flex-col">
          <span className="text-xs text-emerald-300/80 font-medium">Itens Cadastrados</span>
          <span className="text-2xl font-black text-white mt-1">{totalItems}</span>
        </div>
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex flex-col">
          <span className="text-xs text-emerald-300/80 font-medium">Unidades Pedidas</span>
          <span className="text-2xl font-black text-amber-400 mt-1">{totalUnitsDesired}</span>
        </div>
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex flex-col">
          <span className="text-xs text-emerald-300/80 font-medium">Unidades Assumidas</span>
          <span className="text-2xl font-black text-emerald-400 mt-1">{totalUnitsReserved}</span>
        </div>
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex flex-col">
          <span className="text-xs text-emerald-300/80 font-medium">Valor em Doações</span>
          <span className="text-2xl font-black text-amber-300 mt-1">{formatCurrency(totalRaised)}</span>
        </div>
      </div>

      {/* Abas */}
      <div className="flex items-center gap-2 border-b border-emerald-800/60 flex-wrap">
        <button
          onClick={() => {
            setActiveTab('gifts')
            setEditingGiftId(null)
          }}
          className={`py-2.5 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'gifts'
              ? 'border-amber-400 text-amber-300'
              : 'border-transparent text-emerald-300/70 hover:text-white'
          }`}
        >
          <Gift className="w-4 h-4" />
          <span>Presentes & Doadores ({gifts.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('new-gift')
            if (!editingGiftId) {
              setFormTitle('')
              setFormDescription('')
              setFormPrice('')
              setFormQuantity('1')
              setFormImageUrl('')
              setFormExternalUrl('')
              setLinkInput('')
            }
          }}
          className={`py-2.5 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'new-gift'
              ? 'border-amber-400 text-amber-300'
              : 'border-transparent text-emerald-300/70 hover:text-white'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{editingGiftId ? 'Editar Presente' : 'Cadastrar Novo Presente'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('departments')
            handleCancelDeptEdit()
          }}
          className={`py-2.5 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'departments'
              ? 'border-amber-400 text-amber-300'
              : 'border-transparent text-emerald-300/70 hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Departamentos ({departments.length})</span>
        </button>
      </div>

      {/* ABA 1: LISTA DE PRESENTES E DOADORES COM FILTRO POR DEPARTAMENTO */}
      {activeTab === 'gifts' && (
        <div className="flex flex-col gap-6">
          {/* Barra de Filtros */}
          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase">
                <Filter className="w-3.5 h-3.5" />
                <span>Filtrar por:</span>
              </span>

              {/* Filtro por Departamento */}
              <select
                value={selectedDeptFilter}
                onChange={(e) => setSelectedDeptFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-emerald-900 border border-emerald-700 text-white text-xs font-semibold focus:outline-none focus:border-amber-400"
              >
                <option value="all">Todos os Departamentos</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              {/* Filtro por Status */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-emerald-900 border border-emerald-700 text-white text-xs font-semibold focus:outline-none focus:border-amber-400"
              >
                <option value="all">Todos os Status</option>
                <option value="reserved">Somente com Reservas</option>
                <option value="available">Somente com Unidades Disponíveis</option>
              </select>
            </div>

            <span className="text-xs text-emerald-300/80">
              Mostrando {filteredGifts.length} {filteredGifts.length === 1 ? 'item' : 'itens'}
            </span>
          </div>

          {filteredGifts.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-300/80">
              Nenhum presente encontrado para este filtro.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredGifts.map((gift) => {
                const dept = departments.find((d) => d.id === gift.departmentId)
                const reservations = gift.reservations || []

                return (
                  <div
                    key={gift.id}
                    className="p-5 rounded-2xl border bg-emerald-950/60 border-emerald-800/50 flex flex-col gap-4 shadow-md"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-emerald-900/60 overflow-hidden flex-shrink-0 border border-emerald-700/50">
                          {gift.imageUrl ? (
                            <img src={gift.imageUrl} alt={gift.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-emerald-400">
                              <Gift className="w-6 h-6" />
                            </div>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-amber-400 uppercase">
                              {dept?.name || 'Departamento'}
                            </span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30 flex items-center gap-1">
                              <Layers className="w-3 h-3" />
                              <span>
                                {gift.reservedQuantity} de {gift.quantity} {gift.quantity === 1 ? 'unidade assumida' : 'unidades assumidas'}
                              </span>
                            </span>
                            {gift.isFullyReserved ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-800 text-emerald-100 border border-emerald-500">
                                100% ASSUMIDO 🎉
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-800 text-amber-100 border border-amber-400">
                                {gift.availableQuantity} RESTANTE(S)
                              </span>
                            )}
                          </div>

                          <h3 className="font-bold text-white text-base mt-1">{gift.title}</h3>
                          
                          <div className="flex items-center gap-3 mt-1 text-xs">
                            {gift.price && (
                              <span className="text-emerald-300 font-extrabold text-sm">
                                {formatCurrency(gift.price)} cada
                              </span>
                            )}
                            {gift.externalUrl && (
                              <a
                                href={gift.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-amber-300 hover:text-amber-200 underline font-medium"
                              >
                                <span>Ver Link da Loja</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Botões de Ação do Item */}
                      <div className="flex items-center gap-2 self-end md:self-center">
                        <button
                          onClick={() => handleEditGift(gift)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-900 border border-emerald-700 text-amber-300 hover:text-white flex items-center gap-1.5 transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Editar</span>
                        </button>
                        <button
                          onClick={() => handleDeleteGift(gift.id)}
                          className="p-2 rounded-xl text-red-400 hover:text-white hover:bg-red-900/60 transition-colors"
                          title="Excluir presente"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Detalhes das Reservas deste Item */}
                    {reservations.length > 0 ? (
                      <div className="pt-3 border-t border-emerald-900/80 flex flex-col gap-2">
                        <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                          <User className="w-3.5 h-3.5" />
                          <span>Doadores que Assumiram este Presente ({reservations.length}):</span>
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {reservations.map((res) => (
                            <div
                              key={res.id}
                              className="p-3 rounded-xl bg-emerald-900/40 border border-amber-400/20 text-xs flex flex-col gap-1"
                            >
                              <div className="flex items-center justify-between font-bold text-white">
                                <span>{res.donorName}</span>
                                <span className="text-amber-300 font-extrabold">{res.quantity}x un.</span>
                              </div>

                              <div className="flex items-center justify-between text-[11px] text-emerald-200">
                                <a
                                  href={`https://wa.me/55${res.donorPhone.replace(/\D/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:underline flex items-center gap-1 text-emerald-300 font-mono"
                                >
                                  <span>{res.donorPhone}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>

                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    res.status === 'PURCHASED'
                                      ? 'bg-emerald-700 text-white'
                                      : 'bg-red-900/80 text-amber-200'
                                  }`}
                                >
                                  {res.status === 'PURCHASED' ? 'COMPRADO 🎉' : 'RESERVADO'}
                                </span>
                              </div>

                              {res.deliveryKeyword && (
                                <div className="mt-1 pt-1 border-t border-emerald-800 text-[11px] font-bold text-amber-300 flex items-center justify-between">
                                  <span>🔑 Chave de Entrega:</span>
                                  <span className="font-mono bg-emerald-950 px-1.5 py-0.5 rounded border border-amber-500/40 uppercase">
                                    {res.deliveryKeyword}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 text-xs text-emerald-400/60 italic">
                        Nenhuma unidade reservada ainda.
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ABA 2: CADASTRAR OU EDITAR PRESENTE */}
      {activeTab === 'new-gift' && (
        <div className="max-w-2xl mx-auto w-full p-6 sm:p-8 rounded-2xl bg-emerald-950/60 border border-amber-500/30">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <span>{editingGiftId ? 'Editar Presente' : 'Adicionar Presente à Lista'}</span>
              </h2>
              <p className="text-xs text-emerald-200/80 mt-1">
                Informe o departamento, o título, a quantidade desejada e o link de referência.
              </p>
            </div>
            {editingGiftId && (
              <button
                onClick={() => {
                  setEditingGiftId(null)
                  setActiveTab('gifts')
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-900 border border-emerald-700 text-emerald-200 hover:text-white"
              >
                Cancelar Edição
              </button>
            )}
          </div>

          {/* Scraper de Link */}
          <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-700/60 mb-6">
            <label className="text-xs font-semibold text-amber-300 block mb-1.5">
              Cole o link do Mercado Livre ou Shopee para preencher automaticamente:
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://www.mercadolivre.com.br/... ou https://shopee.com.br/..."
                value={linkInput}
                onChange={(e) => setLinkInput(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-emerald-950 border border-emerald-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={handleScrapeLink}
                disabled={isScraping || !linkInput}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center gap-1.5 disabled:opacity-50 transition-all flex-shrink-0"
              >
                {isScraping ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>Puxar Dados</span>
              </button>
            </div>
            {scrapeError && (
              <span className="text-[11px] text-red-300 mt-2 block">{scrapeError}</span>
            )}
          </div>

          {/* Formulário Principal */}
          <form onSubmit={handleSaveGift} className="flex flex-col gap-4">
            {giftFeedback && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  giftFeedback.type === 'success'
                    ? 'bg-emerald-900 border border-emerald-500 text-emerald-100'
                    : 'bg-red-900 border border-red-500 text-red-100'
                }`}
              >
                <span>{giftFeedback.message}</span>
              </div>
            )}

            {/* Departamento */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                Departamento Pertencente:
              </label>
              <select
                required
                value={formDepartmentId}
                onChange={(e) => setFormDepartmentId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id} className="bg-emerald-950 text-white">
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Título */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                Título do Presente:
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Garrafa Térmica Inox de Pressão 2.5L"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Quantidade Pedida e Valor Unitário */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Quantidade Desejada (Unidades):
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="1"
                  value={formQuantity}
                  onChange={(e) => setFormQuantity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400 font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Valor Estimado Unitário (R$):
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 89.90"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* URL da Imagem */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                URL da Foto do Produto:
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={formImageUrl}
                onChange={(e) => setFormImageUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Preview da foto se houver */}
            {formImageUrl && (
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-amber-500/40">
                <img src={formImageUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}

            {/* Link do Produto */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                Link do Produto (Mercado Livre / Shopee):
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={formExternalUrl}
                onChange={(e) => setFormExternalUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Descrição */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">
                Descrição e Motivo (Como abençoará o ministério):
              </label>
              <textarea
                rows={3}
                placeholder="Ex: Utilizado para servir água e café quentinho aos membros..."
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Botão Salvar */}
            <button
              type="submit"
              disabled={isSavingGift}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-950/60 flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
            >
              <Plus className="w-4 h-4 text-slate-950" />
              <span>{isSavingGift ? 'Salvando...' : editingGiftId ? 'Atualizar Presente' : 'Cadastrar Presente'}</span>
            </button>
          </form>
        </div>
      )}

      {/* ABA 3: GESTÃO DE DEPARTAMENTOS */}
      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário de Cadastro / Edição de Departamento */}
          <div className="lg:col-span-1 p-6 rounded-2xl bg-emerald-950/60 border border-amber-500/30 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-amber-400" />
                <span>{editingDeptId ? 'Editar Departamento' : 'Novo Departamento'}</span>
              </h3>
              {editingDeptId && (
                <button
                  onClick={handleCancelDeptEdit}
                  className="text-xs text-emerald-300 hover:underline"
                >
                  Cancelar
                </button>
              )}
            </div>

            <form onSubmit={handleSaveDepartment} className="flex flex-col gap-3">
              {deptFeedback && (
                <div
                  className={`p-2.5 rounded-lg text-xs ${
                    deptFeedback.type === 'success'
                      ? 'bg-emerald-900 border border-emerald-500 text-emerald-100'
                      : 'bg-red-900 border border-red-500 text-red-100'
                  }`}
                >
                  {deptFeedback.message}
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Nome do Departamento:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Diaconato & Acolhimento"
                  value={deptName}
                  onChange={(e) => setDeptName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Slug (URL amigável):
                </label>
                <input
                  type="text"
                  placeholder="Ex: diaconato (deixe vazio para automático)"
                  value={deptSlug}
                  onChange={(e) => setDeptSlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm font-mono focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  URL da Foto de Capa / Logo:
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={deptImageUrl}
                  onChange={(e) => setDeptImageUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {deptImageUrl && (
                <div className="w-full h-24 rounded-lg overflow-hidden border border-amber-500/40">
                  <img src={deptImageUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-amber-300 block mb-1">
                  Descrição do Departamento:
                </label>
                <textarea
                  rows={3}
                  placeholder="Missão e objetivo do ministério..."
                  value={deptDescription}
                  onChange={(e) => setDeptDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-900/60 border border-emerald-700 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSavingDept}
                className="w-full py-2.5 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md mt-1 disabled:opacity-50"
              >
                {isSavingDept ? 'Salvando...' : editingDeptId ? 'Atualizar Departamento' : 'Cadastrar Departamento'}
              </button>
            </form>
          </div>

          {/* Lista de Departamentos Existentes */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Departamentos Cadastrados ({departments.length})</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {departments.map((dept) => {
                const deptGifts = gifts.filter((g) => g.departmentId === dept.id)
                const isEditing = editingDeptId === dept.id

                return (
                  <div
                    key={dept.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 transition-all ${
                      isEditing
                        ? 'bg-amber-950/40 border-amber-400 shadow-lg'
                        : 'bg-emerald-950/60 border-emerald-800/60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-emerald-900/60 border border-amber-400/30 flex-shrink-0">
                        {dept.imageUrl ? (
                          <img src={dept.imageUrl} alt={dept.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-amber-300">
                            <Building2 className="w-6 h-6" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <span className="text-[10px] font-mono text-emerald-300/80">
                          /{dept.slug}
                        </span>
                        <h4 className="font-bold text-white text-sm">{dept.name}</h4>
                        <span className="text-xs text-amber-300/90 font-medium">
                          {deptGifts.length} {deptGifts.length === 1 ? 'presente cadastrado' : 'presentes cadastrados'}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-emerald-100/70 line-clamp-2">
                      {dept.description || 'Sem descrição cadastrada.'}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-emerald-900/60">
                      <a
                        href={`/departamentos/${dept.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-amber-300 hover:underline flex items-center gap-1"
                      >
                        <span>Abrir Página</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <button
                        onClick={() => handleEditDept(dept)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-900 border border-emerald-700 text-amber-300 hover:text-white flex items-center gap-1"
                      >
                        <Edit className="w-3 h-3" />
                        <span>Editar</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
