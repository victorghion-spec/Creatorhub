export interface Content {
  id: number
  title: string
  description?: string
  image: string
  type: 'movie' | 'series'
  year?: number
  duration?: number
  rating?: number
  genres?: string[]
}

export interface Game {
  id: number
  title: string
  description: string
  image: string
  key?: string
}

export interface Download {
  id: number
  contentId: number
  title: string
  type: 'movie' | 'series'
  progress: number
  status: 'downloading' | 'completed' | 'failed'
  downloadedAt?: string
}

export interface ContentRequest {
  id: number
  type: 'movie' | 'series'
  title: string
  description?: string
  status: 'pending' | 'approved' | 'rejected'
  requestedAt: string
  requestedBy: string
}


