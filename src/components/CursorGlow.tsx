// CursorGlow.tsx – Custom animated cursor + lantern glow
import { useEffect, useRef, useState } from 'react';

const CursorGlow = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const lanternRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let glowX = 0, glowY = 0;
    let raf: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (lanternRef.current) {
        lanternRef.current.style.left = `${e.clientX}px`;
        lanternRef.current.style.top = `${e.clientY}px`;
      }

      const target = e.target as Element;
      const hovering = target.closest('a, button, [role=button], input, textarea, select, label, [data-hover]');
      setIsPointer(!!hovering);
    };

    const animate = () => {
      // Dot follows instantly
      dotX = mouseX;
      dotY = mouseY;

      // Ring follows with lag
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      // Glow follows slowest
      glowX += (mouseX - glowX) * 0.06;
      glowY += (mouseY - glowY) * 0.06;

      if (dotRef.current) {
        dotRef.current.style.left = `${dotX}px`;
        dotRef.current.style.top = `${dotY}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
        ringRef.current.style.width = isPointer ? '50px' : '36px';
        ringRef.current.style.height = isPointer ? '50px' : '36px';
        ringRef.current.style.borderColor = isPointer ? 'rgba(250,204,21,0.9)' : 'rgba(250,204,21,0.5)';
      }
      if (glowRef.current) {
        glowRef.current.style.left = `${glowX}px`;
        glowRef.current.style.top = `${glowY}px`;
      }

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, [isPointer]);

  return (
    <>
      {/* Lantern ambient glow (furthest back) */}
      <div ref={lanternRef} className="lantern-glow" />
      {/* Large trailing glow */}
      <div ref={glowRef} className="cursor-glow" />
      {/* Trailing ring */}
      <div ref={ringRef} className="cursor-ring" />
      {/* Instant dot */}
      <div ref={dotRef} className="cursor-dot" style={{ transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})` }} />
    </>
  );
};

export default CursorGlow;
