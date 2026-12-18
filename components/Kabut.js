'use client';
import { useEffect, useRef } from 'react';

// Kabut emas Vanta.js yang bergerak pelan di belakang logo kolaborasi.
// Baru dimuat saat bagiannya hampir terlihat, dan dilewati bila pengguna memilih kurangi gerakan.
export default function Kabut() {
  const wadah = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let efek, batal = false;
    const pengamat = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      pengamat.disconnect();
      const [THREE, { default: FOG }] = await Promise.all([import('three'), import('vanta/dist/vanta.fog.min')]);
      if (batal) return;
      efek = FOG({
        el: wadah.current, THREE, mouseControls: false, touchControls: false, gyroControls: false,
        highlightColor: 0xe0b65a, midtoneColor: 0x4a3a1c, lowlightColor: 0x000000, baseColor: 0x000000,
        blurFactor: 0.42, speed: 0.7, zoom: 0.65,
      });
      wadah.current.dataset.siap = '';
    }, { rootMargin: '300px' });
    pengamat.observe(wadah.current);
    return () => { batal = true; pengamat.disconnect(); efek?.destroy(); };
  }, []);
  return <div ref={wadah} className="kabut" aria-hidden="true" />;
}
