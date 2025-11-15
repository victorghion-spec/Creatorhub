'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { FaSearch, FaBell, FaCaretDown, FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const { user, logout } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const getTrialDaysLeft = () => {
    if (!user?.trialEndDate) return 0
    const end = new Date(user.trialEndDate)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  const daysLeft = getTrialDaysLeft()

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-smooth ${
        isScrolled ? 'bg-dark' : 'bg-gradient-to-b from-dark to-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => router.push('/browse')}
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Cione Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  if (target.parentElement) {
                    target.parentElement.innerHTML = '<span class="text-xl font-bold text-white">C</span>'
                  }
                }}
              />
            </div>
            <span className="text-xl font-bold text-white">Cione</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => router.push('/browse')}
              className="text-white hover:text-primary transition-smooth"
            >
              Início
            </button>
            <button
              onClick={() => router.push('/browse?category=movies')}
              className="text-gray-300 hover:text-white transition-smooth"
            >
              Filmes
            </button>
            <button
              onClick={() => router.push('/browse?category=series')}
              className="text-gray-300 hover:text-white transition-smooth"
            >
              Séries
            </button>
            <button
              onClick={() => router.push('/browse?category=games')}
              className="text-gray-300 hover:text-white transition-smooth"
            >
              Jogos
            </button>
            <button
              onClick={() => router.push('/requests')}
              className="text-gray-300 hover:text-white transition-smooth"
            >
              Solicitar Conteúdo
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="text-gray-300 hover:text-white transition-smooth"
          >
            <FaSearch size={20} />
          </button>

          {user?.plan === 'trial' && daysLeft > 0 && (
            <div className="hidden md:block px-3 py-1 bg-primary/20 border border-primary rounded-md text-sm">
              {daysLeft} dias de teste restantes
            </div>
          )}

          <button className="text-gray-300 hover:text-white transition-smooth">
            <FaBell size={20} />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-smooth"
            >
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-sm font-semibold">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <FaCaretDown />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-48 bg-dark-light border border-gray-800 rounded-lg shadow-xl overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-800">
                    <p className="font-semibold">{user?.name}</p>
                    <p className="text-sm text-gray-400">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      router.push('/profile')
                      setShowProfileMenu(false)
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-dark transition-smooth flex items-center gap-3"
                  >
                    <FaUser size={14} />
                    Perfil
                  </button>
                  <button
                    onClick={() => {
                      router.push('/settings')
                      setShowProfileMenu(false)
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-dark transition-smooth flex items-center gap-3"
                  >
                    <FaCog size={14} />
                    Configurações
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left hover:bg-dark transition-smooth flex items-center gap-3 text-red-400"
                  >
                    <FaSignOutAlt size={14} />
                    Sair
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-gray-800 bg-dark"
          >
            <div className="container mx-auto px-6 py-4">
              <input
                type="text"
                placeholder="Buscar filmes, séries, jogos..."
                className="w-full px-4 py-3 bg-dark-light border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

