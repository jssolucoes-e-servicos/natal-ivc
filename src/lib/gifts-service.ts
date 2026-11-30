import fs from 'fs'
import path from 'path'
import { prisma } from './db'
import { sendGiftReservationNotification } from './whatsapp-evolution'

export interface DepartmentItem {
  id: string
  name: string
  slug: string
  description?: string | null
  imageUrl?: string | null
  icon?: string | null
}

export interface ReservationItem {
  id: string
  giftId: string
  donorName: string
  donorPhone: string
  quantity: number
  status: 'RESERVED' | 'PURCHASED'
  deliveryKeyword?: string | null
  reservedAt: string
  purchasedAt?: string | null
  gift?: GiftItem
}

export interface GiftItem {
  id: string
  departmentId: string
  title: string
  description?: string | null
  price?: number | null
  imageUrl?: string | null
  externalUrl?: string | null
  quantity: number // Quantidade total pedida
  reservedQuantity: number // Quantidade já reservada/comprada
  availableQuantity: number // Quantidade restante disponível
  isFullyReserved: boolean
  createdAt?: string
  department?: DepartmentItem
  reservations?: ReservationItem[]
}

const dataFilePath = path.join(process.cwd(), 'data', 'gifts-data.json')

function readLocalData(): {
  departments: DepartmentItem[]
  gifts: Array<any>
  reservations?: Array<any>
} {
  try {
    if (fs.existsSync(dataFilePath)) {
      const content = fs.readFileSync(dataFilePath, 'utf8')
      return JSON.parse(content)
    }
  } catch (err) {
    console.error('Erro ao ler dados locais:', err)
  }
  return { departments: [], gifts: [], reservations: [] }
}

function writeLocalData(data: any) {
  try {
    const dir = path.dirname(dataFilePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8')
  } catch (err) {
    console.error('Erro ao gravar dados locais:', err)
  }
}

// Helper para computar quantidades
export function formatGiftWithQuantities(gift: any): GiftItem {
  const totalQty = gift.quantity || 1
  const reservations = (gift.reservations || []).map((r: any) => ({
    id: r.id,
    giftId: r.giftId,
    donorName: r.donorName,
    donorPhone: r.donorPhone,
    quantity: r.quantity || 1,
    status: r.status as 'RESERVED' | 'PURCHASED',
    deliveryKeyword: r.deliveryKeyword || null,
    reservedAt: r.reservedAt ? new Date(r.reservedAt).toISOString() : new Date().toISOString(),
    purchasedAt: r.purchasedAt ? new Date(r.purchasedAt).toISOString() : null,
  }))

  const reservedQty = reservations.reduce((sum: number, r: any) => sum + (r.quantity || 1), 0)
  const availableQty = Math.max(0, totalQty - reservedQty)

  return {
    id: gift.id,
    departmentId: gift.departmentId,
    title: gift.title,
    description: gift.description || null,
    price: gift.price || null,
    imageUrl: gift.imageUrl || null,
    externalUrl: gift.externalUrl || null,
    quantity: totalQty,
    reservedQuantity: reservedQty,
    availableQuantity: availableQty,
    isFullyReserved: availableQty === 0,
    createdAt: gift.createdAt ? new Date(gift.createdAt).toISOString() : undefined,
    department: gift.department,
    reservations,
  }
}

/**
 * Retorna todos os departamentos
 */
export async function getDepartments(): Promise<DepartmentItem[]> {
  try {
    const fromDb = await prisma.department.findMany({
      orderBy: { name: 'asc' },
    })
    if (fromDb && fromDb.length > 0) return fromDb
  } catch {
    // Fallback para dados locais
  }
  return readLocalData().departments
}

/**
 * Cria um novo departamento
 */
export async function createDepartment(data: {
  name: string
  slug: string
  description?: string
  imageUrl?: string
  icon?: string
}): Promise<DepartmentItem> {
  try {
    const created = await prisma.department.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        imageUrl: data.imageUrl,
        icon: data.icon,
      },
    })
    return created
  } catch {
    // Fallback local
  }

  const local = readLocalData()
  const newDept: DepartmentItem = {
    id: `dept-${Date.now()}`,
    name: data.name,
    slug: data.slug,
    description: data.description || null,
    imageUrl: data.imageUrl || null,
    icon: data.icon || null,
  }
  local.departments.push(newDept)
  writeLocalData(local)
  return newDept
}

/**
 * Atualiza um departamento existente
 */
export async function updateDepartment(
  id: string,
  data: {
    name?: string
    slug?: string
    description?: string
    imageUrl?: string
    icon?: string
  }
): Promise<DepartmentItem | null> {
  try {
    const updated = await prisma.department.update({
      where: { id },
      data,
    })
    return updated
  } catch {
    // Fallback local
  }

  const local = readLocalData()
  const index = local.departments.findIndex((d) => d.id === id)
  if (index === -1) return null

  local.departments[index] = {
    ...local.departments[index],
    ...data,
  }
  writeLocalData(local)
  return local.departments[index]
}

/**
 * Retorna um departamento pelo slug
 */
export async function getDepartmentBySlug(slug: string): Promise<DepartmentItem | null> {
  try {
    const dept = await prisma.department.findUnique({
      where: { slug },
    })
    if (dept) return dept
  } catch {
    // Fallback local
  }
  const local = readLocalData().departments
  return local.find((d) => d.slug === slug) || null
}

/**
 * Retorna a lista de presentes com suporte a cálculo de quantidades disponíveis
 */
export async function getGifts(departmentId?: string, includeReserved = false): Promise<GiftItem[]> {
  try {
    const whereClause: Record<string, unknown> = {}
    if (departmentId) whereClause.departmentId = departmentId

    const fromDb = await prisma.gift.findMany({
      where: whereClause,
      include: {
        department: true,
        reservations: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    if (fromDb && fromDb.length > 0) {
      const formatted = fromDb.map(formatGiftWithQuantities)
      if (!includeReserved) {
        return formatted.filter((g) => g.availableQuantity > 0)
      }
      return formatted
    }
  } catch {
    // Fallback local
  }

  const local = readLocalData()
  const localReservations = local.reservations || []

  const formatted = local.gifts
    .filter((g) => (departmentId ? g.departmentId === departmentId : true))
    .map((g) => {
      const resList = localReservations.filter((r) => r.giftId === g.id)
      const dept = local.departments.find((d) => d.id === g.departmentId)
      return formatGiftWithQuantities({
        ...g,
        department: dept,
        reservations: resList,
      })
    })

  if (!includeReserved) {
    return formatted.filter((g) => g.availableQuantity > 0)
  }
  return formatted
}

/**
 * Retorna as reservas associadas ao telefone ou usuário do doador ("Meus Presentes")
 */
export async function getUserReservations(phone: string): Promise<ReservationItem[]> {
  const cleanPhone = phone.replace(/\D/g, '')

  try {
    // 1. Procura o usuário cadastrado pelo telefone
    const user = await prisma.user.findFirst({
      where: {
        phone: cleanPhone,
      },
    })

    // Monta os filtros possíveis para cobrir tanto userId quanto telefone formatado ou puro
    const orConditions: Array<Record<string, unknown>> = [
      { donorPhone: phone },
      { donorPhone: cleanPhone },
      { donorPhone: { contains: cleanPhone } },
    ]

    if (user?.id) {
      orConditions.push({ userId: user.id })
    }

    const fromDb = await prisma.reservation.findMany({
      where: {
        OR: orConditions,
      },
      include: {
        gift: {
          include: { department: true },
        },
      },
      orderBy: { reservedAt: 'desc' },
    })

    if (fromDb && fromDb.length > 0) {
      return fromDb.map((r) => ({
        id: r.id,
        giftId: r.giftId,
        donorName: r.donorName,
        donorPhone: r.donorPhone,
        quantity: r.quantity,
        status: r.status as 'RESERVED' | 'PURCHASED',
        deliveryKeyword: r.deliveryKeyword || null,
        reservedAt: r.reservedAt.toISOString(),
        purchasedAt: r.purchasedAt ? r.purchasedAt.toISOString() : null,
        gift: r.gift ? formatGiftWithQuantities(r.gift) : undefined,
      }))
    }
  } catch (err) {
    console.error('Erro ao buscar reservas no banco:', err)
  }

  const local = readLocalData()
  const localReservations = local.reservations || []

  return localReservations
    .filter((r) => {
      const rPhone = (r.donorPhone || '').replace(/\D/g, '')
      return rPhone === cleanPhone || rPhone.includes(cleanPhone) || cleanPhone.includes(rPhone)
    })
    .map((r) => {
      const g = local.gifts.find((item) => item.id === r.giftId)
      const dept = g ? local.departments.find((d) => d.id === g.departmentId) : undefined
      return {
        ...r,
        status: r.status as 'RESERVED' | 'PURCHASED',
        gift: g ? formatGiftWithQuantities({ ...g, department: dept }) : undefined,
      }
    })
}

/**
 * Reserva uma quantidade de um presente (Ação "Quero dar esse presente")
 */
export async function reserveGift(
  giftId: string,
  donorName: string,
  donorPhone: string,
  quantity = 1
): Promise<{ success: boolean; message: string; reservation?: ReservationItem }> {
  const cleanPhone = donorPhone.replace(/\D/g, '')
  const reqQty = Math.max(1, quantity)

  try {
    const gift = await prisma.gift.findUnique({
      where: { id: giftId },
      include: {
        department: true,
        reservations: true,
      },
    })

    if (gift) {
      const formatted = formatGiftWithQuantities(gift)
      if (formatted.availableQuantity < reqQty) {
        return {
          success: false,
          message:
            formatted.availableQuantity === 0
              ? 'Todas as unidades deste presente já foram reservadas!'
              : `Apenas ${formatted.availableQuantity} unidade(s) disponível(is) para reserva.`,
        }
      }

      // Procura ou cria usuário
      const user = await prisma.user.upsert({
        where: { phone: cleanPhone },
        update: { name: donorName.trim() },
        create: { phone: cleanPhone, name: donorName.trim() },
      })

      const newReservation = await prisma.reservation.create({
        data: {
          giftId,
          donorName: donorName.trim(),
          donorPhone: cleanPhone,
          quantity: reqQty,
          status: 'RESERVED',
          userId: user.id,
        },
      })

      // Envia notificação via Evolution WhatsApp
      sendGiftReservationNotification({
        phone: donorPhone,
        donorName,
        giftTitle: `${gift.title} (${reqQty}x)`,
        departmentName: gift.department.name,
        price: gift.price ? gift.price * reqQty : null,
        externalUrl: gift.externalUrl,
      }).catch((err) => console.error('Erro ao enviar WhatsApp pós-reserva:', err))

      return {
        success: true,
        message: 'Muito obrigado! Sua reserva foi confirmada com sucesso.',
        reservation: {
          id: newReservation.id,
          giftId: newReservation.giftId,
          donorName: newReservation.donorName,
          donorPhone: newReservation.donorPhone,
          quantity: newReservation.quantity,
          status: newReservation.status as 'RESERVED' | 'PURCHASED',
          deliveryKeyword: newReservation.deliveryKeyword,
          reservedAt: newReservation.reservedAt.toISOString(),
          purchasedAt: null,
        },
      }
    }
  } catch (err) {
    console.error('Erro ao reservar no Prisma:', err)
  }

  // Fallback local
  const data = readLocalData()
  const gift = data.gifts.find((g) => g.id === giftId)
  if (!gift) return { success: false, message: 'Presente não encontrado.' }

  if (!data.reservations) data.reservations = []
  const existingRes = data.reservations.filter((r) => r.giftId === giftId)
  const curReserved = existingRes.reduce((acc, r) => acc + (r.quantity || 1), 0)
  const curAvailable = Math.max(0, (gift.quantity || 1) - curReserved)

  if (curAvailable < reqQty) {
    return {
      success: false,
      message:
        curAvailable === 0
          ? 'Todas as unidades deste presente já foram reservadas!'
          : `Apenas ${curAvailable} unidade(s) disponível(is) para reserva.`,
    }
  }

  const newRes = {
    id: `res-${Date.now()}`,
    giftId,
    donorName,
    donorPhone,
    quantity: reqQty,
    status: 'RESERVED',
    deliveryKeyword: null,
    reservedAt: new Date().toISOString(),
    purchasedAt: null,
  }

  data.reservations.push(newRes)
  writeLocalData(data)

  const dept = data.departments.find((d) => d.id === gift.departmentId)
  sendGiftReservationNotification({
    phone: donorPhone,
    donorName,
    giftTitle: `${gift.title} (${reqQty}x)`,
    departmentName: dept?.name || 'Igreja Viva em Células',
    price: gift.price ? gift.price * reqQty : null,
    externalUrl: gift.externalUrl,
  }).catch((err) => console.error('Erro ao enviar WhatsApp pós-reserva local:', err))

  return {
    success: true,
    message: 'Muito obrigado! Sua reserva foi confirmada com sucesso.',
    reservation: newRes as any,
  }
}

/**
 * Confirma a compra de uma reserva
 */
export async function confirmReservationPurchase(
  reservationId: string,
  phone: string,
  deliveryKeyword?: string
): Promise<{ success: boolean; message: string }> {
  const cleanPhone = phone.replace(/\D/g, '')

  try {
    const existing = await prisma.reservation.findUnique({ where: { id: reservationId } })
    if (existing) {
      if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return { success: false, message: 'Não autorizado para esta reserva.' }
      }

      await prisma.reservation.update({
        where: { id: reservationId },
        data: {
          status: 'PURCHASED',
          purchasedAt: new Date(),
          deliveryKeyword: deliveryKeyword ? deliveryKeyword.trim() : existing.deliveryKeyword,
        },
      })
      return { success: true, message: 'Compra confirmada com sucesso! Deus abençoe!' }
    }
  } catch {
    // Fallback local
  }

  const data = readLocalData()
  const res = (data.reservations || []).find((r) => r.id === reservationId)
  if (!res) return { success: false, message: 'Reserva não encontrada.' }

  if (!res.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
    return { success: false, message: 'Não autorizado para esta reserva.' }
  }

  res.status = 'PURCHASED'
  res.purchasedAt = new Date().toISOString()
  if (deliveryKeyword) res.deliveryKeyword = deliveryKeyword.trim()
  writeLocalData(data)

  return { success: true, message: 'Compra confirmada com sucesso! Deus abençoe!' }
}

/**
 * Atualiza a palavra-chave de entrega de uma reserva
 */
export async function updateReservationDeliveryKeyword(
  reservationId: string,
  phone: string,
  deliveryKeyword: string
): Promise<{ success: boolean; message: string }> {
  const cleanPhone = phone.replace(/\D/g, '')

  try {
    const existing = await prisma.reservation.findUnique({ where: { id: reservationId } })
    if (existing) {
      if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return { success: false, message: 'Não autorizado.' }
      }

      await prisma.reservation.update({
        where: { id: reservationId },
        data: {
          deliveryKeyword: deliveryKeyword ? deliveryKeyword.trim() : null,
        },
      })
      return { success: true, message: 'Palavra-chave de entrega atualizada com sucesso!' }
    }
  } catch {
    // Fallback local
  }

  const data = readLocalData()
  const res = (data.reservations || []).find((r) => r.id === reservationId)
  if (!res) return { success: false, message: 'Reserva não encontrada.' }

  if (!res.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
    return { success: false, message: 'Não autorizado.' }
  }

  res.deliveryKeyword = deliveryKeyword ? deliveryKeyword.trim() : null
  writeLocalData(data)

  return { success: true, message: 'Palavra-chave de entrega atualizada com sucesso!' }
}

/**
 * Cancela uma reserva e devolve a quantidade para o presente
 */
export async function cancelReservation(
  reservationId: string,
  phone: string
): Promise<{ success: boolean; message: string }> {
  const cleanPhone = phone.replace(/\D/g, '')

  try {
    const existing = await prisma.reservation.findUnique({ where: { id: reservationId } })
    if (existing) {
      if (!existing.donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
        return { success: false, message: 'Não autorizado para cancelar esta reserva.' }
      }

      await prisma.reservation.delete({ where: { id: reservationId } })
      return { success: true, message: 'Reserva cancelada. A quantidade voltou para a lista pública.' }
    }
  } catch {
    // Fallback local
  }

  const data = readLocalData()
  const idx = (data.reservations || []).findIndex((r) => r.id === reservationId)
  if (idx === -1) return { success: false, message: 'Reserva não encontrada.' }

  if (!data.reservations[idx].donorPhone.replace(/\D/g, '').includes(cleanPhone)) {
    return { success: false, message: 'Não autorizado.' }
  }

  data.reservations.splice(idx, 1)
  writeLocalData(data)

  return { success: true, message: 'Reserva cancelada. A quantidade voltou para a lista pública.' }
}

/**
 * Cria um novo presente
 */
export async function createGift(giftData: {
  title: string
  description?: string
  price?: number
  imageUrl?: string
  externalUrl?: string
  quantity?: number
  departmentId: string
}): Promise<GiftItem> {
  const qty = Math.max(1, giftData.quantity || 1)

  try {
    const created = await prisma.gift.create({
      data: {
        title: giftData.title,
        description: giftData.description,
        price: giftData.price,
        imageUrl: giftData.imageUrl,
        externalUrl: giftData.externalUrl,
        quantity: qty,
        departmentId: giftData.departmentId,
      },
      include: { department: true, reservations: true },
    })
    return formatGiftWithQuantities(created)
  } catch {
    // Fallback local
  }

  const data = readLocalData()
  const newGift = {
    id: `gift-${Date.now()}`,
    title: giftData.title,
    description: giftData.description || null,
    price: giftData.price || null,
    imageUrl: giftData.imageUrl || null,
    externalUrl: giftData.externalUrl || null,
    quantity: qty,
    departmentId: giftData.departmentId,
    createdAt: new Date().toISOString(),
  }

  data.gifts.unshift(newGift)
  writeLocalData(data)
  const dept = data.departments.find((d) => d.id === giftData.departmentId)
  return formatGiftWithQuantities({ ...newGift, department: dept, reservations: [] })
}

/**
 * Atualiza um presente existente
 */
export async function updateGift(
  giftId: string,
  data: {
    title?: string
    description?: string
    price?: number
    imageUrl?: string
    externalUrl?: string
    quantity?: number
    departmentId?: string
  }
): Promise<GiftItem | null> {
  try {
    const updated = await prisma.gift.update({
      where: { id: giftId },
      data: {
        ...data,
        quantity: data.quantity !== undefined ? Math.max(1, data.quantity) : undefined,
      },
      include: { department: true, reservations: true },
    })
    return formatGiftWithQuantities(updated)
  } catch {
    // Fallback local
  }

  const local = readLocalData()
  const idx = local.gifts.findIndex((g) => g.id === giftId)
  if (idx === -1) return null

  local.gifts[idx] = {
    ...local.gifts[idx],
    ...data,
    quantity: data.quantity !== undefined ? Math.max(1, data.quantity) : local.gifts[idx].quantity || 1,
  }
  writeLocalData(local)
  const dept = local.departments.find((d) => d.id === local.gifts[idx].departmentId)
  const resList = (local.reservations || []).filter((r) => r.giftId === giftId)
  return formatGiftWithQuantities({ ...local.gifts[idx], department: dept, reservations: resList })
}

/**
 * Deleta um presente e suas reservas
 */
export async function deleteGift(giftId: string): Promise<boolean> {
  try {
    await prisma.reservation.deleteMany({ where: { giftId } })
    await prisma.gift.delete({ where: { id: giftId } })
    return true
  } catch {
    // Fallback local
  }

  const data = readLocalData()
  data.gifts = data.gifts.filter((g) => g.id !== giftId)
  if (data.reservations) {
    data.reservations = data.reservations.filter((r) => r.giftId !== giftId)
  }
  writeLocalData(data)
  return true
}
