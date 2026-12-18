import { Fragment } from 'react';

// Memecah teks per kata supaya tiap kata bisa bergerak bergiliran.
export default function Kata({ children }) {
  return children.split(' ').map((kata, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="kata" style={{ '--i': i }}>{kata}</span></Fragment>
  ));
}
