'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGamepad, FaKey, FaDownload, FaCopy, FaCheck } from 'react-icons/fa'

interface Game {
  id: number
  title: string
  image: string
  description: string
  key?: string
}

const games: Game[] = [
  {
    id: 1,
    title: 'Cyberpunk 2077',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
    description: 'RPG de ação em mundo aberto ambientado em Night City',
  },
  {
    id: 2,
    title: 'The Witcher 3',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
    description: 'Aventura épica como Geralt de Rivia',
  },
  {
    id: 3,
    title: 'Elden Ring',
    image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400',
    description: 'RPG de ação em mundo aberto da FromSoftware',
  },
]

export default function GamesSection() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [copiedKey, setCopiedKey] = useState<number | null>(null)

  const generateKey = (gameId: number): string => {
    // Simula geração de chave
    return `CIONE-${gameId}-${Math.random().toString(36).substring(2, 10).toUpperCase()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
  }

  const handleGetKey = (game: Game) => {
    const key = generateKey(game.id)
    setSelectedGame({ ...game, key })
  }

  const copyKey = (key: string, gameId: number) => {
    navigator.clipboard.writeText(key)
    setCopiedKey(gameId)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <div className="mb-12 px-6">
      <div className="flex items-center gap-3 mb-4">
        <FaGamepad className="text-primary" size={24} />
        <h2 className="text-2xl font-bold">Jogos Disponíveis</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {games.map((game) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-dark-light rounded-lg overflow-hidden border border-gray-800 hover:border-primary transition-smooth"
          >
            <div className="relative aspect-video">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
            </div>
            
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{game.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{game.description}</p>
              
              {selectedGame?.id === game.id && selectedGame.key ? (
                <div className="space-y-3">
                  <div className="bg-dark p-3 rounded border border-primary/50">
                    <p className="text-xs text-gray-400 mb-1">Chave de Ativação:</p>
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-sm text-primary font-mono break-all">
                        {selectedGame.key}
                      </code>
                      <button
                        onClick={() => copyKey(selectedGame.key!, game.id)}
                        className="flex-shrink-0 p-2 bg-primary/20 hover:bg-primary/30 rounded transition-smooth"
                      >
                        {copiedKey === game.id ? (
                          <FaCheck className="text-green-400" />
                        ) : (
                          <FaCopy className="text-primary" />
                        )}
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm transition-smooth"
                  >
                    Fechar
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleGetKey(game)}
                  className="w-full px-4 py-2 bg-primary hover:bg-primary-light rounded font-semibold transition-smooth flex items-center justify-center gap-2"
                >
                  <FaKey />
                  Obter Chave
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


