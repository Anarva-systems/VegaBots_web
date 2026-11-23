import React, { useRef, useEffect, useState } from 'react';
import { BotData, ORBITAL_BOTS, CAPTAIN_VEGA } from '../../../data/botsData';
import { OrbitalBotItem } from '../molecules/OrbitalBotItem';
import { RingEllipsePath } from '../atoms/RingEllipsePath';
import { VegaCenterPiece } from '../molecules/VegaCenterPiece';

interface BotsRingStageProps {
  activeBot: BotData;
  onActiveBotChange: (bot: BotData) => void;
  onOpenFocus: (bot: BotData) => void;
  isAutoplay: boolean;
}

export const BotsRingStage: React.FC<BotsRingStageProps> = ({
  activeBot,
  onActiveBotChange,
  onOpenFocus,
  isAutoplay,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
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
  const stepAngle = (2 * Math.PI) / total;

  // Responsive radius calculation
  const rx = Math.max(260, Math.min(dimensions.width * 0.42, 500));
  const ry = Math.max(160, Math.min(dimensions.height * 0.28, 250));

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

  // Spring physics loop running at 60fps
  const [, setTick] = useState(0);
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

        let activeIdx = Math.round(-p.currentPos) % total;
        if (activeIdx < 0) activeIdx += total;
        const currentActive = ORBITAL_BOTS[activeIdx];
        if (currentActive && currentActive.id !== activeBot.id && activeBot.id !== CAPTAIN_VEGA.id) {
          onActiveBotChange(currentActive);
        }
      }

      setTick(now);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [activeBot.id, onActiveBotChange, total]);

  // Autoplay timer
  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(() => {
      const p = physicsRef.current;
      if (!p.isDragging && !hoveredId) {
        p.targetPos -= 1; // advance clockwise
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoplay, hoveredId]);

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

  // Horizontal wheel support
  const handleWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 10) {
      const p = physicsRef.current;
      p.targetPos -= Math.sign(delta);
    }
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
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      className="relative w-full h-full select-none cursor-grab active:cursor-grabbing focus:outline-hidden overflow-hidden"
    >
      {/* Dashed Orbital Ellipse Track SVG */}
      <RingEllipsePath rx={rx} ry={ry} />

      {/* Central Anchor: Captain Vega 3D */}
      <VegaCenterPiece onSelectCaptain={() => onOpenFocus(CAPTAIN_VEGA)} />

      {/* 12 Orbital Bots distributed along the ellipse */}
      {ORBITAL_BOTS.map((bot, index) => {
        const angle = (currentPos + index) * stepAngle;
        const x = rx * Math.sin(angle);
        const y = ry * Math.cos(angle);

        const depth = (1 + Math.cos(angle)) / 2;
        const near = Math.max(0, 1 - Math.abs(angle % (2 * Math.PI)) / 0.7);
        const scale = (0.5 + 0.5 * depth) * (1 + 0.12 * near);
        const zIndex = Math.round(depth * 1000) + 10;
        const isActive = activeBot.id === bot.id;
        const isHovered = hoveredId === bot.id;

        return (
          <OrbitalBotItem
            key={bot.id}
            bot={bot}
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
    </div>
  );
};
