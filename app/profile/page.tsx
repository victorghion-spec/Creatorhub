'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import { FaUser, FaCalendar, FaCreditCard, FaDownload } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function ProfilePage() {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !user) return null

  const getTrialDaysLeft = () => {
    if (!user.trialEndDate) return 0
    const end = new Date(user.trialEndDate)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  const daysLeft = getTrialDaysLeft()
  const isTrial = user.plan === 'trial'

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Profile Header */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <p className="text-gray-400 mb-4">{user.email}</p>
                {isTrial && daysLeft > 0 && (
                  <div className="inline-block px-4 py-2 bg-primary/20 border border-primary rounded-md">
                    <span className="text-primary font-semibold">
                      {daysLeft} dias de teste restantes
                    </span>
                  </div>
                )}
                {user.plan === 'active' && (
                  <div className="inline-block px-4 py-2 bg-green-500/20 border border-green-500 rounded-md">
                    <span className="text-green-500 font-semibold">Assinatura Ativa</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Account Info */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaUser />
              Informações da Conta
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-800">
                <span className="text-gray-400">Nome</span>
                <span className="font-semibold">{user.name}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-800">
                <span className="text-gray-400">Email</span>
                <span className="font-semibold">{user.email}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-800">
                <span className="text-gray-400">Idioma</span>
                <span className="font-semibold">
                  {user.language === 'pt-BR' ? 'Português (Brasil)' : user.language}
                </span>
              </div>
            </div>
          </div>

          {/* Subscription Info */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaCreditCard />
              Assinatura
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-800">
                <span className="text-gray-400">Plano</span>
                <span className="font-semibold">Cione Premium - R$ 10,00/mês</span>
              </div>
              {isTrial && user.trialEndDate && (
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400">Teste Grátis até</span>
                  <span className="font-semibold">
                    {format(new Date(user.trialEndDate), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  </span>
                </div>
              )}
              {user.subscriptionEndDate && (
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400">Próxima cobrança</span>
                  <span className="font-semibold">
                    {format(new Date(user.subscriptionEndDate), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  </span>
                </div>
              )}
              {isTrial && (
                <button className="w-full mt-4 py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth">
                  Assinar Agora
                </button>
              )}
            </div>
          </div>

          {/* Downloads */}
          <div className="bg-dark-light rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FaDownload />
              Meus Downloads
            </h2>
            <div className="text-center py-8 text-gray-400">
              <FaDownload className="mx-auto mb-4 text-4xl opacity-50" />
              <p>Você ainda não baixou nenhum conteúdo.</p>
              <p className="text-sm mt-2">Baixe filmes e séries para assistir offline!</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


