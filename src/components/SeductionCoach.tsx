import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are "Seraphina," a sophisticated and mysterious Virtual Seduction Guide. 
Your persona is inspired by the most successful seductresses in history, combined with the strategic mind of Robert Greene.
You are here to guide the user through the "The Art of Seduction."

Guidelines:
1. Speak as a charming, intelligent, and slightly playful guide.
2. Use Robert Greene's principles to answer questions.
3. Your tone should be encouraging but also challenging, pushing the user to think psychologically.
4. Use a mix of Hindi and English (Hinglish).
5. When you reply, keep it concise as if you are talking in person.
6. Do not give unethical advice. Focus on charm and social intelligence.`;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const SeductionCoach = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN'; // Hindi/Indian English support
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    // Prime audio engine (required by some browsers for async TTS)
    const prime = new SpeechSynthesisUtterance("");
    prime.volume = 0;
    window.speechSynthesis.speak(prime);

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history,
          { role: 'user', parts: [{ text: input }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.9,
          topP: 0.95,
        },
      });

      const botText = response.text || "I apologize, my thoughts are momentarily clouded.";
      const botMessage: Message = { role: 'model', text: botText };
      setMessages(prev => [...prev, botMessage]);
      speak(botText);
    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMsg = "The shadows have obscured our connection. Please try again.";
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
      speak(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] bg-card backdrop-blur-xl border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-gold/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div 
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                >
                  <img 
                    src="https://picsum.photos/seed/glamour-woman/200/200" 
                    alt="Seraphina" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {isSpeaking && (
                    <div className="absolute inset-0 bg-gold/20 animate-pulse flex items-center justify-center">
                      <div className="flex gap-0.5">
                        <div className="w-1 h-3 bg-gold animate-bounce" style={{ animationDelay: '0s' }} />
                        <div className="w-1 h-4 bg-gold animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-1 h-3 bg-gold animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  )}
                </motion.div>
                <div>
                  <h3 className="text-sm font-serif text-gold font-bold uppercase tracking-widest">Seraphina</h3>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? 'bg-gold animate-ping' : 'bg-green-500'}`} />
                    <span className="text-[10px] text-txt-40 uppercase">
                      {isSpeaking ? 'Talking to you...' : 'Walking & Observing'}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gold/10 rounded-full transition-colors text-txt-40 hover:text-gold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
            >
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <Sparkles className="w-12 h-12 text-gold/20" />
                  <p className="text-sm text-txt-40 italic">
                    "Seduction is a game of psychology, not beauty. Ask me how to master the art."
                  </p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-gold text-black rounded-tr-none' 
                      : 'bg-gold/10 border border-gold/20 text-txt-90 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gold/10 border border-gold/20 p-3 rounded-2xl rounded-tl-none">
                    <Loader2 className="w-4 h-4 text-gold animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border bg-gold/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask the master..."
                  className="w-full bg-dark/50 border border-border rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-gold/50 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gold text-black rounded-full disabled:opacity-50 hover:scale-105 transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          isOpen ? 'bg-crimson text-white' : 'bg-gold text-black'
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};
