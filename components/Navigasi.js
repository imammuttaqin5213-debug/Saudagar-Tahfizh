'use client';
import { useEffect, useRef, useState } from 'react';
import Lambang from './Lambang';

const MENU = [
  ['angkatan', 'Angkatan'],
  ['perjalanan', 'Perjalanan'],
  ['kegiatan', 'Kegiatan'],
  ['tokoh', 'Tokoh'],
  ['buku', 'Buku & sedekah'],
  ['birrul', 'Birrul Walidain'],
];

export default function Navigasi() {
  const [aktif, setAktif] = useState('');
  const menu = useRef(null);
  // Klik tautan di menu HP: tutup menunya, lalu biarkan gulir halus bawaan browser.
  const tutupMenu = (e) => { if (e.target.closest('a[href^="#"]')) menu.current?.close(); };

  useEffect(() => {
    const pengamat = new IntersectionObserver(
      (entri) => entri.forEach((e) => {
        if (e.isIntersecting) setAktif(e.target.id);
        else setAktif((kini) => (kini === e.target.id ? '' : kini));
      }),
      { rootMargin: '-45% 0px -55% 0px' },
    );
    MENU.forEach(([id]) => pengamat.observe(document.getElementById(id)));

    const lebar = matchMedia('(min-width: 60.01rem)');
    const tutup = () => menu.current?.close();
    lebar.addEventListener('change', tutup);
    return () => { pengamat.disconnect(); lebar.removeEventListener('change', tutup); };
  }, []);

  const tautan = MENU.map(([id, nama]) => (
    <a key={id} href={`#${id}`} aria-current={aktif === id ? 'true' : undefined}>{nama}</a>
  ));

  return (
    <header className="atas" onClick={tutupMenu}>
      <div className="isi">
        <a className="merek" href="#awal"><Lambang aria-hidden="true" />Saudagar Tahfidz 20</a>
        <nav aria-label="Utama">{tautan}</nav>
        <a className="tombol" href="#dukung">Dukung kami</a>
        <button type="button" className="buka-menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu</button>
      </div>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" onClick={() => menu.current.close()}>Tutup</button>
        <nav aria-label="Menu HP">
          {tautan}
          <a href="#dukung">Dukung kami</a>
        </nav>
      </dialog>
    </header>
  );
}
