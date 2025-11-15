'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/store/authStore'
import { FaCreditCard, FaLock, FaCheck, FaTimes } from 'react-icons/fa'

const cardSchema = z.object({
  cardNumber: z.string().min(16, 'Número do cartão inválido').max(19),
  cardName: z.string().min(3, 'Nome inválido'),
  expiryMonth: z.string().regex(/^(0[1-9]|1[0-2])$/, 'Mês inválido'),
  expiryYear: z.string().regex(/^\d{2}$/, 'Ano inválido'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV inválido'),
})

type CardFormData = z.infer<typeof cardSchema>

interface SubscriptionModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SubscriptionModal({ isOpen, onClose }: SubscriptionModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const { updateUser } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
  })

  const cardNumber = watch('cardNumber')

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const onSubmit = async (data: CardFormData) => {
    setIsProcessing(true)
    
    // Simula processamento do pagamento
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Atualiza o usuário para assinatura ativa
    const subscriptionEndDate = new Date()
    subscriptionEndDate.setMonth(subscriptionEndDate.getMonth() + 1)
    
    updateUser({
      plan: 'active',
      subscriptionEndDate: subscriptionEndDate.toISOString(),
    })
    
    setIsProcessing(false)
    setIsSuccess(true)
    
    setTimeout(() => {
      onClose()
      setIsSuccess(false)
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-dark-light rounded-lg p-8 w-full max-w-md border border-gray-800"
        >
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheck className="text-green-500" size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Assinatura Ativada!</h2>
              <p className="text-gray-400">
                Sua assinatura foi processada com sucesso. Aproveite!
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Assinar Cione</h2>
                  <p className="text-gray-400 text-sm">
                    Seu período de teste expirou. Assine para continuar assistindo.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-smooth"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Plano Premium</p>
                    <p className="text-sm text-gray-400">Acesso completo a todo conteúdo</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">R$ 10<span className="text-sm">/mês</span></p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Número do Cartão
                  </label>
                  <div className="relative">
                    <input
                      {...register('cardNumber')}
                      type="text"
                      maxLength={19}
                      placeholder="0000 0000 0000 0000"
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth pr-12"
                      onChange={(e) => {
                        e.target.value = formatCardNumber(e.target.value)
                      }}
                    />
                    <FaCreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                  {errors.cardNumber && (
                    <p className="text-red-500 text-sm mt-1">{errors.cardNumber.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nome no Cartão
                  </label>
                  <input
                    {...register('cardName')}
                    type="text"
                    placeholder="NOME COMPLETO"
                    className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth uppercase"
                  />
                  {errors.cardName && (
                    <p className="text-red-500 text-sm mt-1">{errors.cardName.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-2">Mês</label>
                    <input
                      {...register('expiryMonth')}
                      type="text"
                      placeholder="MM"
                      maxLength={2}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                    />
                    {errors.expiryMonth && (
                      <p className="text-red-500 text-sm mt-1">{errors.expiryMonth.message}</p>
                    )}
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-2">Ano</label>
                    <input
                      {...register('expiryYear')}
                      type="text"
                      placeholder="AA"
                      maxLength={2}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                    />
                    {errors.expiryYear && (
                      <p className="text-red-500 text-sm mt-1">{errors.expiryYear.message}</p>
                    )}
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-2">CVV</label>
                    <input
                      {...register('cvv')}
                      type="text"
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-md focus:outline-none focus:border-primary transition-smooth"
                    />
                    {errors.cvv && (
                      <p className="text-red-500 text-sm mt-1">{errors.cvv.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400 pt-2">
                  <FaLock size={14} />
                  <span>Seus dados estão seguros e criptografados</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 bg-primary hover:bg-primary-light rounded-md font-semibold transition-smooth disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <FaCreditCard />
                      Assinar por R$ 10,00/mês
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-gray-500">
                  Ao assinar, você concorda com nossos Termos de Uso e Política de Privacidade.
                  A assinatura será renovada automaticamente.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}


