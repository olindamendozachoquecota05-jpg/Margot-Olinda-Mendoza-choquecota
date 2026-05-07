/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Calendar, 
  Briefcase, 
  Shield, 
  HeartPulse, 
  GraduationCap,
  ChevronRight,
  Youtube,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Clock,
  ArrowRight
} from 'lucide-react';
import { View, Candidate, Question } from './types';
import { CANDIDATES, QUESTIONS, PERU_REGIONS } from './constants';

// --- Components ---

const Header = ({ currentView, setView, onSearch }: { currentView: View; setView: (v: View) => void; onSearch: (id: string) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCandidates = searchQuery.trim() === '' 
    ? [] 
    : CANDIDATES.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.party.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleSelect = (id: string) => {
    onSearch(id);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  return (
    <header className="bg-[#1E3A8A] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-bold cursor-pointer" onClick={() => setView('inicio')}>VeriFiko</div>
            <div className="hidden md:block relative">
              <div className="flex items-center bg-white rounded-full px-4 py-1 w-96">
                <Search className="text-gray-400 w-4 h-4 mr-2" />
                <input 
                  type="text" 
                  placeholder="Buscar candidato" 
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className="bg-transparent border-none focus:ring-0 text-gray-700 w-full text-sm"
                />
              </div>
              
              <AnimatePresence>
                {showSuggestions && filteredCandidates.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl overflow-hidden z-[100] border border-gray-100"
                  >
                    {filteredCandidates.map(c => (
                      <button
                        key={c.id}
                        onClick={() => handleSelect(c.id)}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-none text-left"
                      >
                        <img src={c.image} className="w-10 h-10 rounded-full object-cover shadow-sm" alt={c.name} />
                        <div>
                          <p className="text-sm font-bold text-gray-900">{c.name}</p>
                          <p className="text-xs text-gray-500 uppercase">{c.party}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {showSuggestions && searchQuery.trim() !== '' && filteredCandidates.length === 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl p-4 z-[100] border border-gray-100 text-gray-400 text-sm italic text-center">
                  No se encontraron resultados
                </div>
              )}
            </div>
            <button 
              className="hidden md:block bg-gray-200 text-gray-800 px-4 py-1 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
              onClick={() => {
                if (filteredCandidates.length > 0) {
                  handleSelect(filteredCandidates[0].id);
                }
              }}
            >
              Buscar
            </button>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button 
              onClick={() => setView('inicio')}
              className={`hover:text-blue-200 transition-colors ${currentView === 'inicio' ? 'border-b-2 border-white pb-1' : ''}`}
            >
              Inicio
            </button>
            <button 
              onClick={() => setView('candidatos')}
              className={`hover:text-blue-200 transition-colors ${currentView === 'candidatos' ? 'border-b-2 border-white pb-1' : ''}`}
            >
              Candidatos
            </button>
            <button 
              onClick={() => setView('encuesta')}
              className={`hover:text-blue-200 transition-colors ${currentView === 'encuesta' ? 'border-b-2 border-white pb-1' : ''}`}
            >
              Encuesta
            </button>
            <button 
              onClick={() => setView('nosotros')}
              className={`hover:text-blue-200 transition-colors ${currentView === 'nosotros' ? 'border-b-2 border-white pb-1' : ''}`}
            >
              Nosotros
            </button>
          </nav>

          <div className="md:hidden">
            <Menu className="w-6 h-6" />
          </div>
        </div>
      </div>
      {/* Overlay to close suggestions */}
      {showSuggestions && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-[#1E3A8A] text-white pt-12 pb-6">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-gray-700 mb-6">
        <div className="text-2xl font-bold mb-4 md:mb-0">VeriFiko</div>
        <div className="flex flex-wrap gap-4 md:gap-8 text-sm">
          <a href="#" className="hover:text-blue-300">Candidatos</a>
          <a href="#" className="hover:text-blue-300">Fuentes de Datos</a>
          <a href="#" className="hover:text-blue-300">Participación</a>
          <a href="#" className="hover:text-blue-300">Políticas de Privacidad</a>
          <a href="#" className="hover:text-blue-300">Transparencia Ética</a>
          <a href="#" className="hover:text-blue-300">Contacto Ciudadano</a>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400 text-center md:text-left max-w-2xl">
          Plataforma ciudadana independiente dedicada a la transparencia electoral en el Perú. No pertenecemos a ningún partido político.
        </p>
        <div className="flex gap-4">
          <Youtube className="w-5 h-5 cursor-pointer hover:text-red-500" />
          <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-500" />
          <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400" />
          <Instagram className="w-5 h-5 cursor-pointer hover:text-pink-500" />
          <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-600" />
        </div>
      </div>
    </div>
  </footer>
);

// --- Sub-Views ---

const Counter = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = value;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * ease);
      setDisplayValue(current);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [value]);

  return <>{displayValue}</>;
};

const HomeView = ({ onStartQuiz, results }: { onStartQuiz: () => void; results: { sanchez: number; keiko: number } }) => {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-[#D6E1FF] py-12 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-lg space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              CONOCE LOS RESULTADOS<br />DE LAS ENCUESTA REALIZADA
            </h1>
            <button 
              onClick={onStartQuiz}
              className="bg-[#1E3A8A] text-white px-8 py-3 rounded-full font-bold hover:bg-blue-900 transition-all transform hover:scale-105"
            >
              REALIZAR LA ENCUESTA
            </button>
          </div>
          {/* Vertical Bar Chart */}
          <div className="w-full max-w-2xl bg-[#E9EBF3] p-10 pt-20 pb-24 rounded-3xl shadow-2xl border border-[#E9EBF3]">
            <div className="flex items-end justify-around h-80 relative pl-16 pr-4">
              
              {/* Vertical Y-axis (Solid Line) */}
              <div className="absolute left-16 top-0 bottom-0 w-1.5 bg-[#1E3A8A] rounded-full z-20"></div>

              {/* Grid lines & Labels */}
              <div className="absolute inset-x-0 inset-y-0 px-4 pointer-events-none flex flex-col justify-between h-full">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="relative w-full h-0">
                    {/* Dashed grid line */}
                    <div className="absolute left-12 right-0 border-t border-dashed border-[#1E3A8A]/20 h-0"></div>
                    {/* Percentage label on the left */}
                    <span className="absolute left-0 -top-2.5 text-xs font-black text-[#1E3A8A]/60 w-12 text-right pr-2">
                      {100 - i * 10}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Roberto Sanchez Bar */}
              <div className="relative flex flex-col items-center cursor-pointer group z-10 w-48 h-full justify-end px-4">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: results.sanchez === 0 ? '8px' : `${results.sanchez}%` }}
                  transition={{ duration: 2.2, ease: [0.34, 1.56, 0.64, 1] }}
                  className="w-[156px] bg-[#00b171] rounded-t-[0.5rem] transition-all group-hover:brightness-110 shadow-lg relative"
                  style={{ height: results.sanchez === 0 ? '8px' : undefined }}
                >
                  {/* Floating elements that move with the bar height */}
                  <div className="absolute -top-36 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 w-full">
                    {/* Percentage Bubble (Pill Style) */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 }}
                      className="bg-[#00b171] text-black px-4 py-1 rounded-xl font-black shadow-md text-lg z-30 flex items-center justify-center min-w-[70px] border border-black/5"
                    >
                       <Counter value={Math.round(results.sanchez)} />%
                    </motion.div>
                    
                    {/* Badge */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                      className="w-24 h-24 bg-white rounded-full p-1 shadow-[0_10px_25px_rgba(0,0,0,0.2)] flex items-center justify-center z-20 border-4 border-white"
                    >
                      <img src={CANDIDATES[0].partyImage} alt="JP" className="w-[85%] h-[85%] object-contain" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Keiko Fujimori Bar */}
              <div className="relative flex flex-col items-center cursor-pointer group z-10 w-48 h-full justify-end px-4">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: results.keiko === 0 ? '8px' : `${results.keiko}%` }}
                  transition={{ duration: 2.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
                  className="w-[156px] bg-[#f39c12] rounded-t-[0.5rem] transition-all group-hover:brightness-110 shadow-lg relative"
                  style={{ height: results.keiko === 0 ? '8px' : undefined }}
                >
                  {/* Floating elements that move with the bar height */}
                  <div className="absolute -top-36 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 w-full">
                    {/* Percentage Bubble (Pill Style) */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                      className="bg-[#f39c12] text-black px-4 py-1 rounded-xl font-black shadow-md text-lg z-30 flex items-center justify-center min-w-[70px] border border-black/5"
                    >
                      <Counter value={Math.round(results.keiko)} />%
                    </motion.div>
                    
                    {/* Badge */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7, type: 'spring' }}
                      className="w-24 h-24 bg-white rounded-full p-1 shadow-[0_10px_25px_rgba(0,0,0,0.2)] flex items-center justify-center z-20 border-4 border-white"
                    >
                      <img src={CANDIDATES[1].partyImage} alt="FP" className="w-[85%] h-[85%] object-contain" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
            {/* Horizontal Line (Solid Line at the bottom) */}
            <div className="ml-16 h-1.5 bg-[#1E3A8A] rounded-full relative z-30"></div>
          </div>
        </div>
      </section>

      {/* Notifiko Section */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 text-[#1E3A8A] border-l-4 border-[#1E3A8A] pl-4">
          NOTIFIKO
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              "/src/assets/images/regenerated_image_1778171144285.png",
              "/src/assets/images/regenerated_image_1778171144867.png",
              "/src/assets/images/regenerated_image_1778171145601.png",
              "/src/assets/images/regenerated_image_1778171146221.png"
            ].map((src, i) => (
              <div key={i} className="flex items-center justify-center grayscale hover:grayscale-0 transition-all p-4 border border-transparent hover:border-gray-200 rounded-lg">
                <img src={src} alt="logo" className="max-h-16 object-contain" />
              </div>
            ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img src="/src/assets/images/input_file_0.png" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-bold">Keiko Fujimori minimiza investigación por lavado de activos en caso Alas Peruanas: “Refrito electoral sin sustento”</h3>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img src="/src/assets/images/regenerated_image_1778172985481.png" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-bold">Roberto Sánchez critica a Balcázar por compra de aviones: “Este es el gobierno de Keiko Fujimori”</h3>
          </div>
        </div>
      </section>

      {/* Platform Info Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl">
            <img src="/src/assets/images/regenerated_image_1778171149648.jpg" className="w-full h-full object-cover" />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold">¿Qué es nuestra plataforma?</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nuestra plataforma es un espacio digital diseñado para brindar a los ciudadanos peruanos información política clara, confiable y verificada sobre los candidatos presidenciales, especialmente en el contexto de la segunda vuelta electoral. Su propósito principal es ayudar a los usuarios a tomar decisiones informadas mediante la comparación de propuestas, trayectoria política, historial de gestión, nivel de transparencia y otros aspectos relevantes de cada candidato.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const CandidatesView = ({ onSelectCandidate, onStartQuiz, onBack, initialCandidateId }: { onSelectCandidate: (c: Candidate) => void; onStartQuiz: () => void; onBack: () => void; initialCandidateId: string | null }) => {
  const [selectedInList, setSelectedInList] = useState<string>(initialCandidateId || CANDIDATES[0].id);
  const [openSection, setOpenSection] = useState<string | null>(null);
  
  useEffect(() => {
    if (initialCandidateId) {
      setSelectedInList(initialCandidateId);
    }
  }, [initialCandidateId]);

  const currentCandidate = CANDIDATES.find(c => c.id === selectedInList) || CANDIDATES[0];

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 uppercase tracking-widest text-[#1a365d]">Partidos Políticos</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar List */}
        <div className="w-full lg:w-1/3 space-y-4">
          {CANDIDATES.map((c, index) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedInList(c.id);
                setOpenSection(null);
              }}
              className={`w-full flex items-center p-6 rounded-2xl transition-all border-l-8 ${
                selectedInList === c.id 
                ? 'bg-gradient-to-r from-gray-100 to-white shadow-xl' 
                : 'bg-white opacity-70 hover:opacity-100 border-white'
              }`}
              style={{ 
                borderColor: selectedInList === c.id ? c.color : 'transparent',
                color: index === 0 ? '#102810' : undefined
              }}
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-2xl mr-4 shadow-md" style={{ backgroundColor: c.color }}>
                <img src={c.partyImage} className="w-10 h-10 object-contain brightness-0 invert" alt={c.party} />
              </div>
              <div className="text-left">
                <div className={`font-bold text-lg ${index === 0 ? '' : 'text-gray-800'}`}>{c.name}</div>
                <div className={`text-xs uppercase tracking-wide ${index === 0 ? '' : 'text-gray-500'}`}>{c.party}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Main Details Pane */}
        <div 
          className="w-full lg:w-2/3 rounded-3xl p-8 shadow-2xl border space-y-8"
          style={{ backgroundColor: currentCandidate.secondaryColor, borderColor: currentCandidate.secondaryColor }}
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold italic text-gray-700">{currentCandidate.party}</h2>
            <h3 className="text-3xl font-black text-[#1a365d]">{currentCandidate.name}</h3>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-lg ring-4 ring-gray-50">
              <img src={currentCandidate.image} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white" style={{ backgroundColor: currentCandidate.color }}>
                  <Briefcase className="w-4 h-4" />
                </div>
                <span className="font-bold text-gray-700">{currentCandidate.profession.split(' / ')[0]}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white" style={{ backgroundColor: currentCandidate.color }}>
                   <div className="w-3 h-3 bg-white rounded-full border border-gray-200"></div>
                </div>
                <span className="font-bold text-gray-700">{currentCandidate.profession.split(' / ')[1] || 'Político'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-2xl font-bold border-b-2 border-gray-100 pb-2">Biografía</h4>
            <p className="text-gray-600 leading-relaxed line-clamp-4">{currentCandidate.biography}</p>
          </div>

          <div className="space-y-4">
            {[
              { id: 'propuestas', title: 'Propuestas principales', icon: <GraduationCap /> },
              { id: 'historial', title: 'Historial', icon: <Calendar /> },
              { id: 'investigaciones', title: 'Investigaciones', icon: <Shield /> },
              { id: 'controversias', title: 'Controversias', icon: <HeartPulse /> }
            ].map((section) => (
              <div key={section.id} className="space-y-2">
                <div 
                  onClick={() => toggleSection(section.id)}
                  className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400">{section.icon}</span>
                    <span className="font-bold text-[#1E3A8A]">{section.title}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openSection === section.id ? 'rotate-180' : ''}`} />
                </div>
                
                <AnimatePresence>
                  {openSection === section.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 text-gray-600 leading-relaxed">
                        {section.id === 'propuestas' && currentCandidate.id === 'roberto-sanchez' ? (
                          <div className="space-y-4">
                            <p className="font-medium text-gray-800">
                              Roberto Sánchez propone impulsar la industrialización para generar empleo y fortalecer la producción nacional, combatir la corrupción con sanciones más severas y mayor control ciudadano, fortalecer la salud pública ampliando el acceso a servicios básicos, y garantizar el ingreso libre a universidades públicas junto con una mayor inversión en la educación estatal.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                              {currentCandidate.proposals.economy.slice(0, 2).map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                          </div>
                        ) : section.id === 'propuestas' && currentCandidate.id === 'keiko-fujimori' ? (
                          <div className="space-y-4">
                            <p className="font-medium text-gray-800">
                              Keiko Fujimori propone mano dura contra la delincuencia y el crimen organizado, incluyendo la construcción de una cárcel de máxima seguridad y la expulsión de migrantes irregulares vinculados a delitos. También plantea apoyar a las MYPES, fortalecer la inversión privada y mejorar la educación con la construcción de nuevos colegios, mejor infraestructura y mayor tecnología
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                              {currentCandidate.proposals.security.slice(0, 2).map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                          </div>
                        ) : section.id === 'historial' && currentCandidate.id === 'roberto-sanchez' ? (
                          <p className="font-medium text-gray-800">
                            Fue alcalde de Punta Hermosa, presidente de Juntos por el Perú, congresista, ministro de Comercio Exterior y Turismo, y candidato presidencial en 2026. También mantiene cercanía política con sectores vinculados a Pedro Castillo.
                          </p>
                        ) : section.id === 'historial' && currentCandidate.id === 'keiko-fujimori' ? (
                          <p className="font-medium text-gray-800">
                            Fue primera dama del Perú entre 1994 y 2000, luego congresista de la República entre 2006 y 2011. Fundó Fuerza Popular en 2009 y desde entonces es su principal líder política. Ha postulado a la presidencia en 2011, 2016, 2021 y 2026, siendo una de las figuras más influyentes de la oposición política.
                          </p>
                        ) : section.id === 'investigaciones' && currentCandidate.id === 'roberto-sanchez' ? (
                          <p className="font-medium text-gray-800">
                            Ha sido investigado por presuntas contrataciones irregulares, cobro de “diezmos”, obstrucción a la justicia y contratación de personal no calificado durante su gestión pública.
                          </p>
                        ) : section.id === 'investigaciones' && currentCandidate.id === 'keiko-fujimori' ? (
                          <p className="font-medium text-gray-800">
                            Ha sido investigada por presunto lavado de activos, financiamiento irregular de campañas electorales y presunta organización criminal, especialmente en el caso Odebrecht. Estas investigaciones incluso llevaron a prisión preventiva, aunque ella sostiene que se trata de persecución política.
                          </p>
                        ) : section.id === 'controversias' && currentCandidate.id === 'roberto-sanchez' ? (
                          <p className="font-medium text-gray-800">
                            Fue cuestionado por el uso de recursos públicos, designaciones de funcionarios sin experiencia, conflictos en su partido y su cercanía política con Pedro Castillo y Evo Morales.
                          </p>
                        ) : section.id === 'controversias' && currentCandidate.id === 'keiko-fujimori' ? (
                          <p className="font-medium text-gray-800">
                            Ha sido criticada por su relación con el legado político de Alberto Fujimori y el fujimorismo. También recibió cuestionamientos por la confrontación política de su bancada en el Congreso, su participación en crisis institucionales y por la fuerte polarización que genera su figura en la sociedad peruana.
                          </p>
                        ) : (
                          <p>Consulte el perfil detallado para ver la información completa sobre {section.title.toLowerCase()}.</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-8">
            <button 
              onClick={() => onSelectCandidate(currentCandidate)}
              className="w-full border-2 border-[#1a365d] text-[#1a365d] py-3 rounded-2xl font-bold hover:bg-[#1a365d] hover:text-white transition-all text-center"
            >
              Ver más
            </button>
            <button 
              onClick={onStartQuiz}
              className="w-full bg-[#1a365d] text-white py-3 rounded-2xl font-bold hover:bg-blue-900 transition-all text-center uppercase tracking-widest"
            >
              Realizar Encuesta
            </button>
          </div>
        </div>

        {/* Global Navigation Buttons (Volver - Continuar) */}
        <div className="lg:hidden flex justify-between gap-4 py-4">
           <button 
             onClick={onBack}
             className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-300 transition-all uppercase tracking-widest"
           >
             Volver
           </button>
           <button 
             onClick={onStartQuiz}
             className="flex-1 bg-[#1E3A8A] text-white py-4 rounded-2xl font-bold hover:bg-blue-900 transition-all uppercase tracking-widest"
           >
             Continuar
           </button>
        </div>
      </div>

      {/* Desktop Global Navigation Buttons */}
      <div className="hidden lg:flex justify-end gap-6 mt-12 py-8 border-t border-gray-100">
         <button 
           onClick={onBack}
           className="px-12 py-4 bg-gray-200 text-gray-700 rounded-2xl font-bold hover:bg-gray-300 transition-all uppercase tracking-widest"
         >
           Volver
         </button>
         <button 
           onClick={onStartQuiz}
           className="px-12 py-4 bg-[#1E3A8A] text-white rounded-2xl font-bold hover:bg-blue-900 transition-all uppercase tracking-widest"
         >
           Continuar
         </button>
      </div>
    </div>
  );
};

const CandidateModal = ({ candidate, onClose }: { candidate: Candidate; onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        className="relative w-full max-w-5xl h-[90vh] bg-white rounded-[3rem] shadow-2xl overflow-y-auto no-scrollbar"
        style={{ backgroundColor: candidate.secondaryColor }}
      >
        <button 
          onClick={onClose}
          className="sticky top-6 left-6 z-10 bg-white shadow-lg rounded-xl p-3 hover:scale-110 transition-transform"
        >
          <X className="w-6 h-6 text-[#1a365d]" />
        </button>

        <div className="p-12 space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-12 items-start">
             <div className="w-full md:w-1/2 space-y-6">
                <div>
                  <p className="text-xl font-bold text-gray-600 uppercase tracking-widest">{candidate.party}</p>
                  <h2 className="text-5xl font-black text-[#1a365d] tracking-tight">{candidate.name}</h2>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-black text-xl text-[#006400]">Administradora</h4>
                    <p className="text-sm text-gray-600 italic">
                      {candidate.profession}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-black text-xl text-[#006400]">Política</h4>
                    <p className="text-sm text-gray-600">
                      {candidate.experience.split(',')[0]}
                    </p>
                  </div>
                </div>
             </div>
             <div className="w-full md:w-1/2">
                <img src={candidate.image} className="w-full rounded-[2rem] shadow-2xl aspect-[4/3] object-cover" />
             </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-[#1a365d]">Influencia</h3>
                  <p className="text-gray-700 leading-relaxed">{candidate.influence}</p>
               </div>
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-[#1a365d]">Ideología</h3>
                  <p className="text-gray-700 leading-relaxed">{candidate.ideology}</p>
               </div>
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-[#1a365d]">Experiencia</h3>
                  <p className="text-gray-700 leading-relaxed">{candidate.experience}</p>
               </div>
            </div>
            <div className="bg-white/40 rounded-[3rem] border border-white/50 p-8 flex items-center justify-center flex-col gap-6">
               <div className="w-full h-24 bg-white/60 rounded-3xl" style={{ backgroundColor: candidate.color }}></div>
               <div className="w-2/3 h-20 bg-white/60 rounded-3xl" style={{ backgroundColor: candidate.color, opacity: 0.8 }}></div>
               <div className="w-1/2 h-16 bg-white/60 rounded-3xl" style={{ backgroundColor: candidate.color, opacity: 0.6 }}></div>
            </div>
          </div>

          {/* Proposals */}
          <div className="space-y-12 bg-white/60 rounded-[3rem] p-12 shadow-inner">
            <h3 className="text-4xl font-black text-[#1a365d] text-center uppercase tracking-widest">Propuestas Principales</h3>
            <div className="grid md:grid-cols-2 gap-12">
               {Object.entries(candidate.proposals).map(([key, list], i) => {
                 const icons = {
                   economy: <Calendar className="w-8 h-8" />,
                   security: <Briefcase className="w-8 h-8" />,
                   health: <HeartPulse className="w-8 h-8" />,
                   education: <GraduationCap className="w-8 h-8" />
                 };
                 return (
                   <div key={key} className="space-y-6">
                      <div className="flex items-center gap-4 text-[#d97706]">
                        {icons[key as keyof typeof icons]}
                        <h4 className="text-3xl font-black capitalize">{key === 'economy' ? 'Economía' : key === 'security' ? 'Seguridad ciudadana' : key === 'health' ? 'Salud' : 'Educación'}</h4>
                      </div>
                      <ul className="space-y-4">
                        {list.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700">
                             <div className="w-2 h-2 mt-2 rounded-full bg-orange-500 shrink-0"></div>
                             <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                 );
               })}
            </div>
          </div>

          {/* Historial */}
          <div className="space-y-8">
            <h3 className="text-4xl font-black text-[#8b4513] uppercase tracking-widest">Historial</h3>
            <div className="grid md:grid-cols-2 gap-12">
              {candidate.history.map((h, i) => (
                <div key={i} className="space-y-3">
                   <h4 className="text-2xl font-black text-gray-800">{h.title} {h.period && `(${h.period})`}</h4>
                   <p className="text-gray-600 leading-relaxed">{h.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Controversias */}
          <div className="space-y-8 bg-[#fde2e4] -mx-12 px-12 py-16">
            <h3 className="text-4xl font-black text-[#b91c1c] uppercase tracking-widest">Controversias</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {candidate.controversies.map((c, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] shadow-lg space-y-4">
                   <h4 className="text-2xl font-black text-gray-800">{c.title}</h4>
                   <p className="text-gray-600 leading-relaxed text-sm italic">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const QuizView = ({ onComplete }: { onComplete: (candidateId: string, percentage: number) => void }) => {
  const [step, setStep] = useState<'welcome' | 'stats' | 'questions' | 'results'>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [stats, setStats] = useState({ gender: '', age: '', region: '', city: '', email: '' });
  const [openDropdown, setOpenDropdown] = useState<'gender' | 'age' | 'region' | null>(null);

  const handleAnswer = (val: number) => {
    const newAnswers = { ...answers, [QUESTIONS[currentQuestion].id]: val };
    setAnswers(newAnswers);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleFinish = () => {
    // Calculation logic (simplified for demo based on mock data)
    const isKeiko = Math.random() > 0.5;
    onComplete(isKeiko ? 'keiko-fujimori' : 'roberto-sanchez', isKeiko ? 68 : 73);
  };

  const renderWelcome = () => (
    <div className="max-w-4xl mx-auto text-center space-y-12 py-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-32 h-32 bg-[#b91c1c] rounded-xl flex items-center justify-center p-4">
            <img src={CANDIDATES[1].partyImage} className="w-full h-full object-contain brightness-0 invert" alt="logo" />
        </div>
        <h2 className="text-4xl font-black uppercase tracking-widest text-[#1a365d]">VeriFiko</h2>
      </div>
      <div className="space-y-6">
        <h1 className="text-6xl font-black text-gray-900 leading-tight">Bienvenido/a<br />a VeriFicotest</h1>
        <p className="text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto font-medium">
          Responde una serie de preguntas sobre los temas más importantes para el país para esta segunda vuelta electoral.
          Al finalizar, descubrirás qué candidatos y partidos políticos se acercan más a tus ideas y posiciones.
        </p>
      </div>
      <button 
        onClick={() => setStep('stats')}
        className="bg-[#1E3A8A]/30 text-[#1E3A8A] px-12 py-4 rounded-3xl font-black text-xl hover:bg-[#1E3A8A] hover:text-white transition-all uppercase tracking-widest"
      >
        COMENZAR
      </button>
    </div>
  );

  const renderStats = () => (
    <div className="max-w-3xl mx-auto space-y-12 py-20 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 bg-[#b91c1c] rounded-xl flex items-center justify-center p-3">
          <img src={CANDIDATES[1].partyImage} className="w-full h-full object-contain brightness-0 invert" alt="logo" />
        </div>
      </div>
      <h2 className="text-5xl font-black text-gray-900">Informacion Estadística</h2>
      <div className="space-y-6 text-left">
        {/* Género Dropdown */}
        <div className="relative group">
          <div 
            onClick={() => setOpenDropdown(openDropdown === 'gender' ? null : 'gender')}
            className="bg-gray-200 rounded-3xl p-6 flex justify-between items-center cursor-pointer hover:bg-gray-300 transition-colors"
          >
            <span className="text-xl font-bold text-gray-600">
              {stats.gender || 'Género'}
            </span>
            <ChevronDown className={`text-gray-400 transition-transform ${openDropdown === 'gender' ? 'rotate-180' : ''}`} />
          </div>
          <AnimatePresence>
            {openDropdown === 'gender' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute w-full mt-2 bg-white rounded-3xl shadow-xl z-10 overflow-hidden border border-gray-100"
              >
                {['Masculino', 'Femenino', 'Otro'].map((option) => (
                  <div 
                    key={option}
                    onClick={() => {
                      setStats({ ...stats, gender: option });
                      setOpenDropdown(null);
                    }}
                    className="p-4 hover:bg-blue-50 cursor-pointer font-bold text-gray-700 transition-colors border-b border-gray-50 last:border-none"
                  >
                    {option}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Edad Dropdown */}
        <div className="relative">
          <div 
            onClick={() => setOpenDropdown(openDropdown === 'age' ? null : 'age')}
            className="bg-gray-200 rounded-3xl p-6 flex justify-between items-center cursor-pointer hover:bg-gray-300 transition-colors"
          >
            <span className="text-xl font-bold text-gray-600">
              {stats.age || 'Edad'}
            </span>
            <ChevronDown className={`text-gray-400 transition-transform ${openDropdown === 'age' ? 'rotate-180' : ''}`} />
          </div>
          <AnimatePresence>
            {openDropdown === 'age' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute w-full mt-2 bg-white rounded-3xl shadow-xl z-30 overflow-hidden border border-gray-100 max-h-60 overflow-y-auto no-scrollbar"
              >
                {['18-25', '26-35', '36-45', '46-60', '60+'].map((option) => (
                  <div 
                    key={option}
                    onClick={() => {
                      setStats({ ...stats, age: option });
                      setOpenDropdown(null);
                    }}
                    className="p-4 hover:bg-blue-50 cursor-pointer font-bold text-gray-700 transition-colors border-b border-gray-50 last:border-none"
                  >
                    {option}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Departamento Dropdown */}
        <div className="relative">
          <div 
            onClick={() => setOpenDropdown(openDropdown === 'region' ? null : 'region')}
            className="bg-gray-200 rounded-3xl p-6 flex justify-between items-center cursor-pointer hover:bg-gray-300 transition-colors"
          >
            <span className="text-xl font-bold text-gray-600">
              {stats.region || 'Departamento'}
            </span>
            <ChevronDown className={`text-gray-400 transition-transform ${openDropdown === 'region' ? 'rotate-180' : ''}`} />
          </div>
          <AnimatePresence>
            {openDropdown === 'region' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute w-full mt-2 bg-white rounded-3xl shadow-xl z-20 overflow-hidden border border-gray-100 max-h-60 overflow-y-auto no-scrollbar"
              >
                {PERU_REGIONS.map((option) => (
                  <div 
                    key={option}
                    onClick={() => {
                      setStats({ ...stats, region: option });
                      setOpenDropdown(null);
                    }}
                    className="p-4 hover:bg-blue-50 cursor-pointer font-bold text-gray-700 transition-colors border-b border-gray-50 last:border-none"
                  >
                    {option}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <input 
          type="text" 
          placeholder="Ciudad" 
          value={stats.city}
          onChange={(e) => setStats({...stats, city: e.target.value})}
          className="w-full bg-blue-50/50 border-none rounded-3xl p-6 text-xl font-bold placeholder:text-gray-300 focus:ring-2 focus:ring-blue-200"
        />
        <input 
          type="email" 
          placeholder="Correo electronico" 
          value={stats.email}
          onChange={(e) => setStats({...stats, email: e.target.value})}
          className="w-full bg-blue-50/50 border-none rounded-3xl p-6 text-xl font-bold placeholder:text-gray-300 focus:ring-2 focus:ring-blue-200"
        />
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-6">
        <button 
          onClick={() => setStep('welcome')}
          className="px-16 py-4 bg-gray-200 text-gray-700 rounded-3xl font-black text-xl hover:bg-gray-300 transition-all uppercase tracking-widest"
        >
          VOLVER
        </button>
        <button 
          onClick={() => setStep('questions')}
          disabled={!stats.gender || !stats.age || !stats.region || !stats.city || !stats.email}
          className={`px-16 py-4 rounded-3xl font-black text-xl transition-all uppercase tracking-widest ${
            (!stats.gender || !stats.age || !stats.region || !stats.city || !stats.email)
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
            : 'bg-[#1E3A8A] text-white hover:bg-blue-900 shadow-xl'
          }`}
        >
          CONTINUAR
        </button>
      </div>
    </div>
  );

  const renderQuestions = () => (
    <div className="max-w-4xl mx-auto py-20 px-4 space-y-12">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center p-2">
           <img src={CANDIDATES[0].partyImage} className="w-full h-full object-contain brightness-0 invert" alt="logo" />
        </div>
        <div className="flex items-center justify-between w-full">
           <h2 className="text-4xl font-black text-[#1a365d]">Cuestionario</h2>
           <div className="bg-gray-800 text-white px-6 py-2 rounded-full font-bold">
             {currentQuestion + 1}/{QUESTIONS.length}
           </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-gray-500 uppercase tracking-widest">Pregunta {currentQuestion + 1}</h3>
          <p className="text-3xl font-black text-gray-900 leading-tight">
            {QUESTIONS[currentQuestion].text}
          </p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => handleAnswer(1)}
            className="w-full bg-blue-100 hover:bg-blue-600 hover:text-white text-left p-8 rounded-3xl text-2xl font-black transition-all"
          >
            Estoy de acuerdo
          </button>
          <button 
            onClick={() => handleAnswer(0)}
            className="w-full bg-blue-100 hover:bg-blue-600 hover:text-white text-left p-8 rounded-3xl text-2xl font-black transition-all"
          >
            Neutral
          </button>
          <button 
            onClick={() => handleAnswer(-1)}
            className="w-full bg-blue-100 hover:bg-blue-600 hover:text-white text-left p-8 rounded-3xl text-2xl font-black transition-all"
          >
            No estoy de acuerdo
          </button>
        </div>
      </div>

      <div className="flex justify-center pt-12">
        <button 
          onClick={handleFinish}
          disabled={Object.keys(answers).length < QUESTIONS.length}
          className={`px-16 py-4 rounded-3xl font-black text-xl transition-all uppercase tracking-widest ${
            Object.keys(answers).length < QUESTIONS.length 
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
            : 'bg-[#1E3A8A] text-white hover:bg-blue-900 shadow-xl'
          }`}
        >
          Finalizar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[80vh]">
      {step === 'welcome' && renderWelcome()}
      {step === 'stats' && renderStats()}
      {step === 'questions' && renderQuestions()}
    </div>
  );
};

const AboutView = () => (
  <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
    <div className="flex flex-col md:flex-row gap-16 items-center">
       <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-6xl font-black text-[#1a365d] uppercase tracking-tighter">SOBRE NOSOTROS</h1>
          <p className="text-xl text-gray-600 font-medium">Conoce el propósito, compromiso y transparencia de Verifiko.</p>
       </div>
       <div className="w-full md:w-1/2">
          <img src="/src/assets/images/regenerated_image_1778171671368.jpg" className="w-full rounded-[3rem] shadow-2xl" />
       </div>
    </div>

    <div className="grid md:grid-cols-2 gap-24">
       <div className="space-y-8">
          <div className="w-20 h-20 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white">
             <Calendar className="w-10 h-10" />
          </div>
          <h2 className="text-5xl font-black text-[#1a365d]">Misión</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Ser la plataforma líder en Perú para el empoderamiento ciudadano a través de información política verificada y transparente, promoviendo la participación informada.
          </p>
       </div>
       <div className="space-y-8">
          <div className="w-20 h-20 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white">
             <Briefcase className="w-10 h-10" />
          </div>
          <h2 className="text-5xl font-black text-[#1a365d]">Visión</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Proporcionar a ciudadanos peruanos de todas las edades (especialmente jóvenes a adultos mayores de 18 años) una herramienta accesible y confiable para comparar y entender a los candidatos presidenciales del Perú, basándose en datos verificables, historial de gestión, propuestas y una evaluación rigurosa de aspectos como la ética y la transparencia en el contexto peruano, fomentando un voto consciente y crítico.
          </p>
       </div>
    </div>

    <div className="space-y-8 text-center max-w-4xl mx-auto">
        <div className="flex justify-center">
          <div className="w-16 h-1 bg-[#1E3A8A] mb-8"></div>
        </div>
        <h2 className="text-5xl font-black text-[#1a365d]">Objetivos</h2>
        <p className="text-xl text-gray-600 leading-relaxed">
          Recopilar encuestas digitales dentro de la plataforma web para evaluar cómo la información presentada sobre los candidatos presidenciales influye en la toma de decisiones de los usuarios. Se busca medir la claridad, confiabilidad y utilidad del contenido, promoviendo el voto informado, el análisis crítico y la participación ciudadana mediante resultados reflejados en barras comparativas y estadísticas dentro de la página principal.
        </p>
    </div>
  </div>
);

const ResultView = ({ candidateId, percentage, onBackToStart }: { candidateId: string; percentage: number; onBackToStart: () => void }) => {
  const candidate = CANDIDATES.find(c => c.id === candidateId) || CANDIDATES[1];
  return (
    <div className="max-w-6xl mx-auto py-20 px-4 flex flex-col items-center space-y-12">
      <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl ring-8 ring-white">
        <img src={candidate.image} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-5xl font-black text-gray-900 text-center tracking-tight">Tu Perteneces Al Partido Político</h2>
      
      <div className="w-full flex flex-col md:flex-row rounded-[4rem] overflow-hidden shadow-2xl h-auto md:h-96">
         <div className="w-full md:w-1/2 bg-gradient-to-br from-[#1a365d] to-[#1E3A8A] flex items-center justify-center p-12">
            <span className="text-[10rem] font-bold text-white leading-none tracking-tighter">
               <Counter value={percentage} />%
            </span>
         </div>
         <div className="w-full md:w-1/2 p-12 flex items-center justify-between text-white" style={{ backgroundColor: candidate.color }}>
            <div className="space-y-4">
               <h3 className="text-5xl font-black uppercase">{candidate.name}</h3>
               <p className="text-2xl font-bold tracking-widest">{candidate.party}</p>
            </div>
            <div className="w-48 h-48 bg-black/20 rounded-full flex items-center justify-center p-8 backdrop-blur-sm">
               <img src={candidate.partyImage} className="w-full h-full object-contain brightness-0 invert" />
            </div>
         </div>
      </div>

      <button 
        onClick={onBackToStart}
        className="bg-[#1E3A8A]/30 text-[#1E3A8A] px-16 py-4 rounded-3xl font-black text-xl hover:bg-[#1E3A8A] hover:text-white transition-all uppercase tracking-widest"
      >
        VOLVER A INICIO
      </button>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('inicio');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [quizResult, setQuizResult] = useState<{ candidateId: string; percentage: number } | null>(null);
  const [activeCandidateId, setActiveCandidateId] = useState<string | null>(null);
  const [pollResults, setPollResults] = useState({ sanchez: 0, keiko: 0 });

  // Poll results stay at 0% as requested
  useEffect(() => {
    // We can keep this empty or remove it if not needed for initial state
  }, []);

  const startQuiz = () => {
    setQuizResult(null);
    setView('encuesta');
  };

  const handleQuizComplete = (id: string, pct: number) => {
    setQuizResult({ candidateId: id, percentage: pct });
    // Simulate real-time growth when survey is "sent"
    if (id === 'roberto-sanchez') {
      setPollResults(prev => ({ ...prev, sanchez: Math.min(100, prev.sanchez + 2) }));
    } else {
      setPollResults(prev => ({ ...prev, keiko: Math.min(100, prev.keiko + 2) }));
    }
  };

  const handleSearch = (id: string) => {
    setActiveCandidateId(id);
    setView('candidatos');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header currentView={view} setView={setView} onSearch={handleSearch} />
      
      <main className="min-h-[calc(100vh-16rem)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (quizResult ? '-result' : '')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {view === 'inicio' && <HomeView onStartQuiz={startQuiz} results={pollResults} />}
            {view === 'candidatos' && (
              <CandidatesView 
                onSelectCandidate={setSelectedCandidate} 
                onStartQuiz={startQuiz} 
                onBack={() => setView('inicio')}
                initialCandidateId={activeCandidateId}
              />
            )}
            {view === 'encuesta' && (
              quizResult 
                ? <ResultView candidateId={quizResult.candidateId} percentage={quizResult.percentage} onBackToStart={() => setView('inicio')} />
                : <QuizView onComplete={handleQuizComplete} />
            )}
            {view === 'nosotros' && <AboutView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedCandidate && (
          <CandidateModal 
            candidate={selectedCandidate} 
            onClose={() => setSelectedCandidate(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
