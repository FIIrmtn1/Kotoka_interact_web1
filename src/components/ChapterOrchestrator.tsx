'use client';

import { useEffect, useRef } from 'react';
import { useJourneyStore } from '@/lib/store';
import ProgressIndicator from './ProgressIndicator';
import Ch1Arrival from '@/chapters/Ch1Arrival';
import Ch2TheGap from '@/chapters/Ch2TheGap';
import Ch3TheSnap from '@/chapters/Ch3TheSnap';
import Ch4TheDeploy from '@/chapters/Ch4TheDeploy';
import Ch5Transformation from '@/chapters/Ch5Transformation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ChapterOrchestrator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setChapter, setProgress } = useJourneyStore();

  useEffect(() => {
    const chapters = gsap.utils.toArray<HTMLElement>('.chapter-section');
    
    chapters.forEach((chapter, i) => {
      ScrollTrigger.create({
        trigger: chapter,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          setChapter(i + 1);
          setProgress((i + 1) * 20);
        },
        onEnterBack: () => {
          setChapter(i + 1);
          setProgress((i + 1) * 20);
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [setChapter, setProgress]);

  return (
    <div ref={containerRef} className="relative">
      <ProgressIndicator />
      <section className="chapter-section min-h-screen">
        <Ch1Arrival />
      </section>
      <section className="chapter-section min-h-screen">
        <Ch2TheGap />
      </section>
      <section className="chapter-section min-h-screen">
        <Ch3TheSnap />
      </section>
      <section className="chapter-section min-h-screen">
        <Ch4TheDeploy />
      </section>
      <section className="chapter-section min-h-screen">
        <Ch5Transformation />
      </section>
    </div>
  );
}
