'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/HeroBanner'
import ContentRow from '@/components/ContentRow'
import GamesSection from '@/components/GamesSection'
import SubscriptionModal from '@/components/SubscriptionModal'

export default function BrowsePage() {
  const router = useRouter()
  const { isAuthenticated, checkTrialStatus, isTrialExpired } = useAuthStore()
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)

  useEffect(() => {
    checkTrialStatus()
    if (!isAuthenticated) {
      router.push('/')
      return
    }
    
    // Verifica se o trial expirou e mostra o modal de assinatura
    if (isTrialExpired()) {
      setShowSubscriptionModal(true)
    }
  }, [isAuthenticated, router, checkTrialStatus, isTrialExpired])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      {!isTrialExpired() && (
        <>
          <HeroBanner />
          <div className="relative z-10 -mt-32">
            <ContentRow title="Continuar Assistindo" category="continue" />
            <ContentRow title="Em Alta" category="trending" />
            <ContentRow title="Filmes Populares" category="movies" />
            <ContentRow title="Séries Populares" category="series" />
            <ContentRow title="Recomendados para Você" category="recommended" />
            <GamesSection />
            <ContentRow title="Novidades" category="new" />
          </div>
        </>
      )}
      
      {isTrialExpired() && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center max-w-md px-6">
            <h1 className="text-4xl font-bold mb-4">Seu período de teste expirou</h1>
            <p className="text-gray-400 mb-8">
              Assine agora para continuar assistindo seus filmes, séries e jogos favoritos.
            </p>
            <button
              onClick={() => setShowSubscriptionModal(true)}
              className="px-8 py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth"
            >
              Assinar Agora
            </button>
          </div>
        </div>
      )}

      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => {
          // Não permite fechar se o trial expirou
          if (!isTrialExpired()) {
            setShowSubscriptionModal(false)
          }
        }}
      />
    </div>
  )
}

