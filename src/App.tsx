import { useCallback, useEffect, useRef, useState } from 'react';
import { Snackbar } from '@mui/material';
import { BagLine, CONDS, Gender, KITS, Mode } from './data';
import { useStageScale, vars } from './hooks';
import { AboutPanel, BuyPanel, Cart, ConditionsPanel, Header, KitStrip, Title } from './components/Panels';
import ModelStage from './components/ModelStage';

export default function App() {
  const { tall, s, w, h } = useStageScale();
  const [kit, setKit] = useState(0);
  const [g, setG] = useState<Gender>('w');
  const [cond, setCond] = useState(0);
  const [mode, setMode] = useState<Mode>('buy');
  const [size, setSize] = useState('M');
  const [days, setDays] = useState(3);
  const [zoom, setZoom] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const [touched, setTouched] = useState(false); // the first load plays its text intro a beat later
  const appRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number) => { setTouched(true); setKit((i + KITS.length) % KITS.length); }, []);
  const say = (text: string) => setToast({ id: Date.now(), text });

  // portrait: strip and weather chips stack on the product dock's real height
  useEffect(() => {
    const buy = stageRef.current!.querySelector<HTMLElement>('#buy')!;
    const ro = new ResizeObserver(() => stageRef.current!.style.setProperty('--dock', buy.offsetHeight + 'px'));
    ro.observe(buy);
    return () => ro.disconnect();
  }, []);

  // subtle parallax on background and model
  useEffect(() => {
    const f = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5, st = appRef.current!.style;
      st.setProperty('--bx', -x * 24 + 'px'); st.setProperty('--by', -y * 12 + 'px'); st.setProperty('--mx', x * 10 + 'px');
    };
    addEventListener('pointermove', f);
    return () => removeEventListener('pointermove', f);
  }, []);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (zoom && !bagOpen) setZoom(false); setBagOpen(false); }
      if (bagOpen) return;
      if (e.key === 'ArrowRight') go(kit + 1);
      if (e.key === 'ArrowLeft') go(kit - 1);
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [zoom, bagOpen, kit, go]);

  const add = (line: BagLine, label: string) => { setBag((b) => [...b, line]); say(`${label} added to bag`); };
  const c = CONDS[cond];

  const cls = ['app', tall && 'tall', mode === 'rent' && 'rent', zoom && 'close', bagOpen && 'bag'].filter(Boolean).join(' ');
  return (
    <div className={cls} ref={appRef}>
      <div id="scene">
        <div id="grade" style={{ filter: c.f }}>
          <div id="bg" style={{ backgroundImage: 'url(img/hut-wide.webp)' }} />
          <div id="tint" style={{ background: c.tint }} />
        </div>
        <div id="veil" />
      </div>

      <div id="stage" ref={stageRef} style={{ ...vars({ '--s': s }), width: w, height: h }}>
        <Header count={bag.length} onBag={() => setBagOpen(true)} />
        <Title kit={kit} base={touched ? 0 : 520} />
        <ConditionsPanel cond={cond} kit={kit} g={g} onCond={setCond} onTry={go} />
        <AboutPanel />
        <ModelStage kit={kit} g={g} zoom={zoom} tall={tall} stageW={w} onZoom={() => setZoom((z) => !z)} />
        <KitStrip kit={kit} g={g} cond={cond} zoom={zoom} onKit={go} onZoom={() => setZoom((z) => !z)} />
        <BuyPanel kit={kit} cond={cond} g={g} mode={mode} size={size} days={days}
          onG={(x) => { setTouched(true); setG(x); }} onMode={setMode} onSize={setSize} onDays={setDays}
          onPack={() => add({ i: kit, mode, size, days, g }, `${KITS[kit].n} kit`)}
          onPiece={(j) => add({ i: kit, j, mode: 'buy', size, days, g }, KITS[kit].items[j][0])} />
        <Cart open={bagOpen} bag={bag} onClose={() => setBagOpen(false)} onRemove={(j) => setBag((b) => b.filter((_, k) => k !== j))}
          onCheckout={() => say(bag.length ? 'Checkout is off in this demo store' : 'Your bag is empty')} />
      </div>

      <Snackbar key={toast?.id} open={!!toast} message={toast?.text} autoHideDuration={1800}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }} onClose={(_, r) => r !== 'clickaway' && setToast(null)} sx={{ top: '84px !important' }} />
    </div>
  );
}
