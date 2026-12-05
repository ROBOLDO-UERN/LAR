import React, { useEffect, useState } from 'react';

interface ReadingRulerProps {
  enabled: boolean;
}

export const ReadingRuler: React.FC<ReadingRulerProps> = ({ enabled }) => {
  const [y, setY] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.round(window.innerHeight / 2) : 300
  );

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      setY(e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        setY(e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  const bandHeight = 44;
  const topHeight = Math.max(0, y - bandHeight / 2);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
    >
      {/* Dimmed upper region */}
      <div
        className="w-full bg-slate-950/35 transition-[height] duration-75 ease-out"
        style={{ height: `${topHeight}px` }}
      />
      {/* Clear reading band with high-visibility guide lines */}
      <div
        className="w-full border-y-2 border-[#F2B705] bg-transparent shadow-[0_0_0_1px_rgba(21,56,133,0.4)]"
        style={{ height: `${bandHeight}px` }}
      />
      {/* Dimmed lower region */}
      <div className="w-full flex-1 h-full bg-slate-950/35" />
    </div>
  );
};
