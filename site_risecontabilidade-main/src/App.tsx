import { motion } from 'motion/react';
import { 
  Building2, 
  Calculator, 
  FileText, 
  Briefcase, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  ChevronRight,
  Award,
  Scale,
  Zap,
  BarChart3
} from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const services = [
    {
      title: 'Abertura e Regularização',
      description: 'Cuidamos de toda a burocracia para abrir ou regularizar sua empresa com agilidade e segurança.',
      icon: <Building2 className="w-6 h-6 text-[#1d3f66]" />
    },
    {
      title: 'BPO Financeiro',
      description: 'Terceirização da gestão financeira para você focar no que realmente importa: o seu negócio.',
      icon: <TrendingUp className="w-6 h-6 text-[#1d3f66]" />
    },
    {
      title: 'Suporte para Licitações',
      description: 'Assessoria completa para empresas que desejam participar e vencer licitações públicas.',
      icon: <FileText className="w-6 h-6 text-[#1d3f66]" />
    },
    {
      title: 'Assessoria Contábil e Fiscal',
      description: 'Gestão contábil, fiscal e trabalhista completa para manter sua empresa sempre em dia.',
      icon: <Calculator className="w-6 h-6 text-[#1d3f66]" />
    },
    {
      title: 'Endereço Fiscal',
      description: 'Endereço fiscal de prestígio para o registro da sua empresa com total segurança.',
      icon: <MapPin className="w-6 h-6 text-[#1d3f66]" />
    },
    {
      title: 'Certificado Digital',
      description: 'Emissão rápida e segura do seu certificado digital para transações online.',
      icon: <ShieldCheck className="w-6 h-6 text-[#1d3f66]" />
    }
  ];

  const values = [
    { letter: 'R', word: 'Responsabilidade', desc: 'Compromisso com os prazos e obrigações da sua empresa.' },
    { letter: 'I', word: 'Integridade', desc: 'Transparência e ética em todas as nossas ações e orientações.' },
    { letter: 'S', word: 'Solidez', desc: 'Base forte para o crescimento sustentável do seu negócio.' },
    { letter: 'E', word: 'Excelência', desc: 'Busca constante pela melhoria e qualidade em nossos serviços.' }
  ];

  const targetAudience = [
    'MEI e novos empreendedores',
    'Prestadores de serviços',
    'Pequenas empresas',
    'Empresas que desejam participar de licitações',
    'Empresas que precisam organizar as finanças'
  ];

  const differentials = [
    { title: 'Compromisso com o cliente', icon: <Users className="w-5 h-5 text-[#00945e]" /> },
    { title: 'Ética e transparência', icon: <Scale className="w-5 h-5 text-[#00945e]" /> },
    { title: 'Organização e eficiência', icon: <CheckCircle2 className="w-5 h-5 text-[#00945e]" /> },
    { title: 'Crescimento empresarial', icon: <TrendingUp className="w-5 h-5 text-[#00945e]" /> },
    { title: 'Agilidade no atendimento', icon: <Zap className="w-5 h-5 text-[#00945e]" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-transparent flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-[#00945e]" />
              </div>
              <span className="font-bold text-2xl tracking-tight text-[#1d3f66]">RISE<span className="text-[#00945e]">.</span></span>
            </div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-slate-600 hover:text-[#1d3f66] font-medium transition-colors">Início</a>
              <a href="#servicos" className="text-slate-600 hover:text-[#1d3f66] font-medium transition-colors">Serviços</a>
              <a href="#sobre" className="text-slate-600 hover:text-[#1d3f66] font-medium transition-colors">Sobre Nós</a>
              <a href="#diferenciais" className="text-slate-600 hover:text-[#1d3f66] font-medium transition-colors">Diferenciais</a>
            </nav>

            <div className="hidden md:flex">
              <a href="#contato" className="bg-[#1d3f66] hover:bg-[#153050] text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                Fale Conosco
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-[#1d3f66] focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-slate-200 shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#inicio" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#1d3f66] hover:bg-slate-50 rounded-md">Início</a>
              <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#1d3f66] hover:bg-slate-50 rounded-md">Serviços</a>
              <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#1d3f66] hover:bg-slate-50 rounded-md">Sobre Nós</a>
              <a href="#diferenciais" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-[#1d3f66] hover:bg-slate-50 rounded-md">Diferenciais</a>
              <a href="#contato" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#1d3f66] bg-[#1d3f66]/10 rounded-md mt-4 text-center">Fale Conosco</a>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d3f66]/10 text-[#1d3f66] font-medium text-sm mb-6 border border-[#1d3f66]/20">
              <Award className="w-4 h-4" />
              <span>Contabilidade Consultiva</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              Estrutura, segurança e <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1d3f66] to-[#2a5a8f]">crescimento</span> para sua empresa.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Oferecemos estrutura e soluções contábeis completas para abrir, organizar e fortalecer o seu negócio no mercado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contato" className="bg-[#1d3f66] hover:bg-[#153050] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                Falar com Especialista <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#servicos" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center">
                Conhecer Serviços
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square max-w-md mx-auto lg:max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop" 
                alt="Equipe de contabilidade trabalhando" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1d3f66]/40 to-transparent mix-blend-multiply"></div>
            </div>
            {/* Floating badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 md:-left-10 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Foco em</p>
                <p className="font-bold text-slate-900">Resultados</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nossas Soluções</h2>
            <p className="text-lg text-slate-600">
              Tudo o que sua empresa precisa para estar em conformidade e crescer com segurança financeira.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl hover:border-[#1d3f66]/30 transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Values Section */}
      <section id="sobre" className="py-20 bg-[#1d3f66] text-white relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-[#00945e] blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Essência RISE</h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                Nossa missão é ser a parceira estratégica que impulsiona o sucesso do seu negócio. Construímos nossa história com base em quatro pilares fundamentais que formam o nosso nome e guiam nossas ações todos os dias.
              </p>
              
              <div className="space-y-6">
                {values.map((value, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
                      <span className="text-2xl font-bold text-[#00945e]">{value.letter}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-1">{value.word}</h4>
                      <p className="text-white/70">{value.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-12">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-[#00945e]" />
                  Para quem somos?
                </h3>
                <ul className="space-y-4">
                  {targetAudience.map((item, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3 text-white/90"
                    >
                      <ChevronRight className="w-5 h-5 text-[#00945e] flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section id="diferenciais" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Por que escolher a RISE?</h2>
            <p className="text-lg text-slate-600">
              Nosso compromisso vai além dos números. Entregamos valor real para o seu negócio.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {differentials.map((diff, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#00945e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  {diff.icon}
                </div>
                <span className="font-semibold text-slate-800">{diff.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#1d3f66] to-[#153050] rounded-3xl p-8 md:p-12 lg:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00945e]/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronto para organizar e crescer sua empresa?</h2>
              <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                Fale com nossos especialistas e descubra como a RISE Contabilidade pode transformar a gestão do seu negócio.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href="http://wa.me/556632129717" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" /> Chamar no WhatsApp
                </a>
                <a 
                  href="mailto:contato@risecontabilidade.com" 
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" /> Enviar E-mail
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-transparent flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-[#00945e]" />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">RISE<span className="text-[#00945e]">.</span></span>
              </div>
              <p className="mb-6 max-w-sm">
                Estrutura, segurança e crescimento para sua empresa. Contabilidade consultiva focada em resultados.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#00945e] hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#00945e] hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/risecontabilidade/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#00945e] hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#inicio" className="hover:text-[#00945e] transition-colors">Início</a></li>
                <li><a href="#servicos" className="hover:text-[#00945e] transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-[#00945e] transition-colors">Sobre Nós</a></li>
                <li><a href="#diferenciais" className="hover:text-[#00945e] transition-colors">Diferenciais</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contato</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
                  <span>Av. Santa Maria, 844<br/>Centro Norte, Sorriso – MT<br/>CEP: 78890-094</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  <a href="http://wa.me/556632129717" target="_blank" rel="noopener noreferrer" className="hover:text-[#00945e] transition-colors">(66) 3212-9717</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  <span>contato@risecontabilidade.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} RISE Contabilidade. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
