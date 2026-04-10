/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  User, 
  Zap, 
  Eye, 
  ShieldAlert, 
  Target, 
  BookOpen, 
  ChevronRight,
  Flame,
  Moon,
  Heart,
  Ghost,
  Menu,
  X,
  ExternalLink,
  Search,
  Volume2,
  VolumeX,
  Pause,
  Play,
  Settings,
  Palette
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { 
  characters, 
  phases, 
  antiSeducers, 
  victims, 
  masterSummary,
  dailyTips,
  quizQuestions,
  antiSeducerChecker,
  scenarios
} from "./data";
import { SeductionCoach } from './components/SeductionCoach';
import { 
  ArchetypeQuiz, 
  HistoricalHall, 
  AntiSeducerShield, 
  SocialGame, 
  DarkGlossary 
} from './components/ExtraFeatures';

const DailyTip = () => {
  const [tip, setTip] = useState("");

  useEffect(() => {
    const randomTip = dailyTips[Math.floor(Math.random() * dailyTips.length)];
    setTip(randomTip);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gold/10 border border-gold/20 p-4 rounded-xl mb-8 flex items-center gap-4"
    >
      <Sparkles className="w-6 h-6 text-gold shrink-0" />
      <div>
        <div className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">Tip of the Day</div>
        <p className="text-sm text-txt-80 italic">"{tip}"</p>
      </div>
    </motion.div>
  );
};

const Highlight = ({ text, query }: { text: string, query: string }) => {
  if (!query.trim()) return <>{text}</>;
  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === query.toLowerCase() 
          ? <span key={i} className="bg-gold/40 text-txt-90 rounded-sm px-0.5">{part}</span> 
          : part
      )}
    </>
  );
};

const SectionTitle = ({ title, subtitle, urduTitle, ttsText, volume }: { title: string, subtitle?: string, urduTitle?: string, ttsText?: string, volume?: number }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-6xl font-serif text-gold mb-2"
    >
      {title}
    </motion.h2>
    {urduTitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-xl md:text-2xl text-txt-60 font-serif italic"
      >
        {urduTitle}
      </motion.p>
    )}
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-sm text-txt-40 mt-2 uppercase tracking-widest"
      >
        {subtitle}
      </motion.p>
    )}
    {ttsText && (
      <div className="mt-4 flex justify-center">
        <SimpleTTSButton text={ttsText} volume={volume} />
      </div>
    )}
  </div>
);

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (type: string) => {
    const newScores = { ...scores, [type]: (scores[type] || 0) + 1 };
    setScores(newScores);

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const winner = Object.entries(newScores).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
      setResult(winner);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({});
    setResult(null);
  };

  if (result) {
    const char = characters.find(c => c.id === result);
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center p-8 bg-gold/5 border border-gold/20 rounded-2xl">
        <h3 className="text-2xl font-serif text-gold mb-4">Aapka Seducer Type: {char?.name}</h3>
        <p className="text-txt-70 mb-6 italic">{char?.urduName} - {char?.traits}</p>
        <button onClick={resetQuiz} className="px-6 py-2 bg-gold text-dark font-bold rounded-full uppercase tracking-widest text-xs">Dobara Kheleinte</button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 bg-card border border-border rounded-2xl">
      <div className="mb-6">
        <div className="text-[10px] uppercase tracking-widest text-gold mb-2">Sawal {currentStep + 1} of {quizQuestions.length}</div>
        <h3 className="text-xl font-serif text-txt-90">{quizQuestions[currentStep].question}</h3>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {quizQuestions[currentStep].options.map((opt, i) => (
          <button 
            key={i} 
            onClick={() => handleAnswer(opt.type)}
            className="p-4 text-left rounded-xl bg-card border border-border hover:border-gold/50 hover:bg-gold/5 transition-all text-sm text-txt-80"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
};

const AntiSeducerChecker = () => {
  const [checked, setChecked] = useState<number[]>([]);

  const toggle = (i: number) => {
    if (checked.includes(i)) {
      setChecked(checked.filter(id => id !== i));
    } else {
      setChecked([...checked, i]);
    }
  };

  return (
    <div className="p-8 bg-crimson/5 border border-crimson/20 rounded-2xl">
      <h3 className="text-2xl font-serif text-crimson mb-4">Anti-Seducer Checker</h3>
      <p className="text-sm text-txt-50 mb-6 italic">Check karein kahin aap mein ye traits to nahi:</p>
      <div className="space-y-4">
        {antiSeducerChecker.map((item, i) => (
          <button 
            key={i} 
            onClick={() => toggle(i)}
            className={`w-full p-4 text-left rounded-xl border transition-all flex items-center justify-between ${checked.includes(i) ? 'bg-crimson/20 border-crimson text-txt-90' : 'bg-card border-border text-txt-60'}`}
          >
            <span className="text-sm">{item.trait}</span>
            {checked.includes(i) && <ShieldAlert className="w-4 h-4 text-crimson" />}
          </button>
        ))}
      </div>
      {checked.length > 0 && (
        <div className="mt-6 p-4 bg-crimson/10 rounded-lg border border-crimson/20">
          <p className="text-xs text-crimson font-bold uppercase mb-2">Warning:</p>
          <p className="text-xs text-txt-70">Aap ko in traits par kaam karne ki zaroorat hai kyunke ye seduction ko khatam kar dete hain.</p>
        </div>
      )}
    </div>
  );
};

const InteractiveScenarios = () => {
  const [activeScenario, setActiveScenario] = useState<number | null>(null);
  const [result, setResult] = useState<{ text: string, success: boolean } | null>(null);

  const handleOption = (opt: typeof scenarios[0]['options'][0]) => {
    setResult({ text: opt.result, success: opt.success });
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenarios.map((s, i) => (
          <button 
            key={i} 
            onClick={() => { setActiveScenario(i); setResult(null); }}
            className={`p-6 rounded-2xl border text-left transition-all ${activeScenario === i ? 'bg-gold/20 border-gold' : 'bg-card border-border hover:border-gold/30'}`}
          >
            <h4 className="text-lg font-serif text-txt-90 mb-2">{s.title}</h4>
            <p className="text-xs text-txt-40 italic line-clamp-2">{s.context}</p>
          </button>
        ))}
      </div>

      {activeScenario !== null && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 bg-card border border-border rounded-2xl">
          <h3 className="text-xl font-serif text-gold mb-4">{scenarios[activeScenario].title}</h3>
          <p className="text-sm text-txt-70 mb-8 italic">{scenarios[activeScenario].context}</p>
          
          {!result ? (
            <div className="grid grid-cols-1 gap-4">
              {scenarios[activeScenario].options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleOption(opt)}
                  className="p-4 text-left rounded-xl bg-card border border-border hover:border-gold/50 hover:bg-gold/5 transition-all text-sm text-txt-80"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          ) : (
            <div className={`p-6 rounded-xl border ${result.success ? 'bg-green-500/10 border-green-500/30' : 'bg-crimson/10 border-crimson/30'}`}>
              <p className={`text-sm font-bold mb-2 ${result.success ? 'text-green-500' : 'text-crimson'}`}>
                {result.success ? 'Success!' : 'Failed!'}
              </p>
              <p className="text-sm text-txt-80">{result.text}</p>
              <button onClick={() => setResult(null)} className="mt-4 text-xs text-gold underline">Try Again</button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

import { SimpleTTSButton } from './components/SimpleTTSButton';

const CharacterCard = ({ char }: { char: typeof characters[0], key?: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showFull, setShowFull] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(0.8);

  const toggleSpeech = (text: string) => {
    if (isSpeaking) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.volume = volume;
      utterance.lang = 'hi-IN';
      
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const hiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.startsWith('ur'));
        if (hiVoice) utterance.voice = hiVoice;
      }
      
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
      setIsPaused(false);
    }
  };

  return (
    <>
      <motion.div
        id={`char-${char.id}`}
        layout
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setShowFull(true)}
        className="relative group cursor-pointer overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-gold/30"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-serif text-gold">{char.name}</h3>
            <div className="flex items-center gap-2">
              <SimpleTTSButton text={`${char.name}. ${char.urduName}. ${char.traits}`} />
              <User className="w-5 h-5 text-gold/50" />
            </div>
          </div>
          <p className="text-lg font-serif italic text-txt-80 mb-2">{char.urduName}</p>
          <p className="text-sm text-txt-60 mb-4">{char.traits}</p>
          
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 pt-4 border-t border-border"
              >
                <p className="text-xs text-gold/70 italic">Click to read full analysis</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>

      <AnimatePresence>
        {showFull && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/90 backdrop-blur-md"
            onClick={() => setShowFull(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card border border-gold/20 p-8 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div>
                    <h2 className="text-4xl font-serif text-gold">{char.name}</h2>
                    <p className="text-xl font-serif italic text-txt-40">{char.urduName}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => toggleSpeech(`${char.name}. ${char.urduName}. ${char.psychology}. ${char.longDescription}`)}
                        className="p-3 rounded-full bg-gold/10 text-gold hover:bg-gold/20 transition-colors"
                        title={isSpeaking ? (isPaused ? "Resume" : "Pause") : "Listen to Analysis"}
                      >
                        {isSpeaking ? (isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />) : <Volume2 className="w-6 h-6" />}
                      </button>
                      {isSpeaking && (
                        <button 
                          onClick={() => {
                            window.speechSynthesis.cancel();
                            setIsSpeaking(false);
                            setIsPaused(false);
                          }}
                          className="p-3 rounded-full bg-crimson/10 text-crimson hover:bg-crimson/20 transition-colors"
                          title="Stop"
                        >
                          <VolumeX className="w-6 h-6" />
                        </button>
                      )}
                    </div>
                    {isSpeaking && (
                      <div className="flex items-center gap-2 bg-card px-3 py-1 rounded-full border border-border">
                        <Volume2 className="w-3 h-3 text-gold/50" />
                        <input 
                          type="range" 
                          min="0" 
                          max="1" 
                          step="0.1" 
                          value={volume} 
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setVolume(val);
                            // Note: speechSynthesisUtterance volume can't be changed mid-speech in all browsers
                            // but we update it for the next start.
                          }}
                          className="w-16 h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <button onClick={() => setShowFull(false)} className="text-txt-40 hover:text-txt-90">✕</button>
              </div>
              <div className="space-y-6 text-txt-80 leading-relaxed">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gold/60 mb-2">Psychology</h4>
                  <p>{char.psychology}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gold/60 mb-2">Deep Analysis</h4>
                  <p>{char.longDescription}</p>
                </div>
                <div className="p-4 bg-gold/5 border-l-2 border-gold rounded-r-lg italic">
                  <h4 className="text-xs uppercase tracking-widest text-gold/60 mb-2 not-italic">Historical Example</h4>
                  {char.example}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const PhaseSection = ({ phase, index }: { phase: typeof phases[0], index: number, key?: number }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(0.8);

  const toggleSpeech = (text: string) => {
    if (isSpeaking) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.volume = volume;
      utterance.lang = 'hi-IN';
      
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const hiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.startsWith('ur'));
        if (hiVoice) utterance.voice = hiVoice;
      }
      
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
      setIsPaused(false);
    }
  };

  return (
    <div id={`phase-${index}`} className="relative pl-8 pb-12 border-l border-gold/20 last:pb-0">
      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
      >
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-2xl font-serif text-gold">{phase.title}</h3>
          <div className="flex items-center gap-2">
            {isSpeaking && (
              <div className="flex items-center gap-2 bg-card px-2 py-1 rounded-full border border-border">
                <Volume2 className="w-3 h-3 text-gold/50" />
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.1" 
                  value={volume} 
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-12 h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                />
              </div>
            )}
            <button 
              onClick={() => toggleSpeech(`${phase.title}. ${phase.urduTitle}. ${phase.description}`)}
              className="p-2 rounded-full bg-gold/5 text-gold/60 hover:text-gold transition-colors"
              title={isSpeaking ? (isPaused ? "Resume" : "Pause") : "Listen"}
            >
              {isSpeaking ? (isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />) : <Volume2 className="w-4 h-4" />}
            </button>
            {isSpeaking && (
              <button 
                onClick={() => {
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                  setIsPaused(false);
                }}
                className="p-2 rounded-full bg-crimson/5 text-crimson/60 hover:text-crimson transition-colors"
                title="Stop"
              >
                <VolumeX className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <p className="text-lg font-serif italic text-txt-50 mb-2">{phase.urduTitle}</p>
      <p className="text-sm text-txt-40 mb-6 italic">{phase.description}</p>
      
      <div className="space-y-4">
        {phase.steps.map((step, i) => (
          <details key={i} className="group bg-card border border-border rounded-lg overflow-hidden transition-all hover:border-gold/20">
            <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-gold/50">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="text-sm font-medium text-txt-90 group-hover:text-gold transition-colors">{step.name}</h4>
                <SimpleTTSButton text={`${step.name}. ${step.detail}. Strategy: ${step.strategy}. Execution: ${step.execution}`} />
              </div>
              <ChevronRight className="w-4 h-4 text-txt-20 group-open:rotate-90 transition-transform" />
            </summary>
            <div className="px-4 pb-6 pt-0 space-y-4">
              <p className="text-sm text-txt-80 leading-relaxed border-t border-border pt-4">
                {step.detail}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-gold/5 border border-gold/10">
                  <div className="text-[10px] uppercase tracking-widest text-gold mb-2 font-bold">Strategy (Hikmat-e-Amli)</div>
                  <p className="text-xs text-txt-60 leading-relaxed">{step.strategy}</p>
                </div>
                <div className="p-4 rounded-xl bg-crimson/5 border border-crimson/10">
                  <div className="text-[10px] uppercase tracking-widest text-crimson mb-2 font-bold">Execution (Amal)</div>
                  <p className="text-xs text-txt-60 leading-relaxed">{step.execution}</p>
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </motion.div>
  </div>
  );
};

const themes = [
  { id: "default", name: "Classic Dark", class: "" },
  { id: "royal", name: "Royal Gold", class: "theme-royal" },
  { id: "crimson", name: "Midnight Crimson", class: "theme-crimson" },
  { id: "light", name: "Elegant Light", class: "theme-light" },
  { id: "emerald", name: "Emerald Mystery", class: "theme-emerald" },
  { id: "ocean", name: "Ocean Deep", class: "theme-ocean" },
  { id: "sepia", name: "Vintage Sepia", class: "theme-sepia" },
  { id: "cyber", name: "Cyberpunk", class: "theme-cyber" },
  { id: "purple", name: "Midnight Purple", class: "theme-purple" },
  { id: "forest", name: "Forest Bloom", class: "theme-forest" },
];

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMasterSpeaking, setIsMasterSpeaking] = useState(false);
  const [globalVolume, setGlobalVolume] = useState(0.8);
  const [isPaused, setIsPaused] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState("q09njfQmRQg");
  const [isFloating, setIsFloating] = useState(false);
  const [activeTheme, setActiveTheme] = useState(() => localStorage.getItem('app-theme') || "default");
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('app-theme', activeTheme);
    const themeClass = themes.find(t => t.id === activeTheme)?.class || '';
    // Remove all previous theme classes
    themes.forEach(t => {
      if (t.class) document.body.classList.remove(t.class);
    });
    // Add new theme class
    if (themeClass) document.body.classList.add(themeClass);
  }, [activeTheme]);

  useEffect(() => {
    // Warm up speech synthesis
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const resetAudio = () => {
    window.speechSynthesis.cancel();
    setIsMasterSpeaking(false);
    setIsPaused(false);
    // Force a small utterance to "unlock" audio if needed
    const u = new SpeechSynthesisUtterance("");
    window.speechSynthesis.speak(u);
  };

  const toggleMasterSpeech = () => {
    if (isMasterSpeaking) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    } else {
      window.speechSynthesis.cancel();
      const fullText = `${masterSummary.title}. ${masterSummary.urduTitle}. ` + 
        masterSummary.content.map(item => `${item.heading}. ${item.text}`).join(". ");
      
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.volume = globalVolume;
      utterance.lang = 'hi-IN';
      
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const hiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.startsWith('ur'));
        if (hiVoice) utterance.voice = hiVoice;
      }
      
      utterance.onend = () => {
        setIsMasterSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsMasterSpeaking(false);
        setIsPaused(false);
      };
      window.speechSynthesis.speak(utterance);
      setIsMasterSpeaking(true);
      setIsPaused(false);
    }
  };

  const stopAllSpeech = () => {
    window.speechSynthesis.cancel();
    setIsMasterSpeaking(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsSidebarOpen(false);
    }
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results: { id: string, title: string, type: string, section: string }[] = [];

    characters.forEach(c => {
      if (c.name.toLowerCase().includes(q) || c.urduName.toLowerCase().includes(q) || (c.longDescription && c.longDescription.toLowerCase().includes(q))) {
        results.push({ id: `char-${c.id}`, title: c.name, type: 'Character', section: 'Part 1: Characters' });
      }
    });

    phases.forEach((p, i) => {
      if (p.title.toLowerCase().includes(q) || p.urduTitle.toLowerCase().includes(q)) {
        results.push({ id: `phase-${i}`, title: p.title, type: 'Phase', section: 'Part 2: The Process' });
      }
      p.steps.forEach(s => {
        if (s.name.toLowerCase().includes(q) || s.detail.toLowerCase().includes(q)) {
          results.push({ id: `phase-${i}`, title: s.name, type: 'Step', section: `Phase ${i+1}: ${p.title}` });
        }
      });
    });

    return results.slice(0, 10); // Limit results
  }, [searchQuery]);

  return (
    <div className={`min-h-screen bg-[var(--dark)] text-[var(--text-90)] overflow-x-hidden selection:bg-gold/30 selection:text-gold transition-colors duration-500 ${themes.find(t => t.id === activeTheme)?.class}`}>
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="fixed top-6 left-6 z-50 p-2 rounded-full bg-gold/10 border border-gold/20 text-gold xl:hidden"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Sidebar Navigation */}
      <AnimatePresence>
        {(isSidebarOpen || true) && (
          <motion.nav 
            initial={{ x: -300 }}
            animate={{ x: isSidebarOpen ? 0 : (window.innerWidth >= 1280 ? 0 : -300) }}
            className={`fixed left-0 top-0 bottom-0 z-50 w-72 bg-sidebar border-r border-border p-8 flex flex-col gap-8 overflow-y-auto transition-transform duration-300 ${!isSidebarOpen && 'hidden xl:flex'}`}
          >
            <div className="flex items-center justify-between xl:hidden">
              <span className="text-gold font-serif text-xl">Menu</span>
              <button onClick={() => setIsSidebarOpen(false)} className="text-txt-40"><X className="w-6 h-6" /></button>
            </div>

            <div className="space-y-6">
              <div>
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-txt-20" />
                  <input 
                    type="text" 
                    placeholder="Search keywords..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-card border border-border rounded-full py-2 pl-9 pr-4 text-[10px] text-txt-90 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                  {searchQuery && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl overflow-hidden shadow-2xl z-50">
                      {searchResults.length > 0 ? (
                        searchResults.map((res, i) => (
                          <button 
                            key={i}
                            onClick={() => { scrollTo(res.id); setSearchQuery(""); }}
                            className="w-full p-3 text-left hover:bg-card border-b border-border last:border-0 transition-colors"
                          >
                            <div className="text-[8px] text-gold/50 uppercase tracking-widest mb-1">{res.type} • {res.section}</div>
                            <div className="text-[10px] text-txt-80"><Highlight text={res.title} query={searchQuery} /></div>
                          </button>
                        ))
                      ) : (
                        <div className="p-3 text-[10px] text-txt-30 italic">No results found</div>
                      )}
                    </div>
                  )}
                </div>

                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold/50 mb-4">Settings</h4>
                <div className="flex flex-col gap-3 text-xs uppercase tracking-widest text-txt-40 mb-8">
                  <button onClick={resetAudio} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <Volume2 className="w-3 h-3" /> Reset Audio
                  </button>
                </div>

                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold/50 mb-4">Main Sections</h4>
                <div className="flex flex-col gap-3 text-xs uppercase tracking-widest text-txt-40">
                  <button onClick={() => scrollTo('intro')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">01</span> Introduction
                  </button>
                  <button onClick={() => scrollTo('characters')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">02</span> Characters
                  </button>
                  <button onClick={() => scrollTo('quiz')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">03</span> Seducer Quiz
                  </button>
                  <button onClick={() => scrollTo('process')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">04</span> The Process
                  </button>
                  <button onClick={() => scrollTo('scenarios')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">05</span> Scenarios
                  </button>
                  <button onClick={() => scrollTo('victims')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">06</span> Victims & Anti
                  </button>
                  <button onClick={() => scrollTo('conclusion')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">07</span> Conclusion
                  </button>
                  <button onClick={() => scrollTo('book')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">08</span> Original Book
                  </button>
                  <button onClick={() => scrollTo('audio-summary')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">09</span> Hindi Audio
                  </button>
                  <button onClick={() => scrollTo('mastery-tools')} className="hover:text-gold transition-colors text-left flex items-center gap-2">
                    <span className="text-[8px] opacity-30">10</span> Mastery Tools
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold/50 mb-4">Part 1: Characters</h4>
                <div className="flex flex-col gap-2 text-[10px] text-txt-30">
                  {characters.map(char => (
                    <button 
                      key={char.id} 
                      onClick={() => scrollTo(`char-${char.id}`)}
                      className="hover:text-gold transition-colors text-left pl-2 border-l border-border hover:border-gold/30 py-1"
                    >
                      {char.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold/50 mb-4">Part 2: The Process</h4>
                <div className="flex flex-col gap-2 text-[10px] text-txt-30">
                  {phases.map((phase, i) => (
                    <button 
                      key={i} 
                      onClick={() => scrollTo(`phase-${i}`)}
                      className="hover:text-gold transition-colors text-left pl-2 border-l border-border hover:border-gold/30 py-1"
                    >
                      {phase.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-border space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-txt-40">
                    <span>TTS Volume</span>
                    <span>{Math.round(globalVolume * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={globalVolume} 
                    onChange={(e) => setGlobalVolume(parseFloat(e.target.value))}
                    className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                  />
                </div>

                <button 
                  onClick={stopAllSpeech}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-crimson/10 text-crimson border border-crimson/20 text-[10px] uppercase tracking-widest hover:bg-crimson/20 transition-all"
                >
                  <VolumeX className="w-3 h-3" />
                  Stop All Audio
                </button>

                <a 
                  href="https://ia803203.us.archive.org/20/items/the-art-of-seduction-robert-greene/the-art-of-seduction-robert-greene.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gold/60 hover:text-gold transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Read Original PDF
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="xl:pl-72">
        {/* Floating Theme Switcher */}
        <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsThemeOpen(!isThemeOpen)}
            className="p-3 rounded-full bg-gold/10 backdrop-blur-md border border-gold/30 text-gold shadow-lg hover:bg-gold/20 transition-all"
            title="Change Theme"
          >
            <Palette className="w-6 h-6" />
          </motion.button>

          <AnimatePresence>
            {isThemeOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="p-4 rounded-2xl bg-card backdrop-blur-xl border border-border shadow-2xl w-64"
              >
                <div className="text-[10px] uppercase tracking-widest text-gold font-bold mb-4 flex items-center justify-between">
                  <span>Select Theme</span>
                  <button onClick={() => setIsThemeOpen(false)} className="text-txt-40 hover:text-gold">✕</button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setActiveTheme(t.id);
                        // Optional: close on select for mobile
                        if (window.innerWidth < 768) setIsThemeOpen(false);
                      }}
                      className={`group relative aspect-square rounded-xl border-2 transition-all flex items-center justify-center ${activeTheme === t.id ? 'border-gold scale-110 shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'border-border hover:border-gold/50'}`}
                      title={t.name}
                      style={{ 
                        background: t.id === 'default' ? '#0A0A0A' : 
                                   t.id === 'royal' ? '#2C1E0F' : 
                                   t.id === 'crimson' ? '#1A0000' : 
                                   t.id === 'light' ? '#FDF5E6' : 
                                   t.id === 'emerald' ? '#013220' :
                                   t.id === 'ocean' ? '#001F3F' :
                                   t.id === 'sepia' ? '#D2B48C' : 
                                   t.id === 'purple' ? '#1A0B2E' :
                                   t.id === 'forest' ? '#0B1A0F' : '#050505' 
                      }}
                    >
                      {activeTheme === t.id && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full border-2 border-card" />
                      )}
                      <div className="opacity-0 group-hover:opacity-100 absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-black/80 text-[8px] text-white whitespace-nowrap pointer-events-none transition-opacity">
                        {t.name}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div 
          style={{ y: scrollY * 0.5 }}
          className="absolute inset-0 z-0 opacity-30"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#8B0000_0%,transparent_70%)]" />
        </motion.div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-9xl font-serif text-gold mb-4 tracking-tighter">
              The Art of <br />
              <span className="italic">Seduction</span>
            </h1>
            <p className="text-2xl md:text-4xl font-serif italic text-txt-60 mb-8">
              Robert Greene ki Deep Research Analysis
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 text-gold text-sm uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              Psychological Warfare
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card text-txt-60 text-sm uppercase tracking-widest">
              <Moon className="w-4 h-4" />
              Social Power
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-txt-20"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold/50 to-transparent mx-auto mb-2" />
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to Explore</span>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        <DailyTip />
        {/* Introduction Section */}
        <section id="intro" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionTitle 
              title="Introduction" 
              urduTitle="Zehni Jang ka Fan" 
              subtitle="The Psychological Study"
              ttsText={`Introduction. ${masterSummary.content.map(c => `${c.heading}. ${c.text}`).join(" ")}`}
              volume={globalVolume}
            />
            <div className="space-y-6 text-lg text-txt-70 leading-relaxed">
              <p>
                Robert Greene ki mashhoor kitab <span className="text-gold italic">"The Art of Seduction"</span> koi aam romantic guide nahi hai, balkay ye Psychological Manipulation aur Social Power ka ek gehra mutala (study) hai.
              </p>
              <div className="p-4 rounded-xl bg-gold/5 border border-gold/20 flex items-center gap-4">
                <Volume2 className="w-8 h-8 text-gold animate-pulse" />
                <p className="text-sm text-txt-60 italic">
                  Ab aap kisi bhi chapter ki analysis audio mein sun sakte hain. Bas <span className="text-gold">"Listen"</span> button par click karein.
                </p>
              </div>
              <p>
                Greene ke mutabiq, seduction ek <span className="text-crimson font-medium">"psychological warfare"</span> (zehni jang) hai jahan aap dusre ke dimag par qabza karte hain. Ye kitab sahi ya ghalat ki baat nahi karti, ye sirf kamyabi ki baat karti hai.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-2xl overflow-hidden border border-gold/20"
          >
            <img 
              src="https://picsum.photos/seed/mystery/800/800" 
              alt="Art of Seduction" 
              className="object-cover w-full h-full opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          </motion.div>
        </section>

        {/* Characters Section */}
        <section id="characters">
          <SectionTitle 
            title="The 9 Characters" 
            urduTitle="Seductive Kirdar" 
            subtitle="Identify Your Energy"
            ttsText={`The 9 Characters. Identify Your Energy. ${characters.map(c => c.name).join(", ")}`}
            volume={globalVolume}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters.map((char) => (
              <CharacterCard key={char.id} char={char} />
            ))}
          </div>
        </section>
        
        {/* Quiz Section */}
        <section id="quiz" className="py-12">
          <SectionTitle 
            title="Aap Kaunse Seducer Hain?" 
            urduTitle="Apni Energy Pehchanein" 
            subtitle="Take the Seductive Personality Test"
            ttsText="Aap Kaunse Seducer Hain? Take the Seductive Personality Test to identify your natural energy."
            volume={globalVolume}
          />
          <div className="max-w-2xl mx-auto">
            <Quiz />
          </div>
        </section>

        {/* The Process Section */}
        <section id="process" className="relative">
          <SectionTitle 
            title="The 24 Maneuvers" 
            urduTitle="Seductive Marhalay" 
            subtitle="The 4 Phases of Influence"
            ttsText={`The 24 Maneuvers. The 4 Phases of Influence. ${phases.map(p => p.title).join(", ")}`}
            volume={globalVolume}
          />
          <div className="max-w-4xl mx-auto">
            {phases.map((phase, idx) => (
              <PhaseSection key={idx} phase={phase} index={idx} />
            ))}
          </div>
        </section>

        {/* Scenarios Section */}
        <section id="scenarios" className="py-12">
          <SectionTitle 
            title="Interactive Scenarios" 
            urduTitle="Amali Misalein" 
            subtitle="Apply the tactics in real-life situations"
            ttsText="Interactive Scenarios. Apply the tactics in real-life situations and see the results."
            volume={globalVolume}
          />
          <div className="max-w-4xl mx-auto">
            <InteractiveScenarios />
          </div>
        </section>

        {/* Anti-Seducers & Victims */}
        <section id="victims" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-crimson/5 border border-crimson/20"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-8 h-8 text-crimson" />
                  <h3 className="text-3xl font-serif text-crimson">The Anti-Seducers</h3>
                </div>
                <SimpleTTSButton text={`The Anti-Seducers. Jo log apni fitrat ki wajah se logon ko door bhagate hain. ${antiSeducers.map(a => `${a.name}. ${a.description}`).join(". ")}`} />
              </div>
              <p className="text-txt-60 mb-8 italic">Jo log apni fitrat ki wajah se logon ko door bhagate hain.</p>
              <div className="space-y-6">
                {antiSeducers.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xl font-serif text-txt-90 group-hover:text-crimson transition-colors">{item.name}</h4>
                      <SimpleTTSButton text={`${item.name}. ${item.description}`} />
                    </div>
                    <p className="text-sm text-txt-50">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-gold/5 border border-gold/20"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-gold" />
                  <h3 className="text-3xl font-serif text-gold">The Victims</h3>
                </div>
                <SimpleTTSButton text={`The Victims. Woh log jo asani se seduce ho jate hain. ${victims.map(v => `${v.name}. ${v.description}`).join(". ")}`} />
              </div>
              <p className="text-txt-60 mb-8 italic">Woh log jo asani se seduce ho jate hain.</p>
              <div className="space-y-6 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                {victims.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xl font-serif text-txt-90 group-hover:text-gold transition-colors">{item.name}</h4>
                      <SimpleTTSButton text={`${item.name}. ${item.description}`} />
                    </div>
                    <p className="text-sm text-txt-50">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="max-w-3xl mx-auto">
            <AntiSeducerChecker />
          </div>
        </section>

        {/* Original Book Section */}
        <section id="book" className="py-24">
          <SectionTitle 
            title="The Original Book" 
            urduTitle="Asal Kitab" 
            subtitle="Read the full text by Robert Greene"
            ttsText="The Original Book. You can read the full text by Robert Greene using the reader below or download the PDF."
            volume={globalVolume}
          />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full space-y-6"
          >
            <div className="w-full h-[800px] rounded-2xl overflow-hidden border border-border bg-card shadow-2xl relative">
              <iframe 
                src="https://archive.org/embed/the-art-of-seduction-robert-greene" 
                className="w-full h-full"
                title="The Art of Seduction Reader"
                allowFullScreen
              />
              <div className="absolute top-4 right-4 pointer-events-none">
                <div className="px-3 py-1 rounded-full bg-gold/20 backdrop-blur-md border border-gold/30 text-[10px] text-gold uppercase tracking-widest">
                  Official Reader
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <p className="text-txt-40 text-sm italic">
                Agar upar wali kitab load nahi ho rahi, to neeche diye gaye button par click karein:
              </p>
              <a 
                href="https://ia803203.us.archive.org/20/items/the-art-of-seduction-robert-greene/the-art-of-seduction-robert-greene.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-gold text-dark font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                <ExternalLink className="w-5 h-5" />
                Open PDF in New Tab
              </a>
            </div>
          </motion.div>
        </section>

        {/* Hindi Audio Summary Section */}
        <section id="audio-summary" className="py-24">
          <SectionTitle 
            title="Hindi Audio Library" 
            urduTitle="Hindi Audio Khulasa" 
            subtitle="Listen to the book summary or full audiobook in Hindi"
            ttsText="Hindi Audio Library. Listen to the book summary or full audiobook in Hindi using the YouTube player below."
            volume={globalVolume}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <button 
              onClick={() => setActiveVideoId("q09njfQmRQg")}
              className={`p-6 rounded-2xl border transition-all text-left ${activeVideoId === "q09njfQmRQg" ? 'bg-gold/20 border-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]' : 'bg-card border-border hover:border-gold/30'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Play className={`w-5 h-5 ${activeVideoId === "q09njfQmRQg" ? 'text-gold' : 'text-txt-40'}`} />
                <span className="text-xs uppercase tracking-widest text-gold font-bold">Option 1</span>
              </div>
              <h4 className="text-xl font-serif text-txt-90 mb-2">Detailed Summary</h4>
              <p className="text-sm text-txt-40 italic">By GIGL - 25 Minutes analysis of core concepts.</p>
            </button>

            <button 
              onClick={() => setActiveVideoId("4l0X8QuCuMs")}
              className={`p-6 rounded-2xl border transition-all text-left ${activeVideoId === "4l0X8QuCuMs" ? 'bg-crimson/20 border-crimson shadow-[0_0_20px_rgba(139,0,0,0.2)]' : 'bg-card border-border hover:border-crimson/30'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Play className={`w-5 h-5 ${activeVideoId === "4l0X8QuCuMs" ? 'text-crimson' : 'text-txt-40'}`} />
                <span className="text-xs uppercase tracking-widest text-crimson font-bold">Option 2</span>
              </div>
              <h4 className="text-xl font-serif text-txt-90 mb-2">Full Audiobook</h4>
              <p className="text-sm text-txt-40 italic">Complete reading of the book in Hindi.</p>
            </button>

            <button 
              onClick={() => setActiveVideoId("PLmzFz4GuQg-ok0Ol7vixcraOhp34AAf-H")}
              className={`p-6 rounded-2xl border transition-all text-left ${activeVideoId === "PLmzFz4GuQg-ok0Ol7vixcraOhp34AAf-H" ? 'bg-gold/20 border-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]' : 'bg-card border-border hover:border-gold/30'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Play className={`w-5 h-5 ${activeVideoId === "PLmzFz4GuQg-ok0Ol7vixcraOhp34AAf-H" ? 'text-gold' : 'text-txt-40'}`} />
                <span className="text-xs uppercase tracking-widest text-gold font-bold">Option 3</span>
              </div>
              <h4 className="text-xl font-serif text-txt-90 mb-2">Audiobook Playlist</h4>
              <p className="text-sm text-txt-40 italic">Chapter by chapter breakdown.</p>
            </button>
          </div>

          <motion.div 
            key={activeVideoId}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full aspect-video rounded-2xl overflow-hidden border border-border bg-card shadow-2xl relative transition-all duration-500 ${isFloating ? 'fixed bottom-8 right-8 w-80 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-gold/30' : ''}`}
          >
            <iframe 
              src={activeVideoId.startsWith('PL') 
                ? `https://www.youtube.com/embed/videoseries?list=${activeVideoId}` 
                : `https://www.youtube.com/embed/${activeVideoId}?autoplay=1`} 
              className="w-full h-full"
              title="The Art of Seduction Hindi Audio"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            
            <div className="absolute top-4 left-4 flex gap-2">
              <button 
                onClick={() => setIsFloating(!isFloating)}
                className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-border text-[10px] text-txt-90 uppercase tracking-widest hover:bg-gold/40 transition-colors"
              >
                {isFloating ? 'Dock Player' : 'Floating Mode'}
              </button>
            </div>

            <div className="absolute top-4 right-4 pointer-events-none">
              <div className="px-3 py-1 rounded-full bg-gold/20 backdrop-blur-md border border-gold/30 text-[10px] text-gold uppercase tracking-widest">
                Playing Now
              </div>
            </div>
          </motion.div>
          
          {!isFloating && (
            <p className="mt-6 text-center text-txt-40 text-sm italic">
              Aap video ko "Floating Mode" mein daal kar baki chapters bhi parh sakte hain.
            </p>
          )}
        </section>

        {/* Deep Insights */}
        <section id="conclusion" className="space-y-24 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="p-3 rounded-full bg-gold/10 text-gold">
                  <BookOpen className="w-8 h-8" />
                </div>
              </div>
              <SectionTitle 
                title="Nateeja & Conclusion" 
                urduTitle="Conclusion" 
                subtitle="Final Thoughts"
                ttsText={`Conclusion. ${masterSummary.content.map(c => `${c.heading}. ${c.text}`).join(" ")}`}
                volume={globalVolume}
              />
              <div className="text-xl text-txt-70 leading-relaxed italic">
                "Log haqiqat se zyada khuwabon (fantasies) aur tawajjo (attention) ke bhookay hote hain."
              </div>
              <p className="text-txt-50 leading-relaxed">
                Robert Greene ki ye kitab Ethics (akhlaqiyat) par nahi, balkay Results (nataij) par mabni hai. Iska maqsad ye samjhana hai ke insani talluqat mein "power" kaise kaam karti hai. Chahe aap kisi ko seduce karna chahein ya na, ye kitab aap ko dusron ke fareb (manipulation) se bachne mein madad de sakti hai.
              </p>
              
              <div className="pt-12 flex justify-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-serif text-gold">9</div>
                  <div className="text-[10px] uppercase tracking-widest text-txt-40">Characters</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif text-gold">24</div>
                  <div className="text-[10px] uppercase tracking-widest text-txt-40">Steps</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif text-gold">4</div>
                  <div className="text-[10px] uppercase tracking-widest text-txt-40">Phases</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Master Summary Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-gold/10 via-transparent to-crimson/5 border border-border relative group"
          >
            <div className="flex items-center justify-center gap-4 absolute top-6 right-6">
              {isMasterSpeaking && (
                <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-border">
                  <Volume2 className="w-3 h-3 text-gold/50" />
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={globalVolume} 
                    onChange={(e) => setGlobalVolume(parseFloat(e.target.value))}
                    className="w-16 h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                  />
                </div>
              )}
              <button 
                onClick={toggleMasterSpeech}
                className="p-4 rounded-full bg-gold/10 text-gold hover:bg-gold/20 transition-all shadow-lg border border-gold/20"
                title={isMasterSpeaking ? (isPaused ? "Resume" : "Pause") : "Listen to Master Summary"}
              >
                {isMasterSpeaking ? (isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />) : <Volume2 className="w-6 h-6" />}
              </button>
              {isMasterSpeaking && (
                <button 
                  onClick={stopAllSpeech}
                  className="p-4 rounded-full bg-crimson/10 text-crimson hover:bg-crimson/20 transition-all shadow-lg border border-crimson/20"
                  title="Stop"
                >
                  <VolumeX className="w-6 h-6" />
                </button>
              )}
            </div>

            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-5xl font-serif text-gold mb-4">{masterSummary.title}</h3>
              <p className="text-xl font-serif italic text-txt-40">{masterSummary.urduTitle}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {masterSummary.content.map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif text-sm">
                      {i + 1}
                    </div>
                    <h4 className="text-xl font-serif text-txt-90">{item.heading}</h4>
                  </div>
                  <p className="text-sm text-txt-60 leading-relaxed pl-12">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Mastery Tools Section */}
      <section id="mastery-tools" className="py-24 px-4 md:px-12 max-w-7xl mx-auto space-y-24">
        <SectionTitle 
          title="Mastery Tools" 
          urduTitle="Maharat ke Auzaar"
          subtitle="Advanced psychological tools for the modern seducer"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ArchetypeQuiz />
          <SocialGame />
        </div>

        <HistoricalHall />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AntiSeducerShield />
          <DarkGlossary />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 text-center text-txt-30 text-xs uppercase tracking-[0.4em]">
        The Art of Seduction • Deep Analysis • Roman Urdu
      </footer>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
        <div className="absolute top-1/4 -left-24 w-96 h-96 bg-crimson/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
      </div>
      <SeductionCoach />
      </div>
    </div>
  );
}
