import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BotData, ORBITAL_BOTS, CAPTAIN_VEGA } from '../../../data/botsData';
import { OrbitalBotItem } from '../molecules/OrbitalBotItem';
import { VegaCenterPiece } from '../molecules/VegaCenterPiece';

const TAU = Math.PI * 2;

interface BotsRingStageProps {
  activeBot: BotData;
  onActiveBotChange: (bot: BotData) => void;
  onOpenFocus: (bot: BotData) => void;
}

export const BotsRingStage: React.FC<BotsRingStageProps> = ({
  activeBot,
  onActiveBotChange,
  onOpenFocus,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeIdRef = useRef(activeBot.id);
  const onActiveChangeRef = useRef(onActiveBotChange);
  const [dimensions, setDimensions] = useState({ width: 1000, height: 700 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Spring physics engine state
  const physicsRef = useRef({
    currentPos: 0,
    targetPos: 0,
    velocity: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastDragX: 0,
    lastDragTime: performance.now(),
    dragVelocity: 0,
  });

  const total = ORBITAL_BOTS.length; // 12
  const stepAngle = TAU / total;

  // Responsive radius and figurine size
  const compact = dimensions.width < 640;
  const rx = compact
    ? Math.max(118, Math.min(dimensions.width * 0.36, 220))
    : Math.max(260, Math.min(dimensions.width * 0.42, 500));
  const ry = compact
    ? Math.max(108, Math.min(dimensions.height * 0.19, 180))
    : Math.max(160, Math.min(dimensions.height * 0.28, 250));
  const botSize = compact ? 56 : 88;

  useEffect(() => {
    activeIdRef.current = activeBot.id;
  }, [activeBot.id]);

  useEffect(() => {
    onActiveChangeRef.current = onActiveBotChange;
  }, [onActiveBotChange]);

  // Handle window resizing
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Sync external activeBot selection to targetPos
  useEffect(() => {
    if (activeBot.id === CAPTAIN_VEGA.id) return;
    const index = ORBITAL_BOTS.findIndex((b) => b.id === activeBot.id);
    if (index !== -1) {
      const p = physicsRef.current;
      const diff = -index - p.targetPos;
      const wrappedDiff = Math.round(diff / total) * total;
      p.targetPos = -index - wrappedDiff;
    }
  }, [activeBot, total]);

  // Spring physics loop. Positions are written straight to the DOM, so the
  // animation does not trigger a React render on every frame.
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const p = physicsRef.current;

      if (!p.isDragging) {
        const springK = 120;
        const damping = 20;
        const force = -springK * (p.currentPos - p.targetPos) - damping * p.velocity;
        p.velocity += force * dt;
        p.currentPos += p.velocity * dt;

        // Only report the front bot once the spring has settled. This avoids
        // overriding a bot the user just clicked while the ring is still moving.
        const settled =
          Math.abs(p.currentPos - p.targetPos) < 0.02 && Math.abs(p.velocity) < 0.05;
        if (settled) {
          let activeIdx = Math.round(-p.currentPos) % total;
          if (activeIdx < 0) activeIdx += total;
          const currentActive = ORBITAL_BOTS[activeIdx];
          if (
            currentActive &&
            currentActive.id !== activeIdRef.current &&
            activeIdRef.current !== CAPTAIN_VEGA.id
          ) {
            activeIdRef.current = currentActive.id;
            onActiveChangeRef.current(currentActive);
          }
        }
      }

      for (let index = 0; index < total; index += 1) {
        const el = itemRefs.current[index];
        if (!el) continue;

        const angle = (p.currentPos + index) * stepAngle;
        const x = rx * Math.sin(angle);
        const y = ry * Math.cos(angle);
        const depth = (1 + Math.cos(angle)) / 2;
        // Normalise the angle so the front slot (angle 0 and 2π) is highlighted.
        const normalizedAngle = ((angle % TAU) + TAU) % TAU;
        const near = Math.max(0, 1 - normalizedAngle / 0.7);
        const scale = (0.5 + 0.5 * depth) * (1 + 0.12 * near);
        const zIndex = Math.round(depth * 1000) + 10;

        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        el.style.zIndex = `${zIndex}`;
        el.style.opacity = `${Math.max(0.45, depth)}`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [rx, ry, stepAngle, total]);

  // Manual carousel navigation
  const step = (direction: 1 | -1) => {
    physicsRef.current.targetPos += direction;
  };

  // Pointer drag gestures
  const handlePointerDown = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.dragStartX = e.clientX;
    p.dragStartPos = p.currentPos;
    p.lastDragX = e.clientX;
    p.lastDragTime = performance.now();
    p.dragVelocity = 0;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    if (!p.isDragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - p.lastDragTime);
    const dx = e.clientX - p.lastDragX;
    p.lastDragX = e.clientX;
    p.lastDragTime = now;

    p.dragVelocity = dx / dt;
    const totalDeltaX = e.clientX - p.dragStartX;
    // 160px = 1 bot step
    p.currentPos = p.dragStartPos + totalDeltaX / 160;
    p.targetPos = Math.round(p.currentPos);
  };

  const handlePointerUp = () => {
    const p = physicsRef.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    p.velocity = p.dragVelocity * 14;
    p.targetPos = Math.round(p.currentPos + p.velocity * 0.2);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      physicsRef.current.targetPos -= 1;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      physicsRef.current.targetPos += 1;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onOpenFocus(activeBot);
    }
  };

  const currentPos = physicsRef.current.currentPos;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="orbital carousel"
      aria-label="Vega Collective lead bots ring. Drag or use arrow keys to spin."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative w-full h-full select-none cursor-grab active:cursor-grabbing focus:outline-none overflow-hidden"
    >
      {/* Central Anchor: Captain Vega 3D */}
      <VegaCenterPiece onSelectCaptain={() => onOpenFocus(CAPTAIN_VEGA)} />

      {/* 12 Orbital Bots distributed along the ellipse */}
      {ORBITAL_BOTS.map((bot, index) => {
        const angle = (currentPos + index) * stepAngle;
        const x = rx * Math.sin(angle);
        const y = ry * Math.cos(angle);

        const depth = (1 + Math.cos(angle)) / 2;
        // Normalise the angle so the front slot (angle 0 and 2π) is highlighted.
        const normalizedAngle = ((angle % TAU) + TAU) % TAU;
        const near = Math.max(0, 1 - normalizedAngle / 0.7);
        const scale = (0.5 + 0.5 * depth) * (1 + 0.12 * near);
        const zIndex = Math.round(depth * 1000) + 10;
        const isActive = activeBot.id === bot.id;
        const isHovered = hoveredId === bot.id;

        return (
          <OrbitalBotItem
            key={bot.id}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            bot={bot}
            size={botSize}
            x={x}
            y={y}
            depth={depth}
            scale={scale}
            zIndex={zIndex}
            isActive={isActive}
            isHovered={isHovered}
            onHover={setHoveredId}
            onSelect={(b) => {
              onActiveBotChange(b);
              onOpenFocus(b);
            }}
          />
        );
      })}

      {/* Manual carousel controls, kept to the corners so bot labels stay clear */}
      <div
        className="absolute inset-x-4 sm:inset-x-8 bottom-5 sm:bottom-8 z-[1200] flex items-center justify-between pointer-events-none"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Previous bot"
          onClick={() => step(1)}
          className="pointer-events-auto flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-black/10 bg-white/70 text-black shadow-[0_8px_24px_rgba(0,0,0,0.10)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next bot"
          onClick={() => step(-1)}
          className="pointer-events-auto flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-black/10 bg-white/70 text-black shadow-[0_8px_24px_rgba(0,0,0,0.10)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
