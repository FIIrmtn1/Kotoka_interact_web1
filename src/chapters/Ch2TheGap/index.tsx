'use client';

import { useTranslations } from 'next-intl';

export default function Ch2TheGap() {
  const t = useTranslations('TheGap');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-kotoka-white">
      <h1 className="text-4xl md:text-6xl font-heading mb-8">{t('title')}</h1>
      <div className="max-w-md bg-kotoka-light-lavender/20 p-6 rounded-lg border-2 border-kotoka-dark-brown">
        <p className="text-xl mb-4 font-sans">
          {t.rich('message', {
            word: () => <span className="bg-kotoka-dark-brown text-transparent blur-sm rounded px-2 select-none cursor-pointer hover:blur-none transition-all duration-300">░░░░░░░░░</span>
          })}
        </p>
        <div className="bg-kotoka-pale-yellow p-4 rounded border border-kotoka-dark-brown mt-8">
           <p className="font-accent italic">{t('narrative1')}</p>
        </div>
      </div>
    </div>
  );
}
