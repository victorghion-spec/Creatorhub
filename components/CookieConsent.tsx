'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCookie, FaTimes } from 'react-icons/fa'
import Link from 'next/link'

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowConsent(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    localStorage.setItem('cookie-consent-date', new Date().toISOString())
    setShowConsent(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    localStorage.setItem('cookie-consent-date', new Date().toISOString())
    setShowConsent(false)
  }

  if (!showConsent) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-dark-light border-t border-gray-800 p-6 shadow-2xl"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaCookie className="text-primary" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">
                  Utilizamos Cookies
                </h3>
                <p className="text-gray-400 text-sm mb-2">
                  Este site utiliza cookies para melhorar sua experiência, analisar o tráfego do site e personalizar conteúdo. 
                  Ao continuar navegando, você concorda com nossa{' '}
                  <Link href="/privacy" className="text-primary hover:underline">
                    Política de Privacidade
                  </Link>
                  {' '}e{' '}
                  <Link href="/terms" className="text-primary hover:underline">
                    Termos de Uso
                  </Link>
                  .
                </p>
                <p className="text-xs text-gray-500">
                  Conforme a LGPD (Lei Geral de Proteção de Dados), você tem o direito de gerenciar suas preferências de cookies a qualquer momento.
                </p>
              </div>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={handleReject}
                className="px-4 py-2 border border-gray-700 hover:border-gray-600 rounded-md transition-smooth text-sm"
              >
                Rejeitar
              </button>
              <button
                onClick={handleAccept}
                className="px-6 py-2 bg-primary hover:bg-primary-light rounded-md transition-smooth text-sm font-semibold"
              >
                Aceitar
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}


