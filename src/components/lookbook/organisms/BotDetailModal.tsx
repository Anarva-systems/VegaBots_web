import React, { useState } from 'react';
import { BotData, COLOR_MAP } from '../../../data/botsData';
import { VegaBot3DFigurine } from '../molecules/VegaBot3DFigurine';
import { BotPill } from '../atoms/BotPill';

interface BotDetailModalProps {
  bot: BotData | null;
  onClose: () => void;
}

export const BotDetailModal: React.FC<BotDetailModalProps> = ({ bot, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!bot) return null;

  const color = COLOR_MAP[bot.colorName] || COLOR_MAP.green;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(bot.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Receipt / Slip Style Card */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl border border-black/20 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        <div
          className="h-1.5 w-full bg-repeating-linear-gradient"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, #000 0px, #000 6px, transparent 6px, transparent 12px)',
          }}
        />

        <div className="p-6 sm:p-8">
          {/* Top Bar with Number & Close */}
          <div className="flex items-center justify-between text-xs font-mono text-black/50 mb-4">
            <span className="uppercase tracking-widest">
              AGENT SPECS // #{bot.number}
            </span>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center border border-black/20 hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Centered 3D Colored Figurine & Identity */}
          <div className="flex flex-col items-center text-center pb-6 border-b border-black/10">
            <div className="relative mb-2">
              <VegaBot3DFigurine
                colorHex={bot.colorHex}
                size={110}
                isActive={true}
              />
            </div>

            <div className="flex items-center gap-2">
              <h2 className="font-display uppercase text-3xl tracking-wide text-black">
                {bot.name}
              </h2>
            </div>

            <p className="font-mono text-sm text-black/70 mt-1">
              {bot.role}
            </p>

            <span
              className="mt-3 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold"
              style={{
                backgroundColor: color.lightBg,
                color: color.text,
              }}
            >
              {bot.colorName} Family · {bot.isCaptain ? 'Supreme Orchestrator' : 'Specialist Lead'}
            </span>
          </div>

          {/* Core Summary */}
          <div className="py-4 border-b border-black/10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-black/50 block mb-1.5">
              Mission Profile
            </span>
            <p className="text-sm font-sans leading-relaxed text-black/85">
              {bot.summary}
            </p>
          </div>

          {/* Capabilities Tags */}
          <div className="py-4 border-b border-black/10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-black/50 block mb-2">
              Autonomous Competencies
            </span>
            <div className="flex flex-wrap gap-1.5">
              {bot.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-black/5 text-black/80 border border-black/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Prompt Starter Snippet */}
          <div className="py-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-black/50 block mb-2">
              Command Starter
            </span>
            <div className="p-3 rounded-lg bg-black/5 border border-black/10 font-mono text-xs text-black/90 flex items-center justify-between gap-3">
              <code className="truncate">"{bot.prompt}"</code>
              <button
                onClick={handleCopyPrompt}
                className="shrink-0 px-2.5 py-1 rounded-md bg-white border border-black/20 hover:border-black text-[11px] font-medium transition-colors cursor-pointer"
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-4 flex items-center justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-black/60 hover:text-black cursor-pointer"
            >
              Dismiss
            </button>
            <BotPill active={true} onClick={onClose} className="shadow-md">
              Launch {bot.name} in App →
            </BotPill>
          </div>
        </div>
      </div>
    </div>
  );
};
