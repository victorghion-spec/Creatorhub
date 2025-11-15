'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import { FaLanguage, FaBell, FaShieldAlt, FaPalette } from 'react-icons/fa'
import { motion } from 'framer-motion'

const languages = [
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'en-US', name: 'English (US)' },
  { code: 'es-ES', name: 'Español' },
  { code: 'fr-FR', name: 'Français' },
  { code: 'de-DE', name: 'Deutsch' },
  { code: 'it-IT', name: 'Italiano' },
  { code: 'ja-JP', name: '日本語' },
  { code: 'ko-KR', name: '한국어' },
  { code: 'zh-CN', name: '中文' },
  { code: 'ru-RU', name: 'Русский' },
  { code: 'ar-SA', name: 'العربية' },
  { code: 'hi-IN', name: 'हिन्दी' },
]

export default function SettingsPage() {
  const router = useRouter()
  const { isAuthenticated, user, updateUser } = useAuthStore()
  const [language, setLanguage] = useState(user?.language || 'pt-BR')
  const [notifications, setNotifications] = useState(true)
  const [autoPlay, setAutoPlay] = useState(true)
  const [quality, setQuality] = useState('auto')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage)
    updateUser({ language: newLanguage })
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h1 className="text-4xl font-bold mb-8">Configurações</h1>

          {/* Language Settings */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaLanguage />
              Idioma e Região
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Idioma da Interface</label>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm text-gray-400">
                Isso altera o idioma da interface. Você ainda pode escolher o idioma de áudio e legendas ao assistir.
              </p>
            </div>
          </div>

          {/* Playback Settings */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaPalette />
              Reprodução
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="font-semibold">Reprodução Automática</p>
                  <p className="text-sm text-gray-400">Reproduzir automaticamente o próximo episódio</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoPlay}
                    onChange={(e) => setAutoPlay(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Qualidade de Vídeo</label>
                <select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                >
                  <option value="auto">Automático</option>
                  <option value="1080p">1080p (Full HD)</option>
                  <option value="720p">720p (HD)</option>
                  <option value="480p">480p (SD)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaBell />
              Notificações
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-800">
                <div>
                  <p className="font-semibold">Notificações por Email</p>
                  <p className="text-sm text-gray-400">Receba atualizações sobre novos conteúdos</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaShieldAlt />
              Privacidade e Segurança
            </h2>
            <div className="space-y-4">
              <button className="w-full text-left px-4 py-3 bg-dark hover:bg-dark-lighter rounded-md transition-smooth">
                Alterar Senha
              </button>
              <button className="w-full text-left px-4 py-3 bg-dark hover:bg-dark-lighter rounded-md transition-smooth">
                Gerenciar Dispositivos
              </button>
              <button
                onClick={() => router.push('/data-management')}
                className="w-full text-left px-4 py-3 bg-dark hover:bg-dark-lighter rounded-md transition-smooth"
              >
                Gerenciar Meus Dados (LGPD)
              </button>
              <button className="w-full text-left px-4 py-3 bg-dark hover:bg-dark-lighter rounded-md transition-smooth text-red-400">
                Excluir Conta
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

