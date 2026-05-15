'use client';

import { useTranslations } from 'next-intl';

export default function Ch4TheDeploy() {
  const t = useTranslations('TheDeploy');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-kotoka-peach">
      <h1 className="text-4xl md:text-6xl font-heading mb-8">{t('title')}</h1>
      <div className="max-w-md w-full space-y-4">
        <div className="bg-kotoka-white p-6 rounded-lg border-2 border-kotoka-dark-brown">
          <p className="text-lg font-bold mb-4">{t('question')}</p>
          <div className="grid grid-cols-1 gap-2">
            {['manifest', 'invoice', 'consolidate'].map((option) => (
              <button 
                key={option}
                className="p-3 border-2 border-kotoka-dark-brown rounded hover:bg-kotoka-pink transition-colors text-left"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-kotoka-pale-yellow p-4 rounded border border-kotoka-dark-brown">
           <p className="font-accent italic">{t('narrative1')}</p>
        </div>
      </div>
    </div>
  );
}
