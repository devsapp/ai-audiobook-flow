import Typed from 'typed.js';
import { useEffect, useRef } from 'react';

export default function TypedStr({ string }:any) {
  const ref = useRef(null);
  useEffect(() => {
    const typed = new Typed(ref.current, {
      strings: [string],
      showCursor: false,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div ref={ref} />
  );
}
