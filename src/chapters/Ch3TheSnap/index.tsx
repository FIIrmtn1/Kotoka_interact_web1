'use client';

import { useTranslations } from 'next-intl';

export default function Ch3TheSnap() {
  const t = useTranslations('TheSnap');
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-kotoka-dark-brown text-kotoka-white">
      <h1 className="text-4xl md:text-6xl font-heading mb-8 text-kotoka-cyan">{t('title')}</h1>
      <div className="relative w-64 h-[450px] bg-kotoka-white rounded-[40px] border-8 border-gray-800 overflow-hidden text-kotoka-dark-brown p-4 flex flex-col justify-between">
        <div className="text-sm font-bold border-b pb-2">LINE Group</div>
        <div className="flex-1 flex items-center justify-center text-center px-4">
          <p className="text-sm italic">&quot;please <span className="text-kotoka-cyan font-bold">consolidate</span> the document&quot;</p>
        </div>
        <button className="w-full bg-kotoka-cyan py-3 rounded-full font-bold text-kotoka-dark-brown hover:scale-105 transition-transform">
          SNAP
        </button>
      </div>
      <div className="mt-8 max-w-md bg-kotoka-pale-yellow p-4 rounded text-kotoka-dark-brown">
        <p className="font-accent italic">{t('narrative1')}</p>
      </div>
    </div>
  );
}
