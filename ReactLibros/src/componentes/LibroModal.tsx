import { useState, useEffect } from 'react'
import type { Libro, LibroCrearDto, LibroActualizarDto } from '../types/interfaces'

interface Props {
  libro?: Libro | null
  onClose: () => void
  onSave: (dto: LibroCrearDto | LibroActualizarDto) => Promise<void>
}

const LibroModal = ({ libro, onClose, onSave }: Props) => {
  const [titulo, setTitulo] = useState('')
  const [autor, setAutor] = useState('')
  const [publicadoEn, setPublicadoEn] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (libro) {
      setTitulo(libro.titulo)
      setAutor(libro.autor)
      setPublicadoEn(libro.publicadoEn.toString())
    } else {
      setTitulo('')
      setAutor('')
      setPublicadoEn('')
    }
  }, [libro])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await onSave({
        titulo,
        autor,
        publicadoEn: parseInt(publicadoEn)
      })
      onClose()
    } catch (err) {
      import('axios').then(({ default: axios }) => {
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.error || 'Error al guardar')
        } else {
          setError('Error inesperado')
        }
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-sm">
        <h2 className="text-base font-medium text-gray-900 mb-4">
          {libro ? 'Editar libro' : 'Nuevo libro'}
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Título</label>
            <input
              type="text"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              placeholder="Ej: El Principito"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Autor</label>
            <input
              type="text"
              value={autor}
              onChange={e => setAutor(e.target.value)}
              placeholder="Ej: Antoine de Saint-Exupéry"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
              required
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Año de publicación</label>
            <input
              type="number"
              value={publicadoEn}
              onChange={e => setPublicadoEn(e.target.value)}
              placeholder="Ej: 1943"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
              required
            />
          </div>
          <div className="flex gap-2 justify-end mt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-sm px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="text-sm px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LibroModal