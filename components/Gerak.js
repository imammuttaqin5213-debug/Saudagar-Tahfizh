'use client';
import { useEffect } from 'react';

// Teks baru disembunyikan setelah pengamat ini jalan, jadi tanpa JavaScript semua tetap terbaca.
const GESER = ['.angkatan', '.jalan', '.lapangan', '.webinar', '.buku', '.rencana', '.narasumber', '.dua', '.ig a', '.kolab-logo']
  .map((s) => `${s} > *`).join();

export default function Gerak() {
  useEffect(() => {
    const pengamat = new IntersectionObserver(
      (entri) => entri.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.classList.add('tampil');
        else if (target.lang === 'ar') target.classList.remove('tampil'); // hadits diputar lagi tiap terlihat
      }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    document.querySelectorAll('.gerak').forEach((el) => pengamat.observe(el));
    // Isi tiap tata letak dua kolom masuk bergantian dari kiri dan kanan.
    document.querySelectorAll(GESER).forEach((el) => {
      const anak = [...el.parentNode.children], k = anak.indexOf(el);
      el.classList.add('geser');
      el.style.setProperty('--dari', k === 0 ? '-4rem' : k === anak.length - 1 ? '4rem' : '0rem');
      pengamat.observe(el);
    });
    // Foto tokoh muncul bergiliran per baris.
    document.querySelectorAll('.tokoh li').forEach((el, i) => { el.style.setProperty('--urut', i % 4); pengamat.observe(el); });
    document.documentElement.dataset.gerak = '';
    return () => pengamat.disconnect();
  }, []);
  return null;
}
