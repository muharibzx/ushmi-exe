import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { ROTATING_FLOWER_MESSAGES } from '../../data/birthdayPack';

interface GoldenFlowerSignatureProps {
  onPlayTone?: (kind: 'click' | 'chime' | 'success' | 'alert') => void;
  onTriggerConfetti?: () => void;
}

export const GoldenFlowerSignature: React.FC<GoldenFlowerSignatureProps> = ({
  onPlayTone,
  onTriggerConfetti,
}) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isSparkling, setIsSparkling] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % ROTATING_FLOWER_MESSAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    setIsSparkling(true);
    onPlayTone?.('chime');
    onTriggerConfetti?.();
    setMessageIndex((prev) => (prev + 1) % ROTATING_FLOWER_MESSAGES.length);
    setTimeout(() => setIsSparkling(false), 1200);
  };

  return (
    <div className="fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2">
      {/* Tooltip bubble showing rotating message */}
      <div
        className={`hidden sm:block transition-all duration-300 transform ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-85 translate-x-1'
        } bg-[#FFF9F0]/95 border border-[#C5A477]/50 shadow-md backdrop-blur-md rounded-2xl px-3.5 py-1.5 text-xs text-[#493746] font-medium tracking-wide`}
      >
        <span className="text-[#C5A477] mr-1">✦</span>
        {ROTATING_FLOWER_MESSAGES[messageIndex]}
      </div>

      {/* Golden Flower button */}
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Golden flower birthday signature - Tap for extra sparkle"
        title={ROTATING_FLOWER_MESSAGES[messageIndex]}
        className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#C5A477] bg-gradient-to-br from-[#FFF9F0] via-[#E8D5BB] to-[#C5A477]/80 text-[#493746] shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
          isSparkling ? 'animate-gold-glow scale-110 rotate-45' : 'hover:shadow-[#C5A477]/40 hover:shadow-xl'
        }`}
      >
        <span className="text-xl select-none">❀</span>
        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#76566A] text-[#FFF9F0] text-[9px] font-bold">
          <Sparkles className="h-2.5 w-2.5" />
        </span>
      </button>
    </div>
  );
};
