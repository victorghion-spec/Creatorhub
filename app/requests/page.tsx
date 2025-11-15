'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import { FaFilm, FaTv, FaPaperPlane, FaCheckCircle } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function RequestsPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const [type, setType] = useState<'movie' | 'series'>('movie')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simula envio
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setTitle('')
      setDescription('')
    }, 3000)
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-6 py-20 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-light rounded-lg p-8 border border-gray-800"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <FaPaperPlane className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Solicitar Conteúdo</h1>
              <p className="text-gray-400">Peça para adicionarmos seus filmes e séries favoritos</p>
            </div>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <FaCheckCircle className="text-green-500 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-bold mb-2">Solicitação Enviada!</h2>
              <p className="text-gray-400">
                Recebemos sua solicitação e vamos analisá-la. Você será notificado quando o conteúdo for adicionado.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Tipo de Conteúdo</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setType('movie')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-smooth flex items-center justify-center gap-3 ${
                      type === 'movie'
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <FaFilm size={24} />
                    <span className="font-semibold">Filme</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('series')}
                    className={`flex-1 p-4 rounded-lg border-2 transition-smooth flex items-center justify-center gap-3 ${
                      type === 'series'
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <FaTv size={24} />
                    <span className="font-semibold">Série</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Título {type === 'movie' ? 'do Filme' : 'da Série'}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                  placeholder={`Digite o título ${type === 'movie' ? 'do filme' : 'da série'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Informações Adicionais (Opcional)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth resize-none"
                  placeholder="Ano de lançamento, diretor, atores principais, etc..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                Enviar Solicitação
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}


