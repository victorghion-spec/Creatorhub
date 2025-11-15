'use client'

import Navbar from '@/components/Navbar'
import { useAuthStore } from '@/store/authStore'
import { FaFileContract, FaExclamationTriangle } from 'react-icons/fa'

export default function TermsPage() {
  const { isAuthenticated } = useAuthStore()

  return (
    <div className="min-h-screen bg-dark">
      {isAuthenticated && <Navbar />}
      
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Termos de Uso</h1>
          <p className="text-gray-400">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaFileContract className="text-primary" size={24} />
              <h2 className="text-2xl font-bold">1. Aceitação dos Termos</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Ao acessar e usar o serviço Cione, você concorda em cumprir e estar vinculado a estes Termos de Uso. 
              Se você não concorda com qualquer parte destes termos, não deve usar nosso serviço.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">2. Descrição do Serviço</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              O Cione é uma plataforma de streaming que oferece acesso a filmes, séries e jogos mediante assinatura mensal. 
              O serviço inclui:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Acesso a catálogo de conteúdo</li>
              <li>Download offline de conteúdo</li>
              <li>Chaves de ativação para jogos</li>
              <li>Múltiplos idiomas e legendas</li>
            </ul>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">3. Assinatura e Pagamento</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">3.1. Período de Teste:</h3>
                <p className="text-gray-300">
                  Oferecemos um período de teste gratuito de 30 dias. Após o término, será necessário assinar para continuar usando o serviço.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3.2. Assinatura:</h3>
                <p className="text-gray-300">
                  A assinatura custa R$ 10,00 por mês e é renovada automaticamente. Você pode cancelar a qualquer momento.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3.3. Reembolso:</h3>
                <p className="text-gray-300">
                  Reembolsos são processados conforme nossa política de reembolso, disponível mediante solicitação.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-yellow-500" size={24} />
              <h2 className="text-2xl font-bold">4. Uso Aceitável</h2>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Você concorda em NÃO:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Compartilhar sua conta com terceiros</li>
              <li>Reproduzir, distribuir ou transmitir conteúdo sem autorização</li>
              <li>Usar o serviço para fins ilegais</li>
              <li>Tentar acessar áreas restritas do sistema</li>
              <li>Interferir no funcionamento do serviço</li>
              <li>Usar bots ou scripts automatizados</li>
            </ul>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">5. Propriedade Intelectual</h2>
            <p className="text-gray-300 leading-relaxed">
              Todo o conteúdo disponível no Cione, incluindo filmes, séries, jogos, textos, gráficos, logos e software, 
              é propriedade da Cione ou de seus licenciadores e está protegido por leis de direitos autorais e propriedade intelectual.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">6. Limitação de Responsabilidade</h2>
            <p className="text-gray-300 leading-relaxed">
              O Cione não se responsabiliza por interrupções no serviço, perda de dados ou danos indiretos. 
              Nosso serviço é fornecido "como está" e não garantimos disponibilidade ininterrupta.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">7. Cancelamento</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Você pode cancelar sua assinatura a qualquer momento através das configurações da conta. 
              O cancelamento entrará em vigor no final do período de cobrança atual.
            </p>
            <p className="text-gray-300">
              Reservamo-nos o direito de suspender ou encerrar contas que violem estes termos.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">8. Alterações nos Termos</h2>
            <p className="text-gray-300 leading-relaxed">
              Podemos modificar estes termos a qualquer momento. Alterações significativas serão notificadas por e-mail 
              ou através de aviso em nosso site. O uso continuado do serviço após as alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">9. Lei Aplicável</h2>
            <p className="text-gray-300 leading-relaxed">
              Estes termos são regidos pelas leis brasileiras. Qualquer disputa será resolvida nos tribunais competentes do Brasil.
            </p>
          </section>

          <section className="bg-dark-light rounded-lg p-6 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">10. Contato</h2>
            <p className="text-gray-300 leading-relaxed">
              Para questões sobre estes termos, entre em contato: <a href="mailto:suporte@cione.com" className="text-primary hover:underline">suporte@cione.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}


