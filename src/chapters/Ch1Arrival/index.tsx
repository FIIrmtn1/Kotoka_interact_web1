'use client';

import { useTranslations } from 'next-intl';
import KokoMascot from '@/components/KokoMascot';

export default function Ch1Arrival() {
  const t = useTranslations('Arrival');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-b from-kotoka-cyan to-kotoka-light-lavender">
      <KokoMascot animation="wave" className="mb-8 scale-150" />
      <h1 className="text-4xl md:text-6xl font-heading mb-8">{t('title')}</h1>
      <div className="max-w-md bg-kotoka-pale-yellow p-6 rounded-lg shadow-lg border-2 border-kotoka-dark-brown">
        <p className="text-lg md:text-xl font-accent italic">{t('narrative1')}</p>
      </div>
    </div>
  );
}
