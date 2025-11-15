'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import Navbar from '@/components/Navbar'
import { FaDownload, FaTrash, FaEye, FaEdit, FaExclamationTriangle } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function DataManagementPage() {
  const router = useRouter()
  const { isAuthenticated, user, logout } = useAuthStore()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleDownloadData = () => {
    if (!user) return
    
    const userData = {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
      trialEndDate: user.trialEndDate,
      subscriptionEndDate: user.subscriptionEndDate,
      language: user.language,
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `meus-dados-cione-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDeleteAccount = async () => {
    setIsProcessing(true)
    // Simula processamento
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Remove dados do usuário
    logout()
    localStorage.clear()
    
    setIsProcessing(false)
    router.push('/')
  }

  if (!isAuthenticated || !user) return null

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Gerenciamento de Dados Pessoais</h1>
          <p className="text-gray-400">
            Conforme a LGPD, você tem controle total sobre seus dados pessoais
          </p>
        </div>

        <div className="space-y-6">
          {/* Visualizar Dados */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-dark-light rounded-lg p-6 border border-gray-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <FaEye className="text-primary" size={24} />
                <h2 className="text-2xl font-bold">Visualizar Meus Dados</h2>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">Nome:</span>
                <span className="font-semibold">{user.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">E-mail:</span>
                <span className="font-semibold">{user.email}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">ID da Conta:</span>
                <span className="font-semibold text-sm">{user.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">Plano:</span>
                <span className="font-semibold capitalize">{user.plan}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400">Idioma:</span>
                <span className="font-semibold">{user.language}</span>
              </div>
            </div>
          </motion.div>

          {/* Download de Dados */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-dark-light rounded-lg p-6 border border-gray-800"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaDownload className="text-primary" size={24} />
              <div>
                <h2 className="text-2xl font-bold">Exportar Meus Dados</h2>
                <p className="text-gray-400 text-sm">
                  Baixe uma cópia de todos os seus dados pessoais em formato JSON
                </p>
              </div>
            </div>
            <button
              onClick={handleDownloadData}
              className="px-6 py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth flex items-center gap-2"
            >
              <FaDownload />
              Baixar Meus Dados
            </button>
          </motion.div>

          {/* Excluir Conta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-red-500/10 border border-red-500/30 rounded-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-red-500" size={24} />
              <div>
                <h2 className="text-2xl font-bold text-red-400">Zona de Perigo</h2>
                <p className="text-gray-400 text-sm">
                  Ações irreversíveis que afetarão sua conta permanentemente
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-dark rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <FaTrash className="text-red-400" />
                  Excluir Minha Conta
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  Esta ação excluirá permanentemente sua conta e todos os dados associados. 
                  Esta ação não pode ser desfeita.
                </p>
                {!showDeleteConfirm ? (
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md font-semibold transition-smooth"
                  >
                    Excluir Conta
                  </button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-yellow-400 text-sm font-semibold">
                      ⚠️ Tem certeza? Esta ação é permanente e não pode ser desfeita.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={handleDeleteAccount}
                        disabled={isProcessing}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md font-semibold transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isProcessing ? 'Processando...' : 'Sim, Excluir Permanentemente'}
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md font-semibold transition-smooth"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Informações LGPD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-dark-light rounded-lg p-6 border border-gray-800"
          >
            <h2 className="text-xl font-bold mb-4">Seus Direitos sob a LGPD</h2>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>✓ Você tem o direito de acessar seus dados pessoais</li>
              <li>✓ Você pode solicitar correção de dados incorretos</li>
              <li>✓ Você pode solicitar exclusão de seus dados</li>
              <li>✓ Você pode solicitar portabilidade dos dados</li>
              <li>✓ Você pode revogar consentimento a qualquer momento</li>
            </ul>
            <p className="text-gray-400 text-sm mt-4">
              Para mais informações, consulte nossa{' '}
              <a href="/privacy" className="text-primary hover:underline">
                Política de Privacidade
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}


