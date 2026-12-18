import { useId } from 'react';

// Ikon Instagram berwarna: kotak gradasi khas Instagram dengan kamera putih.
export default function IkonInstagram() {
  const id = useId();
  return (
    <svg className="ikon-ig" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset=".05" stopColor="#fdf497" />
          <stop offset=".45" stopColor="#fd5949" />
          <stop offset=".6" stopColor="#d6249f" />
          <stop offset=".9" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeWidth="1.9">
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3.3" />
      </g>
      <circle cx="16.3" cy="7.7" r="1" fill="#fff" />
    </svg>
  );
}
