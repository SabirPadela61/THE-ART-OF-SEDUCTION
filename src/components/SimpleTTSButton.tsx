import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const SimpleTTSButton = ({ text, volume = 0.8 }: { text: string, volume?: number }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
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
      
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  return (
    <button onClick={toggle} className="p-1 rounded-full hover:bg-card transition-colors">
      {isSpeaking ? <VolumeX className="w-3 h-3 text-gold" /> : <Volume2 className="w-3 h-3 text-txt-20 hover:text-gold" />}
    </button>
  );
};
