import { create } from 'zustand'
import Cookies from 'js-cookie'

export interface User {
  id: string
  email: string
  name: string
  plan: 'trial' | 'active' | 'expired'
  trialEndDate?: string
  subscriptionEndDate?: string
  language: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  updateUser: (user: Partial<User>) => void
  checkTrialStatus: () => void
  isTrialExpired: () => boolean
}

export const useAuthStore = create<AuthState>((set, get) => {
  // Load user from cookies on initialization
  const loadUser = () => {
    if (typeof window !== 'undefined') {
      const userCookie = Cookies.get('user')
      if (userCookie) {
        try {
          const user = JSON.parse(userCookie)
          return user
        } catch (e) {
          return null
        }
      }
    }
    return null
  }

  const user = loadUser()

  return {
    user,
    isAuthenticated: !!user,
    
    login: async (email: string, password: string) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In a real app, this would be an API call
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        plan: 'trial',
        trialEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        language: 'pt-BR',
      }
      
      Cookies.set('user', JSON.stringify(mockUser), { expires: 365 })
      set({ user: mockUser, isAuthenticated: true })
      return true
    },
    
    register: async (email: string, password: string, name: string) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser: User = {
        id: Date.now().toString(),
        email,
        name,
        plan: 'trial',
        trialEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        language: 'pt-BR',
      }
      
      Cookies.set('user', JSON.stringify(mockUser), { expires: 365 })
      set({ user: mockUser, isAuthenticated: true })
      return true
    },
    
    logout: () => {
      Cookies.remove('user')
      set({ user: null, isAuthenticated: false })
    },
    
    updateUser: (updates: Partial<User>) => {
      const currentUser = get().user
      if (currentUser) {
        const updatedUser = { ...currentUser, ...updates }
        Cookies.set('user', JSON.stringify(updatedUser), { expires: 365 })
        set({ user: updatedUser })
      }
    },
    
    checkTrialStatus: () => {
      const currentUser = get().user
      if (currentUser?.trialEndDate) {
        const trialEnd = new Date(currentUser.trialEndDate)
        const now = new Date()
        if (now > trialEnd && currentUser.plan === 'trial') {
          get().updateUser({ plan: 'expired' })
        }
      }
    },
    
    isTrialExpired: () => {
      const currentUser = get().user
      if (!currentUser) return false
      if (currentUser.plan === 'expired') return true
      if (currentUser.plan === 'trial' && currentUser.trialEndDate) {
        const trialEnd = new Date(currentUser.trialEndDate)
        const now = new Date()
        return now > trialEnd
      }
      return false
    },
  }
})

