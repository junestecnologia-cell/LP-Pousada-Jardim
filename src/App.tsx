import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Heart, 
  MapPin, 
  Coffee, 
  Waves, 
  UserCheck, 
  Wifi, 
  Car, 
  Star, 
  ChevronDown, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone,
  Clock,
  CheckCircle2,
  ArrowRight,
  X,
  ShieldCheck,
  Utensils,
  Compass,
  BedDouble,
  Search,
  Users,
  Award,
  ChevronRight,
  HelpCircle,
  ShoppingBag,
  Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Button = ({ children, className = "", variant = "primary", ...props }: any) => {
  const variants = {
    primary: "gold-gradient text-black font-bold hover:scale-105 transition-transform shadow-lg shadow-gold-500/20",
    outline: "border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black transition-all",
    ghost: "text-white hover:text-gold-500 transition-colors"
  };

  return (
    <button 
      className={`px-8 py-4 rounded-full flex items-center justify-center gap-2 uppercase tracking-[0.2em] text-xs font-bold ${variants[variant as keyof typeof variants]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionTitle = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-5xl mb-4 leading-tight ${light ? 'text-white' : 'gold-text-gradient'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-24 h-1 gold-gradient mx-auto mt-6 rounded-full" />
  </div>
);

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <img 
      src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7o3Xho2_ZLIH9a5mhWKVmHHCtzwu9xQilNAE4PwggdfD1clAVzpjKfiRR1scWz2RrfezIFI5Gt71jPCs-P5mnzMgsmzlLHOuX7_LvMWbJ2L1AbH16_S96MBDea2XSAPhd6xytJ_-xC23M0AcTHEim8iU-YE4QbgWxp47sDDmOZzr-CA1Y7wOojHZVwluPQC?key=WBpPP1i9unl2M-RZu4Lwr_06" 
      alt="Pousada Jardim do Éden" 
      className="h-20 md:h-28 w-auto object-contain"
      referrerPolicy="no-referrer"
    />
  </div>
);

const BookingBar = () => (
  <div className="glass-card p-4 md:p-6 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-4 md:gap-8 shadow-2xl border border-gold-500/30">
    <div className="flex items-center gap-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gold-500/20 pb-4 md:pb-0 md:pr-8">
      <Calendar className="text-gold-500" size={24} />
      <div className="text-left">
        <p className="text-[10px] uppercase tracking-widest text-gray-500">Check-in / Out</p>
        <p className="text-sm font-bold text-white">Selecione as datas</p>
      </div>
    </div>
    <div className="flex items-center gap-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gold-500/20 pb-4 md:pb-0 md:pr-8">
      <Users className="text-gold-500" size={24} />
      <div className="text-left">
        <p className="text-[10px] uppercase tracking-widest text-gray-500">Hóspedes</p>
        <p className="text-sm font-bold text-white">2 Adultos</p>
      </div>
    </div>
    <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
      <div className="hidden lg:block text-left mr-4">
        <p className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">Melhor Preço</p>
        <p className="text-[10px] text-gray-400">Garantido no site</p>
      </div>
      <Button className="w-full md:w-auto py-3 px-10 text-[10px]">Consultar Disponibilidade</Button>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gold-500/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className={`text-lg transition-colors ${isOpen ? 'text-gold-500' : 'text-white group-hover:text-gold-500'}`}>{question}</span>
        <ChevronRight className={`text-gold-500 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 leading-relaxed text-sm">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function NeighborhoodMap() {
  const [activePoi, setActivePoi] = useState<number | null>(null);

  const pois = [
    { id: 1, name: "Restaurante Encontro Marcado", dist: "150m", type: "food", x: 30, y: 40 },
    { id: 2, name: "Rua do Lazer", dist: "200m", type: "leisure", x: 60, y: 30 },
    { id: 3, name: "Igreja Matriz", dist: "450m", type: "tourist", x: 45, y: 70 },
    { id: 4, name: "Museu das Cavalhadas", dist: "500m", type: "tourist", x: 80, y: 60 },
    { id: 5, name: "Artesanato Local", dist: "300m", type: "shop", x: 20, y: 20 },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'food': return <Utensils size={16} />;
      case 'shop': return <ShoppingBag size={16} />;
      case 'tourist': return <Camera size={16} />;
      default: return <Compass size={16} />;
    }
  };

  return (
    <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-gold-500/20 bg-black shadow-2xl group">
      {/* Background Stylized Map */}
      <div className="absolute inset-0 opacity-60">
        <img 
          src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7pDCL51YApsS4Ck8QYNhCk61NEpQVTNlAL3Ym8vXqV0HlxTtBeix9jZYJ0w9HYqloqeVhlLvXYTASObSkXPB4vEhqKn42hZO7nED0vKzJGHhzdchC9rZTpjCQ2undJTenkB56aUr0Gy4K925M7f0GWO3JlTKYHdxsgrN4vOzbzmSbH7T7Tpn-0eOuLqU3U2?key=WBpPP1i9unl2M-RZu4Lwr_06" 
          alt="Mapa de Pirenópolis" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(212,175,55,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Pousada Marker (Center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative">
          <div className="absolute -inset-4 bg-gold-500/20 rounded-full animate-ping" />
          <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.5)] border-2 border-white/20">
            <MapPin size={24} className="text-black" />
          </div>
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gold-500 text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
            Jardim do Éden
          </div>
        </div>
      </div>

      {/* POI Markers */}
      {pois.map((poi) => (
        <div 
          key={poi.id}
          className="absolute z-10"
          style={{ left: `${poi.x}%`, top: `${poi.y}%` }}
        >
          <button 
            onClick={() => setActivePoi(activePoi === poi.id ? null : poi.id)}
            className={`relative p-2 rounded-full transition-all duration-300 border ${
              activePoi === poi.id 
                ? 'bg-white text-black border-white scale-125 shadow-[0_0_20px_rgba(255,255,255,0.4)]' 
                : 'bg-black/60 text-gold-500 border-gold-500/30 hover:bg-gold-500 hover:text-black hover:border-gold-500'
            }`}
          >
            {getIcon(poi.type)}
            
            {/* Tooltip */}
            <AnimatePresence>
              {activePoi === poi.id && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: -10, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-gold-500/30 p-3 rounded-xl shadow-2xl pointer-events-none"
                >
                  <p className="text-white text-xs font-bold mb-1">{poi.name}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gold-500 text-[10px] uppercase tracking-widest">{poi.dist} da pousada</span>
                    <ChevronRight size={12} className="text-gold-500" />
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-900" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      ))}

      {/* Map Legend */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
        <div className="bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
          <p className="text-white text-[10px] uppercase tracking-[0.2em] font-bold mb-3">Explorar Vizinhança</p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-[9px] text-gray-400">
              <div className="w-2 h-2 rounded-full bg-gold-500" /> Gastronomia
            </div>
            <div className="flex items-center gap-2 text-[9px] text-gray-400">
              <div className="w-2 h-2 rounded-full bg-white" /> Turismo
            </div>
          </div>
        </div>
        <p className="text-gray-500 text-[9px] uppercase tracking-widest italic">Clique nos ícones para detalhes</p>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{url: string, title: string, category: string} | null>(null);

  const galleryImages = [
    { url: 'https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/20240506171502957401862b7bd13e4310b5d6b6c5e526cc71.jpg', category: 'A Pousada', title: 'Nossa Recepção' },
    { url: 'https://lh7-rt.googleusercontent.com/sitesz/AClOY7rqAwIxwF-9UsLA9HOoMD9P4CQeGtQjbwKXeOzscJQ1b-sTxsNpZ6OzCWUUCy_L8M0PEqAKugqouE96eSXOLmMWSxfHEQz65ivUcQXJwVGEhWiwz9eiK1axuDQnxBtVNS6x_wt-nWCRfi6Cf5B_c1fAFL4ufcwcllgE0FHyQkNbPLWCP2a1ztPtbEY_hDCR?key=WBpPP1i9unl2M-RZu4Lwr_06', category: 'Lazer', title: 'Piscina com Cascata' },
    { url: 'https://lh7-rt.googleusercontent.com/sitesz/AClOY7pJbpRvfxEEt4KBMGANaoQI_M6NnV0t5KOGZBZjNlkz007oprn3-dwVoTMKKNCyavyerjau6As7a8I9AiaHJTPVB2Pai1VWmWNgA4yVirIkm0YYJ_BS4xE2TRTzoXtLx9d8hIPENXx3oUm8JwiT4yKc7DI2s2zY3C1eNRf7UvpJp43vEAisVAykfkhAv79m?key=WBpPP1i9unl2M-RZu4Lwr_06', category: 'Gastronomia', title: 'Café da Manhã Completo' },
    { url: 'https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/2024120417333299258c47ce09117047aea1bc35d2e05f392a.jpg', category: 'Acomodações', title: 'Suíte Master com Dossel' },
    { url: 'https://images3.motor-reserva.com.br/curl/motor_reserva/images/galeria_foto/cliente_5138/202405061715028836e86920cb5ce4440faeeb9187e91ba64a.jpg', category: 'Vista', title: 'Despertar no Paraíso' },
    { url: 'https://lh7-rt.googleusercontent.com/sitesz/AClOY7qkRCNdp9ExDdKGpl1L0TckZcOKccpd263B5IBlW2nhQyv5THoRXK9F5-W8iTFsssDFXWRNMT2PCLA3lX0iZm6vcpiH1vJqw13rolp7BPG0qiV22UHF7n_X8mK3DRqTROTxu5SSO_JOEz65-54ykMjdpN1y7anDPkRmg2V3pfdu0pIyoB-BLet-Ard53NJi?key=WBpPP1i9unl2M-RZu4Lwr_06', category: 'Lazer', title: 'Espaço de Relaxamento' },
    { url: 'https://lh7-rt.googleusercontent.com/sitesz/AClOY7oDddBfnSeSjO4Xvk938kaPU5Z7FTrYnXsJPRcdTj28RQcrrYKeuhDomBJeOKxpfSIFaGFtdzhymfUqf7Rd2tzRV1kHo0D8KMSQEhEbSl7Y8Njh6eQx2mBHCzE7Ei-G_XmIwDEUtX2BoBC-4Tlq_ZTll-6wU9Riu0fG0LBIvIG_TGozu2iNXPdm3UwmnIbg?key=WBpPP1i9unl2M-RZu4Lwr_06', category: 'Conforto', title: 'Banheiro de Luxo' },
    { url: 'https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/202405061715029470xvcvfghjgf.jpg', category: 'Acomodações', title: 'Suíte Quádrupla com Varanda' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-gold-500 selection:text-black">
      
      {/* Top Contact Bar */}
      <div className="bg-gold-500 text-black py-2 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={12} /> (62) 98136-0505</span>
            <span className="flex items-center gap-2"><MapPin size={12} /> Centro Histórico, Pirenópolis</span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Star size={12} fill="currentColor" /> Melhor Preço Garantido</span>
            <span className="flex items-center gap-2"><ShieldCheck size={12} /> Reserva 100% Segura</span>
          </div>
        </div>
      </div>

      {/* 1. Hero Section */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4 border-b border-gold-500/20' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Logo className="origin-left" />
          <div className="hidden md:flex items-center gap-10">
            {['Início', 'Piquenique', 'Suítes', 'Galeria', 'Localização', 'Depoimentos'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="text-[10px] uppercase tracking-[0.4em] font-medium hover:text-gold-500 transition-colors"
              >
                {item}
              </button>
            ))}
            <Button variant="primary" className="py-2 px-6 text-[10px]" onClick={() => scrollToSection('reserva')}>Reserve Agora</Button>
          </div>
          <button className="md:hidden text-gold-500"><ChevronDown size={30} /></button>
        </div>
      </nav>

      <section id="início" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7pHcwJ9m-TmkZAQ9b0MLuVgu9sYDSR2qJ3qVSoywP64Qt0cMh3c8FLEFOKAdnSQHdofExwlLJLQcZefvIw-AhiMbijZIm0V0BdXMstzvNW29g8TRUMnf_oIQj1zYDCcAslbgGPSPIwSClalZVeTTh0t0xjQjLfR0ys0GW4HhtfCggJMQgDu-sdKHf0?key=WBpPP1i9unl2M-RZu4Lwr_06" 
            alt="Pousada Jardim do Éden" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-12 bg-gold-500/50" />
              <span className="text-gold-500 text-[10px] uppercase tracking-[0.5em] font-bold">Exclusividade & Charme</span>
              <div className="h-px w-12 bg-gold-500/50" />
            </div>
            <h1 className="text-4xl md:text-7xl mb-8 leading-tight gold-text-gradient font-bold">
              Jardim do Éden Piri: <br />
              Seu Refúgio Secreto no Coração <br /> Histórico de Pirenópolis.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
              Desperte para o charme, a conveniência e experiências inesquecíveis a poucos passos de tudo.
            </p>
            
            <div className="max-w-4xl mx-auto mb-12">
              <BookingBar />
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-gray-400 text-[10px] uppercase tracking-[0.3em]">
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold-500" /> Melhor Preço Garantido</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold-500" /> Cancelamento Gratuito</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold-500" /> Atendimento Personalizado</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Seção Piquenique (Diferencial) */}
      <section id="piquenique" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">O Nosso Diferencial Único</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight gold-text-gradient">Mais que um café da manhã, uma celebração: Seu Piquenique Exclusivo.</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Imagine começar o dia com uma cesta repleta de delícias artesanais, entregue onde você desejar: na varanda do seu quarto, à beira da piscina ou em nosso jardim florido. Um momento íntimo e saboroso, pensado para você e seu amor.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3">
                <Coffee className="text-gold-500 shrink-0" size={20} />
                <p className="text-sm text-gray-300">Produtos artesanais locais e frescos.</p>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="text-gold-500 shrink-0" size={20} />
                <p className="text-sm text-gray-300">Privacidade total para o casal.</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => scrollToSection('reserva')}>Viver essa experiência</Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold-500/20 rounded-3xl -z-10" />
            <img 
              src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7o-VpJx5KkZSKMtv3tCxFgeKXnhfubP8o8B3lMKFWoBBQ2-F7sT0qPV-NvwOlZ97JxQHdATO9g4gUD14Zz1Q_grWnPdUXOgA2iY1z-cXm5PPadWf59GqG_8zF0qekenXUsuIvAfTCz3BuJoW72sQJksq7mZhQm5lHcM-YmlW8UKeVcZ_xoaR_j8JzFXPVrf?key=WBpPP1i9unl2M-RZu4Lwr_06" 
              alt="Piscina e Vista do Jardim" 
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-8 -right-8 glass-card p-6 rounded-2xl hidden md:block">
              <Star className="text-gold-500 mb-2" fill="currentColor" />
              <p className="text-sm font-bold text-white">Favorito dos Casais</p>
              <p className="text-[10px] text-gray-400">Experiência #1 em Piri</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Seção Localização Privilegiada */}
      <section id="localização" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="No Coração de Pirenópolis: A um passo da história e da diversão." 
            subtitle="Localizada a apenas 200 metros da icônica Igreja Matriz e a poucos passos da vibrante Rua do Lazer, nossa pousada oferece o equilíbrio perfeito entre tranquilidade e acesso fácil."
          />
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Igreja Matriz", time: "3 min caminhando", desc: "O marco zero da cidade histórica." },
              { title: "Rua do Lazer", time: "5 min caminhando", desc: "Gastronomia, música e vida noturna." },
              { title: "Cachoeiras", time: "15 min de carro", desc: "As melhores quedas d'água da região." }
            ].map((loc, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl text-center group hover:border-gold-500/50 transition-all">
                <MapPin className="mx-auto mb-6 text-gold-500 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl mb-4 font-serif">{loc.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{loc.desc}</p>
                <div className="inline-block px-4 py-1 bg-gold-500/10 text-gold-500 text-[10px] font-bold uppercase tracking-widest rounded-full">
                  {loc.time}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden h-[500px] relative border border-gold-500/20 shadow-2xl group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.463283333333!2d-48.9614598!3d-15.8523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9359271198592711%3A0x9859271198592711!2sPousada%20Jardim%20do%20%C3%89den%20Piri!5e0!3m2!1spt-BR!2sbr!4v1708952157000!5m2!1spt-BR!2sbr"
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) invert(0.9) hue-rotate(180deg)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Pousada Jardim do Éden Piri"
              className="opacity-60 group-hover:opacity-100 transition-opacity duration-700"
            ></iframe>
            <div className="absolute bottom-8 left-8 right-8 md:right-auto glass-card p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6">
              <div className="text-center md:text-left">
                <p className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-2">Mais tempo para viver Piri</p>
                <p className="text-white text-sm font-light">R. Frei Primo Carrara, 6 - Centro, Pirenópolis - GO, 72980-225</p>
              </div>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=Pousada+Jardim+do+Eden+Piri+Pirenopolis" 
                target="_blank" 
                rel="noopener noreferrer"
                className="gold-gradient px-8 py-4 rounded-full text-black font-bold text-xs hover:scale-105 transition-transform shadow-lg flex items-center gap-2 whitespace-nowrap uppercase tracking-widest"
              >
                <MapPin size={18} />
                Como Chegar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Seção Acomodações */}
      <section id="suítes" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Seu Ninho de Conforto e Charme: Suítes Pensadas para o seu Bem-Estar." 
            subtitle="Cada suíte do Jardim do Éden Piri é um convite ao relaxamento. Garantimos que cada detalhe foi pensado para o seu descanso absoluto."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Suíte Master", desc: "Varanda privativa com deck e vista panorâmica para o morro.", img: "https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/2024120417333299258c47ce09117047aea1bc35d2e05f392a.jpg" },
              { name: "Suíte Casal Premium", desc: "Decoração romântica com banco vermelho e dossel clássico.", img: "https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/2024120417333301274b1d6c38ce264664b4228aa681eceec5.jpg" },
              { name: "Suíte Tripla", desc: "Charme rústico com painel de madeira entalhada e mandala.", img: "https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/20240506171502957401862b7bd13e4310b5d6b6c5e526cc71.jpg" },
              { name: "Suíte Quádrupla", desc: "Amplo espaço com varanda privativa e vista para o jardim.", img: "https://images3.motor-reserva.com.br/curl/motor_reserva/images/quarto/cliente_5138/202405061715029470xvcvfghjgf.jpg" },
            ].map((room, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden aspect-[3/4] border border-gold-500/10"
              >
                <img 
                  src={room.img.startsWith('http') ? room.img : `https://picsum.photos/seed/${room.img}/600/800`} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl mb-2 font-serif text-gold-500">{room.name}</h3>
                  <p className="text-gray-400 text-xs mb-6 leading-relaxed line-clamp-2">{room.desc}</p>
                  <div className="flex gap-4 text-gold-500/60 mb-8">
                    <Wifi size={16} />
                    <Waves size={16} />
                    <Car size={16} />
                    <Utensils size={16} />
                  </div>
                  <Button variant="primary" className="w-full py-3 text-[10px]" onClick={() => scrollToSection('reserva')}>Ver Detalhes e Reservar</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Seção Experiências e Comodidades */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Momentos para Recordar: Nossas Comodidades para uma Estadia Perfeita." 
            subtitle="Sinta-se em casa com a hospitalidade calorosa e o atendimento dedicado da nossa equipe."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Waves />, title: "Piscina Aquecida", desc: "Relaxe em nossa piscina aquecida, perfeita para qualquer clima, rodeada por um jardim exuberante." },
              { icon: <UserCheck />, title: "Atendimento VIP", desc: "Hospitalidade calorosa e atendimento dedicado da nossa equipe para tornar sua estadia inesquecível." },
              { icon: <Wifi />, title: "Wi-Fi de Alta Velocidade", desc: "Conectividade total para compartilhar seus momentos especiais ou trabalhar com tranquilidade." },
              { icon: <Car />, title: "Estacionamento", desc: "Segurança e comodidade com estacionamento privativo gratuito para nossos hóspedes." }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-3xl bg-white/5 border border-gold-500/5 hover:border-gold-500/20 transition-all text-center group">
                <div className="mb-6 inline-block p-5 rounded-2xl bg-gold-500/10 text-gold-500 group-hover:gold-gradient group-hover:text-black transition-all">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-widest">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Section */}
      <section id="galeria" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Explore nosso Paraíso em Detalhes" 
            subtitle="Cada ângulo da Pousada Jardim do Éden foi pensado para ser um cenário de paz e beleza."
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedImage(img)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl aspect-square border border-gold-500/10"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <p className="text-gold-500 text-[10px] uppercase tracking-widest mb-1">{img.category}</p>
                  <h4 className="text-white font-serif text-sm md:text-base">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" onClick={() => scrollToSection('reserva')}>Quero ver isso pessoalmente</Button>
          </div>
        </div>
      </section>

      {/* 6. Seção Depoimentos (Prova Social) */}
      <section id="depoimentos" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            title="Histórias Reais, Emoções Verdadeiras: A Experiência Jardim do Éden Piri." 
            subtitle="Junte-se a centenas de hóspedes satisfeitos que encontraram seu paraíso em Pirenópolis."
          />
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {[
              {
                text: "A experiência na Pousada Jardim do Éden foi incrível! O ambiente é único, o café da manhã em cesta é um charme e a localização é imbatível.",
                author: "Mariana Silva",
                location: "Brasília, DF",
                img: "https://picsum.photos/seed/guest1/100/100"
              },
              {
                text: "Super recomendo! O Everton e sua equipe são extremamente atenciosos. A piscina aquecida à noite é o ponto alto do relaxamento.",
                author: "Ricardo Gomes",
                location: "Goiânia, GO",
                img: "https://picsum.photos/seed/guest2/100/100"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-12 rounded-3xl border border-gold-500/20 relative"
              >
                <div className="flex gap-1 mb-8 text-gold-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 text-lg italic mb-10 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.img} alt={testimonial.author} className="w-16 h-16 rounded-full border-2 border-gold-500" />
                  <div>
                    <h4 className="font-bold text-white text-lg">{testimonial.author}</h4>
                    <p className="text-xs text-gold-500 uppercase tracking-widest">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
            <div className="flex flex-col items-center gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Tripadvisor_Logo.svg" alt="TripAdvisor" className="h-8 invert" />
              <span className="text-[10px] font-bold text-gold-500">EXCELENTE</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/be/Booking.com_logo.svg" alt="Booking" className="h-6 invert" />
              <span className="text-[10px] font-bold text-gold-500">NOTA 9.4</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8 invert" />
              <span className="text-[10px] font-bold text-gold-500">4.9 ESTRELAS</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Seção Sobre Nós */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-gold-500/20 rounded-3xl -z-10" />
              <img 
                src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7pQGSTtbHmfn7-WrQcxzILIeEjdgqaV6GMmt6Gh_xDM1wtaCmaK2-XfjY7zRbqLrL-a9jGVW0iNxURNptFdALkn4_62WjPBRfuWdKR8g_49Sub3axzP8k_V5ZUH38y6kPgzBA0ZRaT8Z1-3hx2JyLu7yUktrQG0bPZf5Alsm_FzpqF9aBNOwd8dfTV7z66j?key=WBpPP1i9unl2M-RZu4Lwr_06" 
                alt="Equipe Jardim do Éden" 
                className="rounded-2xl shadow-2xl w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-2xl hidden md:block border-2 border-gold-500/30">
                <Award className="text-gold-500 mb-4" size={48} />
                <p className="text-2xl font-serif text-white mb-1">14 Anos</p>
                <p className="text-[10px] uppercase tracking-widest text-gold-500">De Tradição & Amor</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Nossa História</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight gold-text-gradient">Jardim do Éden Piri: Uma Paixão por Pirenópolis e por Você.</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Mais que uma pousada, o Jardim do Éden Piri é a realização de um sonho. Com a dedicação do Everton e sua equipe, cada detalhe é pensado para oferecer uma experiência autêntica e acolhedora, onde você se sente parte da família.
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Nossa missão é ser o seu porto seguro em Pirenópolis, unindo o charme do centro histórico com o conforto que você merece.
            </p>
            <Button variant="primary" onClick={() => scrollToSection('reserva')}>Conhecer nossa equipe</Button>
          </motion.div>
        </div>
      </section>

      {/* 8. Seção FAQ */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle 
            title="Suas Dúvidas, Nossas Respostas." 
            subtitle="Tudo o que você precisa saber para planejar sua estadia perfeita."
          />
          
          <div className="mt-12">
            {[
              { q: "Qual o horário de check-in e check-out?", a: "Nosso check-in inicia às 14:00 e o check-out deve ser realizado até às 12:00. Caso precise de horários flexíveis, consulte nossa recepção com antecedência." },
              { q: "A pousada aceita crianças?", a: "Sim! Somos uma pousada familiar e adoramos receber crianças de todas as idades. Temos suítes quádruplas ideais para famílias." },
              { q: "O café da manhã está incluso?", a: "Com certeza! Nosso famoso café da manhã em cesta (estilo piquenique) está incluso em todas as diárias e é servido onde você preferir." },
              { q: "A piscina é realmente aquecida?", a: "Sim, nossa piscina possui sistema de aquecimento solar e elétrico, garantindo uma temperatura agradável durante todo o ano, inclusive à noite." },
              { q: "Possuem estacionamento?", a: "Sim, oferecemos estacionamento privativo e gratuito para todos os nossos hóspedes durante a estadia." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA Final e Contato */}
      <section id="reserva" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh7-rt.googleusercontent.com/sitesz/AClOY7ocWPFUXtPGNm3qURjZ98Tc7MBS_RDNDa-Q3BEvYBz2qFmfCQ7sNS-IOGUdXCnW_BFPRPJPwZNBiy93EamriIdoWwe2OIwhMhEKzN3uEyRbH7SZuBVqpKdEXaQsfvOY_d3V0waMK-tAz274ykqhYkb2DMYuI0aEizRw7l8XnXagKjcrKWtW0a3bdmpPpQ?key=WBpPP1i9unl2M-RZu4Lwr_06" 
            alt="Noite no Éden" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8 gold-text-gradient font-bold">Não adie seu paraíso. Sua experiência em Pirenópolis espera por você.</h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light">
              Garanta sua reserva direta agora e aproveite benefícios exclusivos que você só encontra aqui.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-16 text-left">
              {[
                { title: "Melhor Preço", desc: "Tarifas reduzidas exclusivas para o site." },
                { title: "5% Cashback", desc: "Crédito para sua próxima estadia conosco." },
                { title: "Flexibilidade", desc: "Alteração de datas simplificada." }
              ].map((benefit, i) => (
                <div key={i} className="glass-card p-6 rounded-2xl border-gold-500/30">
                  <CheckCircle2 className="text-gold-500 mb-4" size={24} />
                  <h4 className="text-white font-bold mb-2">{benefit.title}</h4>
                  <p className="text-gray-400 text-xs">{benefit.desc}</p>
                </div>
              ))}
            </div>

            <Button variant="primary" className="px-16 py-6 text-sm shadow-2xl">GARANTA SUA RESERVA DIRETA AGORA</Button>
            
            <div className="mt-16 flex flex-wrap justify-center gap-10">
              <a href="tel:+5562981360505" className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                <Phone size={20} /> (62) 98136-0505
              </a>
              <a href="https://wa.me/5562981360505" className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  alt="WhatsApp" 
                  className="w-5 h-5"
                /> WhatsApp Direto
              </a>
              <a href="mailto:reservas@jardimdoeden.com.br" className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                <Mail size={20} /> reservas@jardimdoeden.com.br
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. Rodapé */}
      {/* 8. Seção Localização */}
      <section id="localizacao" className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold-500 text-xs uppercase tracking-[0.3em] font-semibold mb-4">Localização Privilegiada</p>
              <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-8">
                No Coração de <span className="italic text-gold-400">Pirenópolis</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                Estamos localizados no Centro Histórico, a poucos passos das principais atrações, restaurantes e do charme colonial que só Piri oferece. O refúgio perfeito com a conveniência de estar perto de tudo.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20">
                    <MapPin className="text-gold-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Endereço</h4>
                    <p className="text-gray-500 text-sm">R. Frei Primo Carrara, 6 - Centro, Pirenópolis - GO, 72980-225</p>
                  </div>
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/nEH6NW428HjDg8cH8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gold-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-gold-400 transition-all hover:scale-105 shadow-xl"
              >
                <MapPin size={20} />
                Abrir no Google Maps
              </a>
            </motion.div>

            <div className="relative">
              <NeighborhoodMap />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black py-20 border-t border-gold-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <Logo className="origin-left" />
            <div className="flex gap-8">
              <a 
                href="https://www.instagram.com/jardimdoedenpiri" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 group transition-all"
              >
                <div className="p-2 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-lg shadow-pink-500/20 group-hover:scale-110 transition-transform">
                  <Instagram size={24} />
                </div>
                <span className="text-gray-500 group-hover:text-white transition-colors text-[10px] uppercase tracking-[0.2em] font-bold">Instagram</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold"><Facebook size={18} /> Facebook</a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-gray-600 text-[10px] uppercase tracking-[0.2em] mb-16">
            <div>
              <h5 className="text-gold-500 mb-6 font-bold">Navegação</h5>
              <ul className="space-y-4">
                <li><button onClick={() => scrollToSection('início')} className="hover:text-white">Início</button></li>
                <li><button onClick={() => scrollToSection('piquenique')} className="hover:text-white">Piquenique</button></li>
                <li><button onClick={() => scrollToSection('suítes')} className="hover:text-white">Suítes</button></li>
              </ul>
            </div>
            <div>
              <h5 className="text-gold-500 mb-6 font-bold">Informações</h5>
              <ul className="space-y-4">
                <li><button onClick={() => scrollToSection('localização')} className="hover:text-white">Localização</button></li>
                <li><button onClick={() => scrollToSection('depoimentos')} className="hover:text-white">Depoimentos</button></li>
                <li><button className="hover:text-white">FAQ</button></li>
              </ul>
            </div>
            <div className="col-span-2">
              <h5 className="text-gold-500 mb-6 font-bold">Localização</h5>
              <p className="leading-relaxed mb-4">R. Frei Primo Carrara, 6 - Centro, Pirenópolis - GO, 72980-225</p>
              <p className="leading-relaxed">Aberto 24h para hóspedes. Recepção das 08:00 às 22:00.</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-600 uppercase tracking-widest">
            <p>© 2026 Pousada Jardim do Éden Piri. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Política de Privacidade</a>
              <a href="#" className="hover:text-white">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <a 
          href="tel:+5562981360505" 
          className="bg-gold-500 text-black p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group relative"
          title="Ligar Agora"
        >
          <Phone size={28} />
          <span className="absolute right-full mr-4 bg-black/80 text-white text-[10px] px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest border border-gold-500/30">Ligar Agora</span>
        </a>
        <motion.a 
          href="https://wa.me/5562981360505" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-3 rounded-full shadow-2xl flex items-center justify-center group relative"
          title="WhatsApp"
          animate={{ 
            scale: [1, 1.1, 1],
            boxShadow: [
              "0 0 0 0px rgba(37, 211, 102, 0.4)",
              "0 0 0 20px rgba(37, 211, 102, 0)",
              "0 0 0 0px rgba(37, 211, 102, 0)"
            ]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
          whileHover={{ scale: 1.2 }}
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
            alt="WhatsApp" 
            className="w-10 h-10"
          />
          <span className="absolute right-full mr-4 bg-black/80 text-white text-[10px] px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest border border-gold-500/30">Falar no WhatsApp</span>
        </motion.a>
      </div>
      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-10 right-10 text-white hover:text-gold-500 transition-colors">
              <X size={40} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-5xl w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="w-full h-auto rounded-xl shadow-2xl border border-gold-500/20"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <p className="text-gold-500 text-xs uppercase tracking-widest mb-2">{selectedImage.category}</p>
                  <h3 className="text-2xl font-serif text-white">{selectedImage.title}</h3>
                </div>
                <Button variant="primary" className="py-2 px-6 text-[10px]" onClick={() => scrollToSection('reserva')}>Reservar Agora</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
