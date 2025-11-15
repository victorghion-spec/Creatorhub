'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaPlay, FaDownload, FaInfoCircle } from 'react-icons/fa'
import { useRouter } from 'next/navigation'

interface Content {
  id: number
  title: string
  image: string
  type: 'movie' | 'series'
  year?: number
}

const mockContent: Record<string, Content[]> = {
  continue: [
    { id: 1, title: 'Stranger Things', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', type: 'series', year: 2016 },
    { id: 2, title: 'The Witcher', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400', type: 'series', year: 2019 },
    { id: 3, title: 'Dune', image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400', type: 'movie', year: 2021 },
  ],
  trending: [
    { id: 4, title: 'Oppenheimer', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400', type: 'movie', year: 2023 },
    { id: 5, title: 'Barbie', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400', type: 'movie', year: 2023 },
    { id: 6, title: 'The Last of Us', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400', type: 'series', year: 2023 },
  ],
  movies: [
    { id: 7, title: 'Inception', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400', type: 'movie', year: 2010 },
    { id: 8, title: 'Interstellar', image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400', type: 'movie', year: 2014 },
    { id: 9, title: 'The Matrix', image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400', type: 'movie', year: 1999 },
  ],
  series: [
    { id: 10, title: 'Breaking Bad', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', type: 'series', year: 2008 },
    { id: 11, title: 'Game of Thrones', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400', type: 'series', year: 2011 },
    { id: 12, title: 'The Crown', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400', type: 'series', year: 2016 },
  ],
  recommended: [
    { id: 13, title: 'Dark', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400', type: 'series', year: 2017 },
    { id: 14, title: 'Blade Runner 2049', image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400', type: 'movie', year: 2017 },
    { id: 15, title: 'Westworld', image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400', type: 'series', year: 2016 },
  ],
  new: [
    { id: 16, title: 'Loki', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', type: 'series', year: 2021 },
    { id: 17, title: 'Dune: Part Two', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400', type: 'movie', year: 2024 },
    { id: 18, title: 'The Mandalorian', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400', type: 'series', year: 2019 },
  ],
}

interface ContentRowProps {
  title: string
  category: string
}

export default function ContentRow({ title, category }: ContentRowProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const content = mockContent[category] || []

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="mb-8 px-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="relative group">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-r from-dark to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center"
        >
          <FaChevronLeft size={24} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {content.map((item) => (
            <motion.div
              key={item.id}
              className="flex-shrink-0 w-48 relative group/item"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-video rounded-md overflow-hidden bg-dark-light">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-smooth" />
                
                {hoveredId === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-3 space-y-2"
                  >
                    <div className="flex gap-2">
                      <button
                        onClick={() => router.push(`/watch/${item.type}/${item.id}`)}
                        className="flex-1 px-3 py-1.5 bg-white text-dark rounded text-sm font-semibold hover:bg-gray-200 transition-smooth flex items-center justify-center gap-1"
                      >
                        <FaPlay size={10} />
                        Assistir
                      </button>
                      <button className="px-3 py-1.5 bg-gray-600/70 text-white rounded hover:bg-gray-600 transition-smooth">
                        <FaDownload size={12} />
                      </button>
                      <button className="px-3 py-1.5 bg-gray-600/70 text-white rounded hover:bg-gray-600 transition-smooth">
                        <FaInfoCircle size={12} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-300 truncate">{item.title}</p>
                    {item.year && <p className="text-xs text-gray-400">{item.year}</p>}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-l from-dark to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}


