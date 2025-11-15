'use client'

import Navbar from '@/components/Navbar'
import { useAuthStore } from '@/store/authStore'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FaShieldAlt, FaUser, FaLock, FaDatabase, FaEye, FaTrash } from 'react-icons/fa'

export default function PrivacyPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  return (
    <div className="min-h-screen bg-dark">
      {isAuthenticated && <Navbar />}
      
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Política de Privacidade</h1>
          <p className="text-gray-400">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaShieldAlt className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">1. Introdução</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              A Cione ("nós", "nosso" ou "empresa") respeita sua privacidade e está comprometida em proteger seus dados pessoais. 
              Esta Política de Privacidade explica como coletamos, usamos, armazenamos e protegemos suas informações pessoais, 
              em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaDatabase className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">2. Dados Coletados</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">2.1. Dados Fornecidos por Você:</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
                  <li>Nome completo</li>
                  <li>Endereço de e-mail</li>
                  <li>Dados de pagamento (processados por processadores de pagamento terceirizados)</li>
                  <li>Preferências de idioma e configurações</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">2.2. Dados Coletados Automaticamente:</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
                  <li>Endereço IP</li>
                  <li>Informações do dispositivo e navegador</li>
                  <li>Histórico de visualização</li>
                  <li>Cookies e tecnologias similares</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaEye className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">3. Como Usamos Seus Dados</h2>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Utilizamos seus dados pessoais para:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Fornecer e melhorar nossos serviços de streaming</li>
              <li>Processar pagamentos e gerenciar assinaturas</li>
              <li>Personalizar sua experiência de uso</li>
              <li>Enviar comunicações sobre o serviço (com seu consentimento)</li>
              <li>Cumprir obrigações legais e regulatórias</li>
              <li>Prevenir fraudes e garantir a segurança</li>
            </ul>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaLock className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">4. Segurança dos Dados</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acesso não autorizado, 
              alteração, divulgação ou destruição. Isso inclui criptografia SSL/TLS, armazenamento seguro e controles de acesso rigorosos.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaUser className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">5. Seus Direitos (LGPD)</h2>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Conforme a LGPD, você tem os seguintes direitos:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li><strong>Confirmação e Acesso:</strong> Saber se tratamos seus dados e acessá-los</li>
              <li><strong>Correção:</strong> Solicitar correção de dados incompletos ou desatualizados</li>
              <li><strong>Anonimização, Bloqueio ou Eliminação:</strong> Solicitar a remoção de dados desnecessários</li>
              <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
              <li><strong>Eliminação:</strong> Solicitar a exclusão de dados tratados com consentimento</li>
              <li><strong>Revogação do Consentimento:</strong> Retirar seu consentimento a qualquer momento</li>
              <li><strong>Informação sobre Compartilhamento:</strong> Saber com quem compartilhamos seus dados</li>
            </ul>
            <div className="mt-4 p-4 bg-dark rounded-lg">
              <p className="text-sm text-gray-400">
                Para exercer seus direitos, entre em contato conosco através do e-mail: 
                <a href="mailto:privacidade@cione.com" className="text-primary hover:underline ml-1">
                  privacidade@cione.com
                </a>
              </p>
            </div>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">6. Compartilhamento de Dados</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Não vendemos seus dados pessoais. Podemos compartilhar informações apenas com:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Processadores de pagamento (para processar transações)</li>
              <li>Prestadores de serviços (hospedagem, análise, etc.) sob contratos de proteção de dados</li>
              <li>Autoridades legais quando exigido por lei</li>
            </ul>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">7. Retenção de Dados</h2>
            <p className="text-gray-300 leading-relaxed">
              Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades descritas nesta política, 
              ou conforme exigido por lei. Após o término da retenção, os dados serão excluídos ou anonimizados.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">8. Cookies</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Utilizamos cookies para melhorar sua experiência. Você pode gerenciar suas preferências de cookies nas configurações do navegador 
              ou através das configurações da sua conta.
            </p>
            <p className="text-sm text-gray-400">
              Para mais informações, consulte nossa{' '}
              <a href="/cookie-policy" className="text-primary hover:underline">
                Política de Cookies
              </a>
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">9. Alterações nesta Política</h2>
            <p className="text-gray-300 leading-relaxed">
              Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre mudanças significativas 
              através do e-mail cadastrado ou por meio de aviso em nosso site.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">10. Contato</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Para questões sobre privacidade ou para exercer seus direitos, entre em contato:
            </p>
            <div className="space-y-2 text-gray-300">
              <p><strong>E-mail:</strong> privacidade@cione.com</p>
              <p><strong>Encarregado de Dados (DPO):</strong> dpo@cione.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}


