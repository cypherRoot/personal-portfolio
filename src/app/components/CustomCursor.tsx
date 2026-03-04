import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const main = mainRef.current;
    const ring = ringRef.current;
    if (!main || !ring) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let mainX = targetX;
    let mainY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let isPointer = false;
    let animationFrame: number;

    const render = () => {
      // Main cursor: follows target directly for precision
      mainX = targetX;
      mainY = targetY;
      main.style.transform = `translate3d(${mainX}px, ${mainY}px, 0) scale(${isPointer ? 1.35 : 1})`;

      // Outer ring: subtle trailing effect for interactivity
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${isPointer ? 1.6 : 1})`;

      animationFrame = requestAnimationFrame(render);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement;
      const pointerLike =
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A';

      isPointer = pointerLike;
    };

    window.addEventListener('mousemove', handleMove);
    animationFrame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {/* Main cursor: compact TUI-style circle */}
      <div
        ref={mainRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-[#00ff41] bg-[#00ff41]/15 shadow-[0_0_8px_rgba(0,255,65,0.4)] transition-[box-shadow] duration-100" />
      </div>

      {/* Trailing ring: soft glow for interactivity, lightweight visuals */}
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-[#00ffff]/60 bg-[#00ffff]/5 blur-[1px]" />
      </div>
    </>
  );
}
