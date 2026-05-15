'use client';

import { useTranslations } from 'next-intl';

export default function Ch5Transformation() {
  const t = useTranslations('Transformation');
  const common = useTranslations('Common');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-b from-kotoka-cyan via-kotoka-light-lavender to-kotoka-white">
      <h1 className="text-4xl md:text-6xl font-heading mb-8">{t('title')}</h1>
      
      <div className="max-w-md w-full bg-kotoka-pale-yellow p-8 rounded-xl border-2 border-kotoka-dark-brown shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-kotoka-purple/20 rounded-bl-full" />
        <h2 className="text-2xl font-heading mb-4 text-kotoka-purple">{t('explorer')}</h2>
        <p className="mb-6">{t('narrative1')}</p>
        
        <div className="flex flex-col gap-3">
          <button className="w-full bg-kotoka-dark-pink text-white py-4 rounded-lg font-bold text-lg hover:brightness-90 transition-all">
            {common('signup')}
          </button>
          <button className="w-full bg-white text-kotoka-dark-brown border-2 border-kotoka-pink py-3 rounded-lg font-bold hover:bg-kotoka-pink/10 transition-all">
            {common('share')}
          </button>
        </div>
      </div>
    </div>
  );
}
