import { CSSProperties, Fragment, useEffect, useRef, useState } from 'react';

/** CSS custom property helper: style={vars({'--d': 120})} */
export const vars = (o: Record<string, string | number>) => o as CSSProperties;

function measure() {
  const tall = innerHeight > innerWidth * 1.1;
  const s = Math.min(innerWidth / (tall ? 600 : 1600), innerHeight / (tall ? 1300 : 900));
  return { tall, s, w: innerWidth / s, h: innerHeight / s };
}
/** 1600×900 (or 600×1300 portrait) design canvas scaled to the window and stretched to fill it */
export function useStageScale() {
  const [v, setV] = useState(measure);
  useEffect(() => {
    const f = () => setV(measure());
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);
  return v;
}

/** counts a number up/down with an ease-out cubic */
export function useTween(to: number, ms = 700) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const val = Math.round(a + (to - a) * (1 - Math.pow(1 - p, 3)));
      from.current = val; setV(val);
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return v;
}

/** words (or letters) rise out of a mask, staggered; mount it with a new key to replay */
export function Roll({ text, base = 0, step = 60, chars = false }: { text: string; base?: number; step?: number; chars?: boolean }) {
  const parts = chars ? [...text] : text.split(' ');
  return (
    <>
      {parts.map((p, k) => (
        <Fragment key={k}>
          <span className="rise"><i style={vars({ '--d': base + k * step })}>{p === ' ' ? '\u00a0' : p}</i></span>
          {!chars && k < parts.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  );
}
