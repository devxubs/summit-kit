import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ButtonBase } from '@mui/material';
import { Gender, kitSrc, spots } from '../data';
import { vars } from '../hooks';

type Phase = 'in' | 'out' | 'idle';
interface Layer { id: number; src: string; phase: Phase }

// close-up: scale from chest height; the fabric points are folded through the same scale
export const ZOOM = 1.75;
const ZO = 0.25;

interface Props { kit: number; g: Gender; zoom: boolean; tall: boolean; stageW: number; onZoom: () => void }

export default function ModelStage({ kit, g, zoom, tall, stageW, onZoom }: Props) {
  const modelRef = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const [size, setSize] = useState({ w: 520, h: 600 });
  const [layers, setLayers] = useState<Layer[]>([]);
  const [scan, setScan] = useState(0);
  const [ready, setReady] = useState(false);   // kit reveal finished
  const [busy, setBusy] = useState(false);     // close-up transition running
  const [zk, setZk] = useState(1);             // zoom factor the dots are mapped through
  const [call, setCall] = useState({ n: 0, on: false });

  useLayoutEffect(() => {
    const el = modelRef.current!;
    const read = () => { setSize({ w: el.clientWidth, h: el.clientHeight }); setCall((c) => ({ ...c, on: false })); };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const finish = useCallback((id: number) => {
    if (id !== seq.current) return; // a newer kit is already on its way
    setLayers((p) => p.filter((l) => l.id >= id).map((l) => (l.id === id ? { ...l, phase: 'idle' as Phase } : l)));
    setReady(true);
  }, []);

  // new kit or new cut-out set: the new layer is revealed bottom-up behind a scan line while the old one is cut away above it
  const src = kitSrc(kit, g);
  useEffect(() => {
    let dead = false, timer = 0;
    setReady(false); setCall((c) => ({ ...c, on: false }));
    const img = new Image();
    img.src = src;
    const go = () => {
      if (dead) return;
      const id = ++seq.current, first = id === 1;
      setLayers((p) => [...p.map((l) => ({ ...l, phase: 'out' as Phase })), { id, src, phase: first ? 'idle' : 'in' }]);
      if (first) { setReady(true); return; }
      setScan((k) => k + 1);
      timer = window.setTimeout(() => finish(id), 1400); // fallback when animationend is skipped (hidden tab)
    };
    (img.decode ? img.decode() : Promise.resolve()).then(go, go);
    return () => { dead = true; clearTimeout(timer); };
  }, [src, finish]);

  // after the close-up ends, re-map the points through the new scale
  const firstZoom = useRef(true);
  useEffect(() => {
    if (firstZoom.current) { firstZoom.current = false; return; }
    setBusy(true); setCall((c) => ({ ...c, on: false }));
    const t = window.setTimeout(() => { setZk(zoom ? ZOOM : 1); setBusy(false); }, 900);
    return () => clearTimeout(t);
  }, [zoom]);

  // where the contain-fitted cut-out actually sits inside #model, through the close-up scale
  const { w, h } = size;
  const s0 = Math.min(w / 1024, h / 1536);
  const ox = w / 2 + ((w - 1024 * s0) / 2 - w / 2) * zk;
  const oy = h * ZO + (h - 1536 * s0 - h * ZO) * zk;
  const sc = s0 * zk;
  const pts = spots(kit, g);
  const at = (x: number, y: number) => [ox + x * sc, oy + y * sc] as const;

  const open = (n: number) => setCall({ n, on: true });
  const close = () => setCall((c) => ({ ...c, on: false }));

  // callout geometry
  const sp = pts[call.n];
  let lnStyle = {}, macStyle = {};
  if (sp) {
    const [px, py] = at(sp[0], sp[1]);
    const right = px > w / 2, len = tall ? 46 : 110;
    lnStyle = { top: py, width: len, left: right ? px + 14 : px - 14 - len, transformOrigin: right ? 'left' : 'right' };
    const left = modelRef.current?.offsetLeft ?? 0;
    const lo = 8 - left, hi = stageW - left - 204; // keep the card on screen
    macStyle = {
      top: Math.max(0, Math.min(h - 260, py - 120)),
      left: Math.max(lo, Math.min(hi, right ? px + 14 + len : px - 14 - len - 196)),
    };
  }

  return (
    <div id="model" ref={modelRef}>
      <div id="zoom" style={vars({ '--z': zoom ? ZOOM : 1 })} onClick={onZoom}>
        <div id="shadow" />
        <div id="figs">
          {layers.map((l) => (
            <div key={l.id} className={'fig' + (l.phase === 'idle' ? '' : ' ' + l.phase)} style={{ backgroundImage: `url(${l.src})` }}
              onAnimationEnd={() => l.phase === 'in' && finish(l.id)} />
          ))}
        </div>
        <div id="scan" key={scan} className={scan ? 'go' : ''} />
      </div>

      <div id="hot" className={ready && !busy ? 'on' : ''}>
        {pts.map(([x, y, t], n) => {
          const [px, py] = at(x, y);
          // points the close-up pushes below the model area would sit under the panels
          if (py > h + 10) return null;
          return (
            <ButtonBase key={`${kit}-${g}-${n}`} className={'dot' + (call.on && call.n === n ? ' open' : '')} aria-label={`${t} fabric`}
              style={{ left: px, top: py, ...vars({ '--d': n * 90 }) }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && open(n)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && close()}
              onFocus={() => open(n)} onBlur={close}
              onClick={() => (call.on && call.n === n ? close() : open(n))} />
          );
        })}
      </div>

      <div id="call" className={call.on ? 'on' : ''} aria-live="polite">
        <i className="ln" style={lnStyle} />
        <div className="mac" style={macStyle}>
          <img alt="" src={`img/fab/kit-${kit}-${call.n}.webp`} />
          <b>{sp?.[2]}</b><span>{sp?.[3]}</span>
        </div>
      </div>
    </div>
  );
}
