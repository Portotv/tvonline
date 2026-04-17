import { Button } from "@/components/ui/button";
import { Check, Anchor, Waves, Shield, Zap, Users, Clock, Award, Headphones, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

/**
 * DESIGN PHILOSOPHY: Nautical Premium Dark
 * - Dark navy/blue background representing the ocean
 * - Golden/amber accents for luxury and trust
 * - Anchor motifs throughout for stability and security
 * - Modern, clean typography with strong hierarchy
 * - Smooth animations and transitions
 */

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Carlos Silva",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-1-perfil-Trz2nUUoCfwgWAdkPXiKqD.webp",
      text: "A qualidade de imagem é impecável! Assisto futebol ao vivo todos os dias e nunca mais tive travamento. Porto é realmente a melhor escolha.",
    },
    {
      name: "Fernanda Costa",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-2-perfil-CD2AFomYFXSwcC5wGTd5bQ.webp",
      text: "Uso em 3 dispositivos diferentes e funciona perfeitamente em todos! O suporte via WhatsApp é rápido e eficiente. Recomendo!",
    },
    {
      name: "Roberto Martins",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-3-perfil-K2PuKzJEvkTqmeX7SZ78xr.webp",
      text: "Melhor investimento que fiz! Catálogo completo, interface intuitiva e sem travamentos. Vale cada centavo investido.",
    },
    {
      name: "Juliana Oliveira",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-4-perfil-7bfqmWL276i5cX9dQDHuFe.webp",
      text: "Cancelei outras plataformas. Porto tem tudo que eu preciso: séries, filmes, esportes e a melhor qualidade. Muito satisfeita!",
    },
    {
      name: "Lucas Pereira",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-5-perfil-bAxzo44GR46Rh4e35MjU9e.webp",
      text: "Teste grátis foi excelente! Decidi assinar na mesma hora. A estabilidade é excepcional, nunca mais vou trocar.",
    },
    {
      name: "Marcelo Santos",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/cliente-1-perfil-Trz2nUUoCfwgWAdkPXiKqD.webp",
      text: "Ativação imediata, suporte responsivo e qualidade de cinema em casa. Porto superou todas as minhas expectativas!",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const whatsappLink = "https://wa.me/5511925302025?text=Olá! Quero ativar meu acesso à Porto IPTV!";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-amber-500/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Anchor className="w-8 h-8 text-amber-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
              Porto
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#beneficios" className="text-gray-300 hover:text-amber-400 transition">
              Benefícios
            </a>
            <a href="#diferencial" className="text-gray-300 hover:text-amber-400 transition">
              Diferenciais
            </a>
            <a href="#planos" className="text-gray-300 hover:text-amber-400 transition">
              Planos
            </a>
            <a href="#faq" className="text-gray-300 hover:text-amber-400 transition">
              FAQ
            </a>
            <a href="#depoimentos" className="text-gray-300 hover:text-amber-400 transition">
              Depoimentos
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <path d="M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z" fill="url(#gradient)" />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#f59e0b", stopOpacity: 0.1 }} />
                <stop offset="100%" style={{ stopColor: "#1e3a8a", stopOpacity: 0.1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
                <span className="text-amber-400 text-sm font-semibold">⚓ Atualizado em 2026</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Porto: Onde o seu <span className="bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">entretenimento</span> ancora.
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                A plataforma definitiva para quem busca estabilidade real, imagem em alta definição e uma grade completa. Sem travamentos, sem complicações.
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-4 px-8 rounded-lg transition-all text-lg">
                  ⚓ QUERO ANCORAR AGORA
                </Button>
              </a>
              <p className="text-gray-400 text-sm mt-4">✓ Ativação imediata e teste grátis disponível</p>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/porto-smarttv-hero-MfzGq84yu2QpwBW35wwkTh.webp"
                alt="Smart TV com Porto IPTV"
                className="w-full rounded-2xl shadow-2xl shadow-amber-500/20 border border-amber-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl">
              <Waves className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Estabilidade que navega com você.</h3>
              <p className="text-gray-300">
                Nossa tecnologia de servidores inteligentes garante que o sinal seja fluido, independente de onde você esteja assistindo. Do smartphone à Smart TV, sua diversão não para.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl">
              <Zap className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Milhares de canais, um só destino.</h3>
              <p className="text-gray-300">
                Esportes ao vivo, lançamentos do cinema e as séries mais premiadas do mundo. Tudo organizado em uma interface intuitiva feita para você não perder tempo procurando.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl">
              <Shield className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Suporte em Porto Seguro.</h3>
              <p className="text-gray-300">
                Diferente de serviços amadores, na Porto você tem suporte humano e especializado. Estamos prontos para garantir que sua única preocupação seja escolher o que assistir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Differential Section */}
      <section id="diferencial" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Chega de ficar à deriva com sinais instáveis.</h2>
              <p className="text-xl text-gray-300 mb-8">
                Em 2026, você não compra apenas uma lista de canais; você investe em uma experiência. A Porto utiliza compressão de dados de última geração para entregar imagem 4K mesmo em conexões oscilantes. Se o mundo trava, a Porto continua navegando.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">Compressão 4K de última geração</span>
                </div>
                <div className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">Funciona em conexões lentas</span>
                </div>
                <div className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">Sem travamentos em horários de pico</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663028989589/HggvjL9xCBBuUSjbzaPWpo/porto-wave-tech-dY68GaJoD55WgRP75QNovK.webp"
                alt="Padrão de ondas - Tecnologia Porto"
                className="w-full rounded-2xl shadow-2xl shadow-amber-500/20 border border-amber-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Badges Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-blue-950/30 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Badge 1 */}
            <div className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-xl text-center hover:border-amber-500/60 transition-all">
              <div className="flex justify-center mb-3">
                <Users className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-amber-400 mb-1">10.000+</p>
              <p className="text-sm text-gray-300">Clientes Satisfeitos</p>
            </div>

            {/* Badge 2 */}
            <div className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-xl text-center hover:border-amber-500/60 transition-all">
              <div className="flex justify-center mb-3">
                <Award className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-amber-400 mb-1">99%</p>
              <p className="text-sm text-gray-300">Uptime Garantido</p>
            </div>

            {/* Badge 3 */}
            <div className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-xl text-center hover:border-amber-500/60 transition-all">
              <div className="flex justify-center mb-3">
                <Clock className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-amber-400 mb-1">24/7</p>
              <p className="text-sm text-gray-300">Suporte Ativo</p>
            </div>

            {/* Badge 4 */}
            <div className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-xl text-center hover:border-amber-500/60 transition-all">
              <div className="flex justify-center mb-3">
                <Headphones className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-amber-400 mb-1">WhatsApp</p>
              <p className="text-sm text-gray-300">Suporte Rápido</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planos" className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Escolha o melhor plano para sua jornada.</h2>
            <p className="text-xl text-gray-300">Todos os planos incluem teste grátis</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Plan 1 */}
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl">
              <h3 className="text-2xl font-bold mb-2">Plano Mensal</h3>
              <p className="text-gray-400 mb-6">Experimente a liberdade da Porto sem fidelidade.</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">R$ 29</span>
                <span className="text-gray-400">/mês</span>
              </div>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg transition-all">
                  ⚓ GARANTIR MEU ACESSO
                </Button>
              </a>
            </div>

            {/* Plan 2 - Recommended */}
            <div className="p-8 bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-400 rounded-2xl relative ring-2 ring-amber-500/50">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full text-sm font-bold">
                ⭐ RECOMENDADO
              </div>
              <h3 className="text-2xl font-bold mb-2">Plano Anual</h3>
              <p className="text-gray-300 mb-6">Garanta seu porto seguro por um ano inteiro com o melhor custo-benefício.</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">R$ 249</span>
                <span className="text-gray-400">/ano</span>
                <p className="text-sm text-amber-300 mt-2">Economize R$ 99 comparado ao mensal!</p>
              </div>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-3 rounded-lg transition-all">
                  ⚓ GARANTIR MEU ACESSO
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Carousel */}
      <section id="depoimentos" className="py-20 px-4 bg-gradient-to-b from-transparent to-blue-950/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">O que nossos clientes dizem</h2>
            <p className="text-xl text-gray-300">Milhares de pessoas já estão aproveitando a melhor experiência de streaming</p>
          </div>

          {/* Desktop Grid View */}
          <div className="hidden lg:grid grid-cols-3 gap-8 mb-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl hover:border-amber-500/50 transition-all hover:shadow-xl hover:shadow-amber-500/10">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-amber-400 text-sm">★★★★★</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet Carousel View */}
          <div className="lg:hidden relative">
            <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h4 className="font-bold text-lg">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-amber-400 text-sm">★★★★★</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg">"{testimonials[currentTestimonial].text}"</p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-full hover:bg-amber-500/20 transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-amber-400" />
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentTestimonial ? "bg-amber-400 w-8" : "bg-amber-400/30"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-full hover:bg-amber-500/20 transition-all"
              >
                <ChevronRight className="w-6 h-6 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-xl text-gray-300">Tudo que você precisa saber sobre a Porto</p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Preciso de aparelhos caros?",
                answer: "Não. A Porto é compatível com Smart TVs, celulares, tablets e computadores. Qualquer dispositivo moderno com conexão à internet funciona perfeitamente.",
              },
              {
                question: "Como recebo meu acesso?",
                answer: "O envio é automático e imediato após a confirmação no nosso sistema. Você receberá suas credenciais por email e WhatsApp, podendo começar a usar em minutos.",
              },
              {
                question: "O sinal trava em dias de grandes jogos?",
                answer: "Nossa rede foi desenhada para aguentar picos de tráfego, garantindo que você não perca nenhum lance. Temos servidores dedicados para eventos de alta demanda.",
              },
              {
                question: "Posso cancelar a qualquer momento?",
                answer: "Sim! Você pode cancelar sua assinatura a qualquer momento sem multas ou taxas adicionais. Não há contratos de fidelidade obrigatória.",
              },
              {
                question: "Qual é a qualidade máxima de streaming?",
                answer: "Oferecemos streaming em 4K Ultra HD com suporte a HDR. A qualidade se adapta automaticamente à sua conexão de internet.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border border-amber-500/20 rounded-lg overflow-hidden bg-slate-800/30 hover:border-amber-500/50 transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
                >
                  <h3 className="text-lg font-bold text-left">{item.question}</h3>
                  <span className={`text-amber-400 transition-transform ${expandedFaq === index ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 text-gray-300 border-t border-amber-500/10">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-slate-950/50 border-t border-amber-500/10">
        <div className="container mx-auto max-w-6xl">
          <div className="border-t border-amber-500/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">Porto © 2026 – O seu entretenimento no lugar certo.</p>
              <p className="text-gray-500 text-xs">Uso recomendado para conexões estáveis de internet.</p>
            </div>
          </div>
          <div className="text-center mt-8 pt-8 border-t border-amber-500/20">
            <p className="text-gray-400 text-sm">Junte-se a milhares de clientes satisfeitos. <a href="#depoimentos" className="text-amber-400 hover:text-amber-300 transition">Veja mais depoimentos →</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
