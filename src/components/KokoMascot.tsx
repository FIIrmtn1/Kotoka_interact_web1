'use client';

import { useEffect, useRef } from 'react';
// import lottie from 'lottie-web';

interface KokoMascotProps {
  animation?: string;
  className?: string;
}

export default function KokoMascot({ animation = 'idle', className = '' }: KokoMascotProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Placeholder for Lottie animation
    // In a real scenario, we would load the JSON from public/animations/koko-[animation].json
    console.log(`Loading Koko animation: ${animation}`);
    
    // Simple SVG placeholder for Koko
    if (containerRef.current) {
      containerRef.current.innerHTML = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="#0BD4DF" />
          <circle cx="35" cy="40" r="5" fill="#2A161A" />
          <circle cx="65" cy="40" r="5" fill="#2A161A" />
          <path d="M 30 70 Q 50 85 70 70" stroke="#2A161A" stroke-width="5" fill="none" stroke-linecap="round" />
        </svg>
      `;
    }

    /* 
    if (containerRef.current) {
      const anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: `/animations/koko-${animation}.json`
      });
      return () => anim.destroy();
    }
    */
  }, [animation]);

  return (
    <div ref={containerRef} className={`w-32 h-32 ${className}`} />
  );
}
