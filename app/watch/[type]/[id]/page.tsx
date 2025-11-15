'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import VideoPlayer from '@/components/VideoPlayer'
import { FaDownload, FaArrowLeft, FaLanguage, FaClosedCaptioning } from 'react-icons/fa'

export default function WatchPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const [showSettings, setShowSettings] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('pt-BR')
  const [selectedSubtitle, setSelectedSubtitle] = useState('pt-BR')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleDownload = () => {
    // Simula download
    alert('Download iniciado! O arquivo estará disponível em breve na seção "Meus Downloads".')
  }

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
  ]

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="relative">
        <button
          onClick={() => router.back()}
          className="absolute top-20 left-6 z-20 px-4 py-2 bg-black/50 hover:bg-black/70 rounded-md transition-smooth flex items-center gap-2"
        >
          <FaArrowLeft />
          Voltar
        </button>

        <div className="relative pt-16">
          <VideoPlayer
            type={params.type as string}
            id={params.id as string}
            language={selectedLanguage}
            subtitle={selectedSubtitle}
          />

          <div className="absolute bottom-4 right-4 z-20 flex gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-4 py-2 bg-black/50 hover:bg-black/70 rounded-md transition-smooth flex items-center gap-2"
            >
              <FaLanguage />
              Idioma
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-black/50 hover:bg-black/70 rounded-md transition-smooth flex items-center gap-2"
            >
              <FaDownload />
              Download
            </button>
          </div>

          {showSettings && (
            <div className="absolute bottom-16 right-4 z-20 bg-dark-light border border-gray-800 rounded-lg p-4 w-64">
              <h3 className="font-semibold mb-3">Configurações de Áudio e Legendas</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Idioma do Áudio</label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full px-3 py-2 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Legendas</label>
                  <select
                    value={selectedSubtitle}
                    onChange={(e) => setSelectedSubtitle(e.target.value)}
                    className="w-full px-3 py-2 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary"
                  >
                    <option value="off">Desativado</option>
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


