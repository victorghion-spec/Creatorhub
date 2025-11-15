'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaInfoCircle, FaPlus } from 'react-icons/fa'
import { useRouter } from 'next/navigation'

const featuredContent = [
  {
    id: 1,
    title: 'Stranger Things',
    description: 'Quando um garoto desaparece, uma pequena cidade descobre um mistério envolvendo experimentos secretos, forças sobrenaturais e uma garota estranha.',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920',
    type: 'series',
  },
  {
    id: 2,
    title: 'The Witcher',
    description: 'Geralt de Rivia, um caçador de monstros mutado, luta para encontrar seu lugar em um mundo onde as pessoas frequentemente são mais perversas que as bestas.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920',
    type: 'series',
  },
  {
    id: 3,
    title: 'Dune',
    description: 'Paul Atreides lidera uma rebelião para restaurar o legado de sua família no planeta deserto Arrakis.',
    image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920',
    type: 'movie',
  },
]

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredContent.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const current = featuredContent[currentIndex]

  return (
    <div className="relative h-[80vh] overflow-hidden">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${current.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">{current.title}</h1>
            <p className="text-lg md:text-xl mb-6 text-gray-300 line-clamp-3">
              {current.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => router.push(`/watch/${current.type}/${current.id}`)}
                className="px-8 py-3 bg-white text-dark rounded-md font-semibold hover:bg-gray-200 transition-smooth flex items-center gap-2"
              >
                <FaPlay />
                Assistir
              </button>
              <button className="px-8 py-3 bg-gray-600/70 text-white rounded-md font-semibold hover:bg-gray-600 transition-smooth flex items-center gap-2">
                <FaInfoCircle />
                Mais Informações
              </button>
              <button className="px-4 py-3 bg-gray-600/70 text-white rounded-md font-semibold hover:bg-gray-600 transition-smooth">
                <FaPlus />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {featuredContent.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-smooth ${
              index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  )
}


