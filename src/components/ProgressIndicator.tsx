'use client';

import { useJourneyStore } from '@/lib/store';

export default function ProgressIndicator() {
  const { currentChapter, progress } = useJourneyStore();

  return (
    <div className="fixed top-4 right-4 z-50 md:top-auto md:bottom-8 md:right-8 flex flex-col items-end gap-2">
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((chapter) => (
          <div
            key={chapter}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              chapter <= currentChapter
                ? 'bg-kotoka-cyan border-kotoka-cyan scale-110'
                : 'bg-transparent border-kotoka-light-lavender'
            }`}
          />
        ))}
      </div>
      <div className="text-xs font-heading text-kotoka-cyan uppercase tracking-widest">
        Progress: {progress}%
      </div>
    </div>
  );
}
