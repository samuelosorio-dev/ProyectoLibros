import type { Prestamo } from "../types/interfaces"
import clienteAPI from "./clienteAxios"

export const crearPrestamo = async (libroId: string): Promise<Prestamo> => {
  const { data } = await clienteAPI.post('/prestamos/prestamo', { libroId })
  return data
}

export const crearReserva = async (libroId: string): Promise<Prestamo> => {
  const { data } = await clienteAPI.post('/prestamos/reserva', { libroId })
  return data
}

export const devolverLibro = async (prestamoId: string): Promise<Prestamo> => {
  const { data } = await clienteAPI.put(`/prestamos/${prestamoId}/devolver`)
  return data
}

export const cancelarReserva = async (prestamoId: string): Promise<Prestamo> => {
  const { data } = await clienteAPI.put(`/prestamos/${prestamoId}/cancelar`)
  return data
}

export const getMisPrestamos = async (): Promise<Prestamo[]> => {
  const { data } = await clienteAPI.get('/prestamos/mis-prestamos')
  return data
}