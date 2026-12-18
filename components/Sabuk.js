import { useId } from 'react';

// Motif sabuk kiswah: lipatan M dari lambang, di antara dua pita.
export default function Sabuk({ emas, className }) {
  const id = useId();
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id={id} width="80" height="100%" patternUnits="userSpaceOnUse">
          <svg width="80" height="100%" viewBox="0 0 80 100" preserveAspectRatio="none" fill="none" stroke={emas ? '#000' : '#5e4d2b'}>
            <path d="M0 6H80M0 94H80" strokeWidth="4" />
            <path d="M0 62 40 34 80 62M0 80 40 52 80 80" strokeWidth="7" />
            <path d="M40 14 47 21 40 28 33 21ZM0 36 7 43 0 50M80 36 73 43 80 50" strokeWidth="3" />
          </svg>
        </pattern>
      </defs>
      {emas && <rect width="100%" height="100%" fill="var(--emas)" />}
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
