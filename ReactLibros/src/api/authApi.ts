import type { LoginDto, AuthResponse, RegisterDto } from "../types/interfaces"
import clienteAPI from "./clienteAxios"

export const login = async (dto: LoginDto): Promise<AuthResponse> => {
  const { data } = await clienteAPI.post('/auth/login', dto)
  return data
}

export const register = async (dto: RegisterDto): Promise<{ message: string }> => {
  const { data } = await clienteAPI.post('/auth/registro', dto)
  return data
}