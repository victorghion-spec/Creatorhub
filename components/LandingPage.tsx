'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import LoginModal from './LoginModal'
import { FaPlay, FaCheck } from 'react-icons/fa'

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-dark to-transparent">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Cione Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  if (target.parentElement) {
                    target.parentElement.innerHTML = '<span class="text-2xl font-bold text-white">C</span>'
                  }
                }}
              />
            </div>
            <span className="text-2xl font-bold text-white">Cione</span>
          </div>
          <button
            onClick={() => {
              setIsSignUp(false)
              setShowLogin(true)
            }}
            className="px-6 py-2 bg-primary hover:bg-primary-light rounded-md transition-smooth font-medium"
          >
            Entrar
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920')] bg-cover bg-center opacity-30" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Filmes, Séries e Jogos
            <br />
            <span className="text-primary">Ilimitados</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Assista onde quiser. Cancele quando quiser.
            <br />
            Teste grátis por 30 dias!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => {
                setIsSignUp(true)
                setShowLogin(true)
              }}
              className="px-8 py-4 bg-primary hover:bg-primary-light rounded-md text-lg font-semibold flex items-center gap-2 transition-smooth"
            >
              <FaPlay className="text-sm" />
              Começar Agora
            </button>
            <button
              onClick={() => {
                setIsSignUp(false)
                setShowLogin(true)
              }}
              className="px-8 py-4 bg-dark-light hover:bg-dark-lighter rounded-md text-lg font-semibold border border-gray-700 transition-smooth"
            >
              Já tem uma conta? Entrar
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Por que escolher o Cione?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Apenas R$ 10,00/mês',
                description: 'Acesso completo a todo o catálogo por um preço acessível',
                icon: '💰',
              },
              {
                title: '30 Dias Grátis',
                description: 'Teste todos os recursos sem compromisso',
                icon: '🎁',
              },
              {
                title: 'Jogos com Chaves',
                description: 'Receba chaves de ativação para seus jogos favoritos',
                icon: '🎮',
              },
              {
                title: 'Download Offline',
                description: 'Baixe filmes e séries para assistir sem internet',
                icon: '⬇️',
              },
              {
                title: 'Múltiplos Idiomas',
                description: 'Assista no idioma que preferir com legendas',
                icon: '🌍',
              },
              {
                title: 'Solicite Conteúdo',
                description: 'Peça para adicionarmos seus filmes e séries favoritos',
                icon: '📝',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-dark-light p-6 rounded-lg border border-gray-800 hover:border-primary transition-smooth"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-dark-lighter">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Um plano. Tudo incluído.</h2>
          <p className="text-xl text-gray-400 mb-12">
            Acesso completo por apenas R$ 10,00 por mês
          </p>
          <div className="bg-dark-light border-2 border-primary rounded-lg p-8 max-w-md mx-auto">
            <div className="text-5xl font-bold mb-2">R$ 10<span className="text-2xl">/mês</span></div>
            <ul className="text-left space-y-3 mt-6">
              {[
                'Acesso a todos os filmes e séries',
                'Catálogo completo de jogos',
                'Chaves de ativação para PC',
                'Download offline ilimitado',
                'Múltiplos idiomas e legendas',
                'Qualidade HD e 4K',
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <FaCheck className="text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setIsSignUp(true)
                setShowLogin(true)
              }}
              className="w-full mt-8 px-6 py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth"
            >
              Começar Teste Grátis
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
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
              <span className="text-xl font-bold">Cione</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-gray-400 text-sm">
                © 2024 Cione. Todos os direitos reservados.
              </p>
              <div className="flex gap-4 text-sm">
                <a href="/privacy" className="text-gray-400 hover:text-primary transition-smooth">
                  Privacidade
                </a>
                <span className="text-gray-600">•</span>
                <a href="/terms" className="text-gray-400 hover:text-primary transition-smooth">
                  Termos de Uso
                </a>
                <span className="text-gray-600">•</span>
                <a href="/data-management" className="text-gray-400 hover:text-primary transition-smooth">
                  LGPD
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {showLogin && (
        <LoginModal
          isOpen={showLogin}
          onClose={() => setShowLogin(false)}
          isSignUp={isSignUp}
          onToggleMode={() => setIsSignUp(!isSignUp)}
        />
      )}
    </div>
  )
}

