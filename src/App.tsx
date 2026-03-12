import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Droplets, 
  User, 
  Palette, 
  MessageSquare, 
  Search, 
  Send, 
  ExternalLink,
  Info,
  CheckCircle2
} from 'lucide-react';
import Markdown from 'react-markdown';
import { TabType, Product } from './types';
import { PRODUCTS, SKIN_TYPES } from './constants';
import { askBeautyAssistant } from './services/gemini';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('makeup');
  const [searchQuery, setSearchQuery] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', content: string, sources?: any[] }[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      (p.category === activeTab || activeTab === 'makeup' || activeTab === 'skincare') &&
      (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       p.brand.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, activeTab]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setChatInput('');
    setIsChatLoading(true);

    const response = await askBeautyAssistant(userMsg);
    setChatMessages(prev => [...prev, { role: 'ai', content: response.text, sources: response.sources }]);
    setIsChatLoading(false);
  };

  const getTabColor = (tab: TabType) => {
    switch (tab) {
      case 'makeup': return 'bg-[#FCE4EC]'; // Pastel Pink
      case 'skincare': return 'bg-[#E8F5E9]'; // Pastel Green
      case 'skintypes': return 'bg-[#FFFDE7]'; // Pastel Yellow
      case 'colorimetry': return 'bg-[#F3E5F5]'; // Pastel Purple
      case 'chat': return 'bg-[#E3F2FD]'; // Pastel Blue
      default: return 'bg-white';
    }
  };

  const getAccentColor = (tab: TabType) => {
    switch (tab) {
      case 'makeup': return 'text-pink-600 border-pink-200';
      case 'skincare': return 'text-green-600 border-green-200';
      case 'skintypes': return 'text-yellow-700 border-yellow-200';
      case 'colorimetry': return 'text-purple-600 border-purple-200';
      case 'chat': return 'text-blue-600 border-blue-200';
      default: return 'text-gray-600 border-gray-200';
    }
  };

  return (
    <div className={cn("min-h-screen transition-colors duration-500", getTabColor(activeTab))}>
      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 px-4 py-2 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
        <div className="max-w-4xl mx-auto flex justify-around items-center">
          <NavButton 
            active={activeTab === 'makeup'} 
            onClick={() => setActiveTab('makeup')} 
            icon={<Sparkles size={20} />} 
            label="Maquiagem" 
            color="pink"
          />
          <NavButton 
            active={activeTab === 'skincare'} 
            onClick={() => setActiveTab('skincare')} 
            icon={<Droplets size={20} />} 
            label="Skincare" 
            color="green"
          />
          <NavButton 
            active={activeTab === 'skintypes'} 
            onClick={() => setActiveTab('skintypes')} 
            icon={<User size={20} />} 
            label="Pele" 
            color="yellow"
          />
          <NavButton 
            active={activeTab === 'colorimetry'} 
            onClick={() => setActiveTab('colorimetry')} 
            icon={<Palette size={20} />} 
            label="Cores" 
            color="purple"
          />
          <NavButton 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
            icon={<MessageSquare size={20} />} 
            label="Chat" 
            color="blue"
          />
        </div>
      </nav>

      <main className="max-w-4xl mx-auto pt-8 pb-24 px-4 md:pt-24">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">GlowGuide</h1>
          <p className="text-gray-600">Seu portal de beleza e autocuidado</p>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'makeup' || activeTab === 'skincare' ? (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder={`Pesquisar produtos de ${activeTab === 'makeup' ? 'maquiagem' : 'skincare'}...`}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border-none shadow-sm focus:ring-2 focus:ring-opacity-50 ring-gray-200 outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProducts
                  .filter(p => p.category === activeTab)
                  .map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </motion.div>
          ) : activeTab === 'skintypes' ? (
            <motion.div
              key="skintypes"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="grid grid-cols-1 gap-8"
            >
              {SKIN_TYPES.map(type => (
                <SkinTypeCard key={type.id} type={type} />
              ))}
            </motion.div>
          ) : activeTab === 'colorimetry' ? (
            <motion.div
              key="colorimetry"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-3xl p-8 shadow-sm space-y-8"
            >
              <section>
                <h2 className="text-2xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                  <Palette /> Colorimetria na Maquiagem
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  A colorimetria é o estudo das cores e como elas interagem com o nosso tom de pele. 
                  Descobrir seu subtom é o primeiro passo para escolher a base e as cores de maquiagem ideais.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <UndertoneCard title="Quente" description="Veias esverdeadas, combina com dourado." color="bg-orange-100 text-orange-800" />
                  <UndertoneCard title="Frio" description="Veias azuladas/roxas, combina com prata." color="bg-blue-100 text-blue-800" />
                  <UndertoneCard title="Neutro" description="Mistura de veias, combina com ambos." color="bg-gray-100 text-gray-800" />
                </div>
              </section>

              <section className="bg-purple-50 rounded-2xl p-6">
                <h3 className="font-bold text-purple-900 mb-2">Dica de Ouro:</h3>
                <p className="text-purple-800 text-sm">
                  Cores complementares (opostas no círculo cromático) se anulam. 
                  Use corretivo verde para manchas avermelhadas e corretivo salmão para olheiras azuladas!
                </p>
              </section>

              <div className="aspect-video rounded-2xl overflow-hidden relative">
                <img 
                  src="https://picsum.photos/seed/color-wheel/800/450" 
                  alt="Círculo Cromático" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-medium">O Círculo Cromático é seu melhor amigo na hora de combinar cores.</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-[70vh] bg-white rounded-3xl shadow-sm overflow-hidden"
            >
              <div className="bg-blue-500 p-4 text-white flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Assistente de Beleza Glow</h3>
                  <p className="text-xs text-blue-100">IA especializada com busca em tempo real</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <MessageSquare className="mx-auto mb-4 opacity-20" size={48} />
                    <p>Olá! Como posso ajudar com sua pele ou maquiagem hoje?</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button 
                        onClick={() => setChatInput("Como resolver a oleosidade da pele?")}
                        className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
                      >
                        "Como resolver a oleosidade?"
                      </button>
                      <button 
                        onClick={() => setChatInput("Qual o melhor subtom para pele fria?")}
                        className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
                      >
                        "Subtom para pele fria?"
                      </button>
                    </div>
                  </div>
                )}
                {chatMessages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[85%] rounded-2xl p-4 shadow-sm",
                      msg.role === 'user' ? "bg-blue-600 text-white rounded-tr-none" : "bg-gray-50 text-gray-800 rounded-tl-none"
                    )}>
                      <div className="prose prose-sm max-w-none prose-p:leading-relaxed">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-2">Fontes consultadas:</p>
                          <div className="flex flex-wrap gap-2">
                            {msg.sources.map((source, si) => (
                              <a 
                                key={si} 
                                href={source.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded flex items-center gap-1 hover:bg-gray-50 text-blue-600"
                              >
                                {source.title} <ExternalLink size={8} />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-50 rounded-2xl p-4 rounded-tl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Pergunte qualquer coisa sobre beleza..."
                    className="w-full pl-4 pr-12 py-3 rounded-xl bg-white border border-gray-200 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={isChatLoading || !chatInput.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label, color }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, color: string }) {
  const colors = {
    pink: 'text-pink-600',
    green: 'text-green-600',
    yellow: 'text-yellow-700',
    purple: 'text-purple-600',
    blue: 'text-blue-600'
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 p-2 transition-all relative",
        active ? colors[color as keyof typeof colors] : "text-gray-400"
      )}
    >
      {icon}
      <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-active"
          className={cn("absolute -bottom-2 w-1 h-1 rounded-full", active ? `bg-current` : "")}
        />
      )}
    </button>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800">
          {product.price}
        </div>
      </div>
      <div className="p-6">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{product.brand}</p>
        <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        <button className="mt-4 w-full py-2 rounded-xl border border-gray-100 text-sm font-medium hover:bg-gray-50 transition-colors">
          Ver Detalhes
        </button>
      </div>
    </div>
  );
}

function SkinTypeCard({ type }: { type: any }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
      <div className="md:w-1/3 aspect-video md:aspect-auto relative">
        <img 
          src={type.image} 
          alt={type.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8 md:w-2/3 space-y-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{type.name}</h3>
          <p className="text-gray-600">{type.description}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
              <Info size={14} /> Características
            </h4>
            <ul className="space-y-2">
              {type.characteristics.map((c: string, i: number) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
              <CheckCircle2 size={14} /> Dicas de Cuidado
            </h4>
            <ul className="space-y-2">
              {type.tips.map((t: string, i: number) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function UndertoneCard({ title, description, color }: { title: string, description: string, color: string }) {
  return (
    <div className={cn("p-4 rounded-2xl text-center", color)}>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-xs opacity-80">{description}</p>
    </div>
  );
}
