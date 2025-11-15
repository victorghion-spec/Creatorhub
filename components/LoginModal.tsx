'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import { FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
})

type LoginFormData = z.infer<typeof loginSchema>
type RegisterFormData = z.infer<typeof registerSchema>

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  isSignUp: boolean
  onToggleMode: () => void
}

export default function LoginModal({ isOpen, onClose, isSignUp, onToggleMode }: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { login, register } = useAuthStore()
  const router = useRouter()

  const {
    register: registerForm,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormData | RegisterFormData>({
    resolver: zodResolver(isSignUp ? registerSchema : loginSchema),
  })

  const onSubmit = async (data: any) => {
    setIsLoading(true)
    setError('')

    try {
      if (isSignUp) {
        const success = await register(data.email, data.password, data.name)
        if (success) {
          router.push('/browse')
          onClose()
        } else {
          setError('Erro ao criar conta. Tente novamente.')
        }
      } else {
        const success = await login(data.email, data.password)
        if (success) {
          router.push('/browse')
          onClose()
        } else {
          setError('Email ou senha incorretos.')
        }
      }
    } catch (err) {
      setError('Ocorreu um erro. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    reset()
    setError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-dark-light rounded-lg p-8 w-full max-w-md border border-gray-800"
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-smooth"
          >
            <FaTimes size={20} />
          </button>

          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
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
              <span className="text-2xl font-bold">Cione</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">
              {isSignUp ? 'Criar Conta' : 'Entrar'}
            </h2>
            <p className="text-gray-400">
              {isSignUp
                ? 'Comece seu teste grátis de 30 dias'
                : 'Bem-vindo de volta!'}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium mb-2">Nome</label>
                <input
                  {...registerForm('name')}
                  type="text"
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                  placeholder="Seu nome"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                {...registerForm('email')}
                type="email"
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <div className="relative">
                <input
                  {...registerForm('password')}
                  type={showPassword ? 'text' : 'password'}
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-smooth"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-medium mb-2">Confirmar Senha</label>
                <input
                  {...registerForm('confirmPassword')}
                  type={showPassword ? 'text' : 'password'}
                  className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                  placeholder="••••••••"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Carregando...' : isSignUp ? 'Criar Conta' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={onToggleMode}
              className="text-gray-400 hover:text-white transition-smooth text-sm"
            >
              {isSignUp
                ? 'Já tem uma conta? Entrar'
                : 'Não tem uma conta? Criar conta'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

