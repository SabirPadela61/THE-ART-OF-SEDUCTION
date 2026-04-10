import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  ShieldCheck, 
  Gamepad2, 
  BookText, 
  ChevronRight, 
  Star, 
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  History
} from 'lucide-react';
import { SimpleTTSButton } from './SimpleTTSButton';
import { historicalSeducers, glossaryTerms, antiSeducerTraits, socialScenarios } from '../extraData';

// 1. Seduction Archetype Quiz
export const ArchetypeQuiz = () => {
  const [step, setStep] = useState(-1);
  const [scores, setScores] = useState<Record<string, number>>({});
  
  const questions = [
    { q: "Aapka style kaisa hai?", options: [
      { text: "Bold and Dramatic", type: "Siren" },
      { text: "Subtle and Mysterious", type: "Coquette" },
      { text: "Natural and Childlike", type: "Natural" },
      { text: "Intellectual and Sharp", type: "Charismatic" }
    ]},
    { q: "Aap logon ko kaise attract karte hain?", options: [
      { text: "By making them feel special", type: "Ideal Lover" },
      { text: "By being unpredictable", type: "Coquette" },
      { text: "By showing intense passion", type: "Rake" },
      { text: "By being a bit distant", type: "Dandy" }
    ]}
  ];

  const handleAnswer = (type: string) => {
    setScores(prev => ({ ...prev, [type]: (prev[type] || 0) + 1 }));
    setStep(step + 1);
  };

  const getResult = () => {
    const sorted = Object.entries(scores).sort((a, b) => (b[1] as number) - (a[1] as number));
    return sorted[0]?.[0] || "The Natural";
  };

  return (
    <div className="p-8 bg-card border border-border rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-gold" />
          <h3 className="text-2xl font-serif text-gold">Archetype Quiz</h3>
        </div>
        <SimpleTTSButton text="Seduction Archetype Quiz. Pehchaniye apna asli seductive character. Kya aap Siren hain ya phir ek Rake?" />
      </div>

      {step === -1 ? (
        <div className="text-center space-y-6">
          <p className="text-txt-60 italic">"Pehchaniye apna asli seductive character. Kya aap Siren hain ya phir ek Rake?"</p>
          <button 
            onClick={() => setStep(0)}
            className="px-8 py-3 bg-gold text-black rounded-full font-bold hover:scale-105 transition-transform"
          >
            Start Quiz
          </button>
        </div>
      ) : step < questions.length ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-xl text-txt-90 font-serif">{questions[step].q}</h4>
            <SimpleTTSButton text={questions[step].q} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[step].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.type)}
                className="p-4 text-left rounded-xl border border-border hover:border-gold/50 hover:bg-gold/5 transition-all text-txt-80"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center space-y-6">
          <div className="text-sm uppercase tracking-widest text-gold">Aapka Result:</div>
          <h4 className="text-4xl font-serif text-txt-90">{getResult()}</h4>
          <p className="text-txt-60">Aapki fitrat is character se milti hai. Iske baare mein mazeed parhein characters section mein.</p>
          <SimpleTTSButton text={`Aapka Result hai ${getResult()}. Aapki fitrat is character se milti hai.`} />
          <button 
            onClick={() => { setStep(-1); setScores({}); }}
            className="text-gold hover:underline block mx-auto"
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
};

// 2. Historical Hall of Fame
export const HistoricalHall = () => (
  <div className="space-y-8">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-3">
        <History className="w-6 h-6 text-gold" />
        <h3 className="text-2xl font-serif text-gold">Historical Hall of Fame</h3>
      </div>
      <SimpleTTSButton text="Historical Hall of Fame. Profiles of history's greatest seducers." />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {historicalSeducers.map((s, i) => (
        <motion.div 
          key={i}
          whileHover={{ y: -5 }}
          className="group relative overflow-hidden rounded-2xl bg-card border border-border"
        >
          <img src={s.image} alt={s.name} className="w-full h-48 object-cover opacity-50 group-hover:opacity-70 transition-opacity" referrerPolicy="no-referrer" />
          <div className="p-6">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-xl font-serif text-gold">{s.name}</h4>
              <SimpleTTSButton text={`${s.name}. ${s.title}. ${s.description}. Master Tactic: ${s.tactic}`} />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-txt-40 mb-3">{s.title}</div>
            <p className="text-sm text-txt-60 mb-4">{s.description}</p>
            <div className="p-3 bg-gold/5 border border-gold/20 rounded-lg">
              <div className="text-[10px] uppercase text-gold font-bold mb-1">Master Tactic:</div>
              <div className="text-xs text-txt-80">{s.tactic}</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

// 3. The "Anti-Seducer" Shield
export const AntiSeducerShield = () => (
  <div className="p-8 bg-card border border-border rounded-2xl">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-6 h-6 text-crimson" />
        <h3 className="text-2xl font-serif text-gold">The Anti-Seducer Shield</h3>
      </div>
      <SimpleTTSButton text="The Anti-Seducer Shield. Learn to identify and defend against anti-seductive traits." />
    </div>
    <div className="space-y-6">
      {antiSeducerTraits.map((t, i) => (
        <div key={i} className="p-4 border-l-4 border-crimson bg-crimson/5 rounded-r-xl">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-lg font-serif text-txt-90">{t.trait}</h4>
            <SimpleTTSButton text={`${t.trait}. ${t.description}. Defense Strategy: ${t.defense}`} />
          </div>
          <p className="text-sm text-txt-60 mb-3">{t.description}</p>
          <div className="text-xs text-crimson font-bold uppercase">Defense Strategy:</div>
          <p className="text-xs text-txt-80 italic">{t.defense}</p>
        </div>
      ))}
    </div>
  </div>
);

// 4. Interactive "Social Game"
export const SocialGame = () => {
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string, correct: boolean } | null>(null);

  const handleChoice = (correct: boolean, result: string) => {
    setFeedback({ text: result, correct });
  };

  return (
    <div className="p-8 bg-card border border-border rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Gamepad2 className="w-6 h-6 text-gold" />
          <h3 className="text-2xl font-serif text-gold">Social Mastery Game</h3>
        </div>
        <SimpleTTSButton text="Social Mastery Game. Test your seductive instincts in real-world scenarios." />
      </div>

      <AnimatePresence mode="wait">
        {!feedback ? (
          <motion.div 
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm text-gold uppercase tracking-widest">Scenario {current + 1}</div>
              <SimpleTTSButton text={`${socialScenarios[current].title}. ${socialScenarios[current].context}`} />
            </div>
            <h4 className="text-xl font-serif text-txt-90">{socialScenarios[current].title}</h4>
            <p className="text-sm text-txt-60 italic">{socialScenarios[current].context}</p>
            <div className="grid grid-cols-1 gap-3">
              {socialScenarios[current].options.map((opt, i) => (
                <div
                  key={i}
                  className="group/opt p-4 text-left rounded-xl border border-border hover:border-gold/50 hover:bg-gold/5 transition-all text-sm text-txt-80 flex items-center justify-between cursor-pointer"
                  onClick={() => handleChoice(opt.correct, opt.result)}
                >
                  <span className="flex-grow">{opt.text}</span>
                  <div onClick={(e) => e.stopPropagation()}>
                    <SimpleTTSButton text={opt.text} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="feedback"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-8"
          >
            {feedback.correct ? (
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
            ) : (
              <XCircle className="w-16 h-16 text-crimson mx-auto" />
            )}
            <h4 className={`text-2xl font-serif ${feedback.correct ? 'text-green-500' : 'text-crimson'}`}>
              {feedback.correct ? 'Masterful Move!' : 'Fatal Error!'}
            </h4>
            <p className="text-txt-60">{feedback.text}</p>
            <SimpleTTSButton text={`${feedback.correct ? 'Masterful Move!' : 'Fatal Error!'} ${feedback.text}`} />
            <button 
              onClick={() => {
                setFeedback(null);
                if (feedback.correct && current < socialScenarios.length - 1) {
                  setCurrent(current + 1);
                } else if (!feedback.correct) {
                  // retry
                } else {
                  setCurrent(0); // reset
                }
              }}
              className="px-8 py-3 bg-gold text-black rounded-full font-bold block mx-auto"
            >
              {feedback.correct ? (current < socialScenarios.length - 1 ? 'Next Scenario' : 'Play Again') : 'Try Again'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// 5. Dark Psychology Glossary
export const DarkGlossary = () => (
  <div className="p-8 bg-card border border-border rounded-2xl">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <BookText className="w-6 h-6 text-gold" />
        <h3 className="text-2xl font-serif text-gold">Dark Psychology Glossary</h3>
      </div>
      <SimpleTTSButton text="Dark Psychology Glossary. Key terms and definitions from the art of seduction." />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {glossaryTerms.map((g, i) => (
        <div key={i} className="p-4 rounded-xl bg-dark/30 border border-border hover:border-gold/30 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <div className="text-gold font-bold">{g.term}</div>
            <SimpleTTSButton text={`${g.term}. ${g.definition}`} />
          </div>
          <p className="text-xs text-txt-60 leading-relaxed">{g.definition}</p>
        </div>
      ))}
    </div>
  </div>
);
