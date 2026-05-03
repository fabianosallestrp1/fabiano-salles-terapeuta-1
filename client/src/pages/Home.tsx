import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, MessageCircle, Heart, Users, Briefcase, Quote, Phone, Mail, MapPin, Instagram, Facebook, Menu, X, ChevronLeft } from 'lucide-react';

/**
 * Design Philosophy: Minimalist Therapeutic Design
 * - Playfair Display for elegant titles
 * - Inter for readable body text
 * - Blue primary (#2497d1) for trust and clarity
 * - Generous whitespace and vertical padding (80-120px)
 * - Subtle animations and hover effects
 * - Focus on conversion with multiple CTAs
 */

// Contact Data
const CONTACT_DATA = {
  whatsapp: '5534997781917',
  phone: '+55 (34) 99778-1917',
  email: 'fabianosalles.trp1@gmail.com',
  instagram: 'https://instagram.com/fabiano.terapeuta',
  facebook: 'https://facebook.com/fabianosalles.terapeuta',
  location: 'Uberlândia, Minas Gerais - Brasil',
};

// Logo URL - Official Logo
const LOGO_URL = '/manus-storage/logooficial_c9ecc02a.png';

// Generated Asset URLs
const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663548132472/FgGDFRPiNkYV3h8BShVV96/hero-background-ha6SxP9Eo8ZbDGazEGeMhg.webp';
const ABOUT_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663548132472/FgGDFRPiNkYV3h8BShVV96/about-section-image-EhtCXFdhBLMsbBn2qErYf7.webp';
const SERVICES_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663548132472/FgGDFRPiNkYV3h8BShVV96/services-background-ByjcmrkzGoQXtL6zFZpMRZ.webp';
const TESTIMONIALS_ACCENT = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663548132472/FgGDFRPiNkYV3h8BShVV96/testimonials-accent-McNB5yLwpK4tyVdcmvbAg8.webp';

const WHATSAPP_MESSAGE = 'Olá Fabiano! Gostaria de agendar uma sessão de Constelação Familiar.';

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Testimonials
  const testimonials = [
    {
      name: 'Cliente 1',
      role: 'Cliente',
      text: 'Estou muito grato pelo trabalho transformador de Fabiano. Sua abordagem sistêmica me ajudou a compreender padrões familiares que me limitavam há anos.',
      avatar: '👨‍💼',
    },
    {
      name: 'Cliente 2',
      role: 'Cliente',
      text: 'A constelação familiar com Fabiano foi uma experiência profunda e reveladora. Recomendo fortemente seu trabalho para qualquer pessoa em busca de clareza.',
      avatar: '👨‍🔬',
    },
    {
      name: 'Cliente 3',
      role: 'Cliente',
      text: 'Fabiano é um profissional excepcional. Sua sensibilidade e conhecimento da visão sistêmica transformaram minha perspectiva sobre relacionamentos e propósito.',
      avatar: '👨‍💻',
    },
  ];

  // Inspirations/Quotes
  const inspirations = [
    {
      text: 'Não é o caminho que nos transforma, mas a coragem de caminhar.',
      author: 'Thiago de Mello',
    },
    {
      text: 'O que herdamos de nossos pais é apenas o começo. O que fazemos com isso é nossa responsabilidade.',
      author: 'Bert Hellinger',
    },
    {
      text: 'A verdadeira força está em reconhecer nossas raízes e seguir em frente com clareza.',
      author: 'Fabiano Salles',
    },
  ];

  // Services
  const services = [
    {
      title: 'Constelação Individual',
      description: 'Abordagem terapêutica breve, fenomenológica e sistêmica que investiga dinâmicas ocultas, padrões repetitivos e lealdades invisíveis que influenciam relacionamentos, saúde emocional e decisões de vida. Sessão individual de até 1h30, com bonecos e representações simbólicas. Presencial em Uberlândia-MG ou online.',
      icon: Users,
    },
    {
      title: 'Acompanhamento Terapêutico',
      description: 'Sessões de 50 min com frequência combinada, voltadas à elaboração contínua de temas como relações familiares, escolhas de vida, autoestima e padrões emocionais repetitivos. Integro Constelações Familiares com condução clínica focada em ampliar a consciência do cliente sobre seu lugar no sistema e sustentar mudanças consistentes. Presencial em Uberlândia-MG ou online.',
      icon: Heart,
    },
    {
      title: 'Constelação Empresarial',
      description: 'Aplicação da abordagem sistêmica ao contexto corporativo para visualizar dinâmicas ocultas em equipes, liderança, conflitos internos e queda de resultados. Pacote completo: 1–2 sessões de anamnese + sessão de Constelação de até 1h30 + 1–2 sessões de acompanhamento para implementação. Presencial em Uberlândia-MG ou online.',
      icon: Briefcase,
    },
  ];

  // Navigation Items
  const navItems = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Inspirações', href: '#inspiracoes' },
    { label: 'Contato', href: '#contato' },
  ];

  // Handlers
  const handleWhatsApp = () => {
    const url = `https://wa.me/${CONTACT_DATA.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, '_blank');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b [border-color:#E1F5FE] z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 hover:opacity-80 transition">
            <img src={LOGO_URL} alt="Fabiano Salles" className="h-14 w-14 object-contain" />
            <div className="hidden sm:block">
              <div className="text-sm font-bold [color:#2497d1]">Fabiano Salles</div>
              <div className="text-xs [color:#616161]">Terapeuta Sistêmico</div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium [color:#616161] hover:[color:#2497d1] transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={handleWhatsApp}
              className="cta-button"
            >
              Agendar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 hover:[background-color:#E1F5FE] rounded-lg transition"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 [color:#2497d1]" />
            ) : (
              <Menu className="w-6 h-6 [color:#2497d1]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t [border-color:#E1F5FE] py-4 px-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium [color:#616161] hover:[color:#2497d1] transition-colors duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  handleWhatsApp();
                  setMobileMenuOpen(false);
                }}
                className="w-full cta-button"
              >
                Agendar
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden"
        style={{
          backgroundImage: `url('${HERO_BG}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 fade-in">
              <div className="inline-block">
                <img src={LOGO_URL} alt="Logo" className="h-32 w-32 object-contain" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold [color:#2497d1] leading-tight">
                Transforme sua Trajetória
              </h1>
              <p className="text-lg [color:#616161] leading-relaxed max-w-md">
                Encontre clareza e força interior através da Constelação Familiar, Terapia Sistêmica e Consultoria para o Desenvolvimento Humano.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleWhatsApp}
                  className="cta-button flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Fale via WhatsApp
                </button>
                <button
                  className="cta-button-outline flex items-center justify-center gap-2"
                  onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Saiba Mais <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image - Optional for larger screens */}
            <div className="hidden lg:block">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={ABOUT_IMG}
                  alt="Fabiano Salles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 md:order-1">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={ABOUT_IMG}
                  alt="Fabiano Salles - Autoridade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 md:order-2 space-y-6 fade-in">
              <h2 className="text-3xl md:text-4xl font-bold [color:#2497d1]">
                Sobre Fabiano Salles
              </h2>
              <p className="text-lg [color:#616161] leading-relaxed">
                Sou Constelador e Terapeuta Sistêmico dedicado a ajudar pessoas e organizações a compreender as dinâmicas ocultas que influenciam suas vidas e negócios.
              </p>
              <p className="text-lg [color:#616161] leading-relaxed">
                Minha abordagem integra a Constelação Familiar com uma condução clínica focada em ampliar a consciência sobre padrões familiares, lealdades invisíveis e dinâmicas sistêmicas que limitam o potencial humano.
              </p>
              <p className="text-lg [color:#616161] leading-relaxed">
                Com experiência em atendimento individual, acompanhamento terapêutico e consultoria empresarial, trabalho para que cada pessoa encontre seu lugar no sistema e possa seguir em frente com clareza, força e propósito.
              </p>
              <button
                onClick={handleWhatsApp}
                className="cta-button inline-flex items-center gap-2 mt-6"
              >
                <MessageCircle className="w-4 h-4" />
                Agendar Sessão
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Services Section */}
      <section id="servicos" className="section-spacing [background-color:#E1F5FE]/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold [color:#2497d1] mb-4">
              Serviços Especializados
            </h2>
            <p className="text-lg [color:#616161] max-w-2xl mx-auto">
              Soluções terapêuticas e consultoria sistêmica adaptadas às suas necessidades específicas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="card-minimal fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <IconComponent className="w-12 h-12 [color:#2497d1] mb-4" />
                  <h3 className="text-xl font-bold [color:#2497d1] mb-3">
                    {service.title}
                  </h3>
                  <p className="[color:#616161] leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Testimonials Section */}
      <section id="depoimentos" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold [color:#2497d1] mb-4">
              O que Meus Clientes Dizem
            </h2>
            <p className="text-lg [color:#616161] max-w-2xl mx-auto">
              Histórias de transformação e clareza através da Constelação Familiar e Terapia Sistêmica.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Testimonial Card */}
            <div className="card-minimal p-8 md:p-12 text-center fade-in">
              <div className="text-4xl mb-4">{testimonials[activeTestimonial].avatar}</div>
              <Quote className="w-8 h-8 text-blue-light mx-auto mb-4" />
              <p className="text-lg [color:#616161] leading-relaxed mb-6 italic">
                "{testimonials[activeTestimonial].text}"
              </p>
              <p className="font-semibold [color:#2497d1]">
                {testimonials[activeTestimonial].name}
              </p>
              <p className="text-sm [color:#616161]">
                {testimonials[activeTestimonial].role}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border-2 border-blue-primary [color:#2497d1] hover:[background-color:#E1F5FE] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === activeTestimonial ? 'bg-blue-primary w-8' : '[background-color:#E1F5FE]'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border-2 border-blue-primary [color:#2497d1] hover:[background-color:#E1F5FE] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Inspirations Section */}
      <section id="inspiracoes" className="section-spacing [background-color:#E1F5FE]/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold [color:#2497d1] mb-4">
              Inspirações
            </h2>
            <p className="text-lg [color:#616161] max-w-2xl mx-auto">
              Pensamentos que guiam meu trabalho e a jornada de transformação de cada cliente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {inspirations.map((inspiration, index) => (
              <div key={index} className="card-minimal p-8 fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <Quote className="w-8 h-8 [color:#2497d1] mb-4" />
                <p className="[color:#616161] leading-relaxed italic mb-4">
                  "{inspiration.text}"
                </p>
                <p className="font-semibold [color:#2497d1] text-sm">
                  — {inspiration.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Contact Section */}
      <section id="contato" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <div className="space-y-8 fade-in">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold [color:#2497d1] mb-4">
                  Vamos Conversar?
                </h2>
                <p className="text-lg [color:#616161] leading-relaxed">
                  Entre em contato para agendar sua sessão de Constelação Familiar ou para esclarecer qualquer dúvida sobre meus serviços.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MessageCircle className="w-6 h-6 [color:#2497d1] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold [color:#2497d1]">WhatsApp</p>
                    <a href={`https://wa.me/${CONTACT_DATA.whatsapp}`} className="[color:#616161] hover:[color:#2497d1] transition-colors">
                      {CONTACT_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 [color:#2497d1] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold [color:#2497d1]">Email</p>
                    <a href={`mailto:${CONTACT_DATA.email}`} className="[color:#616161] hover:[color:#2497d1] transition-colors">
                      {CONTACT_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 [color:#2497d1] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold [color:#2497d1]">Localização</p>
                    <p className="[color:#616161]">
                      {CONTACT_DATA.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href={CONTACT_DATA.instagram} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border-2 border-blue-primary [color:#2497d1] hover:[background-color:#E1F5FE] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href={CONTACT_DATA.facebook} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border-2 border-blue-primary [color:#2497d1] hover:[background-color:#E1F5FE] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="[background-color:#E1F5FE]/50 p-8 md:p-12 rounded-lg text-center fade-in">
              <h3 className="text-2xl font-bold [color:#2497d1] mb-4">
                Pronto para Transformar?
              </h3>
              <p className="[color:#616161] mb-8 leading-relaxed">
                Agende sua primeira sessão de Constelação Familiar e comece sua jornada de transformação hoje mesmo.
              </p>
              <button
                onClick={handleWhatsApp}
                className="cta-button w-full flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Agendar Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Fabiano Salles</h4>
              <p className="text-blue-light text-sm leading-relaxed">
                Constelador e Terapeuta Sistêmico dedicado à transformação e desenvolvimento humano.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm text-blue-light">
                <li><a href="#servicos" className="hover:text-white transition-colors">Constelação Individual</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Acompanhamento Terapêutico</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Constelação Empresarial</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-blue-light">
                <li><a href={`https://wa.me/${CONTACT_DATA.whatsapp}`} className="hover:text-white transition-colors">WhatsApp</a></li>
                <li><a href={`mailto:${CONTACT_DATA.email}`} className="hover:text-white transition-colors">Email</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{CONTACT_DATA.location}</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t [border-color:#E1F5FE]/30 pt-8 text-center text-sm text-blue-light">
            <p>&copy; 2026 Fabiano Salles. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
