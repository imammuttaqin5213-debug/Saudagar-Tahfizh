'use client';
import { useRef, useState } from 'react';

// Halaman flyer dari PDF laporan, utuh, urut sesuai halamannya.
const FLYER = [
  { id: 'target', judul: 'Target ke Haramain' },
  { id: 'program', judul: '01. Paket buku dan bonus kelas Qur’anic Parenting' },
  { id: 'sedekah', judul: '02. Bundling buku dan Al-Qur’an untuk disedekahkan' },
  { id: 'birrul', judul: '03. Webinar Birrul Walidain' },
  { id: 'bakti1', judul: 'Konsep aplikasi Bakti' },
  { id: 'bakti2', judul: 'Fitur aplikasi Bakti' },
];

// Flyer tersebar acak dan saling tumpang; yang disentuh meluruskan diri dan membesar.
// Ukuran penuh baru dimuat saat dibuka, jadi tidak ikut memperlambat layar loading.
export default function Flyer() {
  const lihat = useRef(null);
  const [pilih, setPilih] = useState(null);
  const buka = (f) => { setPilih(f); lihat.current.showModal(); };

  return (
    <>
      <div className="flyer">
        {FLYER.map((f) => (
          <button key={f.id} type="button" className="kartu" onClick={() => buka(f)}>
            <span className="kartu-gambar"><img src={`/flyer/${f.id}-kecil.webp`} alt="" width="1800" height="1013" /></span>
            <span className="kartu-judul">{f.judul}</span>
          </button>
        ))}
      </div>
      <dialog ref={lihat} className="lihat" aria-label={pilih?.judul} onClick={(e) => e.target === e.currentTarget && lihat.current.close()}>
        {pilih && <img src={`/flyer/${pilih.id}.webp`} alt={`Flyer ${pilih.judul}`} width="1800" height="1013" />}
        <button type="button" onClick={() => lihat.current.close()}>Tutup</button>
      </dialog>
    </>
  );
}
