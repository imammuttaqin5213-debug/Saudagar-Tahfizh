'use client';
import { useState } from 'react';
import Sabuk from './Sabuk';

const TERKUMPUL = 29982500;
const TARGET = [
  { label: 'Tahun pertama', jumlah: 200000000, teks: 'Rp200 juta' },
  { label: 'Dua tahun', jumlah: 370000000, teks: 'Rp370 juta' },
];

export default function Dana() {
  const [target, setTarget] = useState(TARGET[0]);
  const persen = (TERKUMPUL / target.jumlah) * 100;
  const teksPersen = `${persen.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
  return (
    <div>
      <div className="sabuk">
        <Sabuk />
        <Sabuk emas className="tertenun" />
        <style>{`.tertenun{--sisa:${100 - persen}%}`}</style>
      </div>
      <div className="ukuran">
        <div aria-live="polite">
          <b>Rp{TERKUMPUL.toLocaleString('id-ID')}</b>
          <span>terkumpul, {teksPersen} dari {target.teks}</span>
        </div>
        <div className="pilih-target" role="group" aria-label="Bandingkan dengan target">
          {TARGET.map((t) => (
            <button key={t.label} type="button" aria-pressed={t === target} onClick={() => setTarget(t)}>{t.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
