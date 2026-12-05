import { MouseEvent } from 'react';
import { Backdrop, ButtonBase, IconButton, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import CloseIcon from '@mui/icons-material/Close';
import { BagLine, CONDS, deg, eur, Gender, KITS, kitSrc, lineTotal, Mode, plural, SIZES } from '../data';
import { Roll, useTween, vars } from '../hooks';

/** template links are inert */
export const inert = (e: MouseEvent) => e.preventDefault();
const thumb = (i: number, g: Gender) => ({ backgroundImage: `url(${kitSrc(i, g)})` });

export function Header({ count, onBag }: { count: number; onBag: () => void }) {
  return (
    <header id="hdr" className="intro" style={vars({ '--d': 0 })}>
      <a id="logo" href="#" onClick={inert}>summit<i>.</i></a>
      <nav id="menu" aria-label="Main">
        <a href="#" className="on" onClick={inert}>Kits</a>
        {['Rent', 'Guides', 'Journal', 'Help'].map((t) => <a key={t} href="#" onClick={inert}>{t}</a>)}
      </nav>
      <div id="tools">
        <IconButton className="round" id="search" aria-label="Search"><SearchIcon fontSize="small" /></IconButton>
        <IconButton className="round" aria-label="Account"><PersonOutlineIcon fontSize="small" /></IconButton>
        <ButtonBase id="bagBtn" aria-label="Open bag" onClick={onBag}>
          Bag <span key={count} id="bagN" className={count ? 'bump' : ''}>{count}</span>
        </ButtonBase>
      </div>
    </header>
  );
}

export function Title({ kit, base }: { kit: number; base: number }) {
  const k = KITS[kit];
  return (
    <div id="title">
      <span className="pill intro" style={vars({ '--d': 200 })}>
        <span>{String(kit + 1).padStart(2, '0')} / {String(KITS.length).padStart(2, '0')}</span>
        <span key={kit}><Roll text={k.n} base={base + 80} step={22} chars /></span>
      </span>
      <h1>
        <span id="hl1"><Roll text="Dress for the" base={300} step={70} /></span>
        <span id="hl2" key={kit}><Roll text={k.use.toLowerCase()} base={base} step={80} /></span>
      </h1>
    </div>
  );
}

export function ConditionsPanel({ cond, kit, g, onCond, onTry }: { cond: number; kit: number; g: Gender; onCond: (i: number) => void; onTry: (i: number) => void }) {
  const c = CONDS[cond], rec = KITS[c.rec], wearing = c.rec === kit;
  return (
    <section id="cond" className="glass intro" style={vars({ '--d': 150 })}>
      <div className="head"><h3>Where are you going</h3><div className="label">Pick the weather, we match the kit</div></div>
      <div id="condRows">
        {CONDS.map((x, i) => (
          <ButtonBase key={x.n} className={'c-row' + (i === cond ? ' on' : '')} onClick={() => onCond(i)}>
            <span>{x.n}</span><span>{deg(x.t)} · {x.w} km/h</span>
          </ButtonBase>
        ))}
      </div>
      <div id="rec">
        <span className="th" style={thumb(c.rec, g)} />
        <span><span className="label">Best for {c.n.toLowerCase()}</span><b>{rec.n}</b></span>
        <ButtonBase id="tryRec" disabled={wearing} onClick={() => onTry(c.rec)}>{wearing ? 'Wearing' : 'Try it'}</ButtonBase>
      </div>
    </section>
  );
}

export function AboutPanel() {
  return (
    <section id="about" className="glass intro" style={vars({ '--d': 380 })}>
      <div className="label">Mountain outfitter</div>
      <p>Eight complete kits, hut to summit. Buy the set, pick single pieces or rent it for the trip.</p>
      <div className="btns"><a className="btn dark" href="#" onClick={inert}>Shop all kits</a><a className="btn" href="#" onClick={inert}>How renting works</a></div>
    </section>
  );
}

export function KitStrip({ kit, g, cond, zoom, onKit, onZoom }: { kit: number; g: Gender; cond: number; zoom: boolean; onKit: (i: number) => void; onZoom: () => void }) {
  return (
    <div id="strip" className="glass intro" style={vars({ '--d': 320 })}>
      <IconButton className="round" id="prev" aria-label="Previous kit" onClick={() => onKit(kit - 1)}><ChevronLeftIcon fontSize="small" /></IconButton>
      <div id="thumbs">
        {KITS.map((k, i) => (
          <ButtonBase key={k.n} className={'th' + (i === kit ? ' on' : '') + (i === CONDS[cond].rec ? ' rec' : '')} aria-label={k.n} title={k.n} style={thumb(i, g)} onClick={() => onKit(i)} />
        ))}
      </div>
      <IconButton className="round" id="next" aria-label="Next kit" onClick={() => onKit(kit + 1)}><ChevronRightIcon fontSize="small" /></IconButton>
      <IconButton className="round" id="zoomBtn" aria-label={zoom ? 'Zoom out' : 'Zoom in on the model'} aria-pressed={zoom} onClick={onZoom}>
        {zoom ? <ZoomOutIcon fontSize="small" /> : <ZoomInIcon fontSize="small" />}
      </IconButton>
    </div>
  );
}

interface BuyProps {
  kit: number; cond: number; g: Gender; mode: Mode; size: string; days: number;
  onG: (g: Gender) => void; onMode: (m: Mode) => void; onSize: (s: string) => void; onDays: (d: number) => void;
  onPack: () => void; onPiece: (j: number) => void;
}
export function BuyPanel(p: BuyProps) {
  const k = KITS[p.kit], c = CONDS[p.cond], ok = k.rate <= c.t;
  const price = useTween(p.mode === 'buy' ? k.buy : k.rent * p.days);
  const kg = (k.items.reduce((a, b) => a + b[1], 0) / 1000).toFixed(2);
  return (
    <section id="buy" className="glass intro" style={vars({ '--d': 260 })}>
      <div id="buyHead"><h3>{k.n}</h3><div className="label" id="meta">{kg} kg · rated to {deg(k.rate)}C</div></div>
      <div id="fit" className={ok ? '' : 'warn'}>{ok ? `Warm enough for ${c.n.toLowerCase()}` : `Too light for ${c.n.toLowerCase()} (${deg(c.t)})`}</div>
      <div className="sep" id="buySep" />
      <div className="seg" id="fitG" style={{ marginBottom: 8 }}>
        <ButtonBase className={p.g === 'w' ? 'on' : ''} onClick={() => p.onG('w')}>Women's</ButtonBase>
        <ButtonBase className={p.g === 'm' ? 'on' : ''} onClick={() => p.onG('m')}>Men's</ButtonBase>
      </div>
      <div className="seg" id="mode">
        <ButtonBase className={p.mode === 'buy' ? 'on' : ''} onClick={() => p.onMode('buy')}>Buy</ButtonBase>
        <ButtonBase className={p.mode === 'rent' ? 'on' : ''} onClick={() => p.onMode('rent')}>Rent</ButtonBase>
      </div>
      <div id="rentRow">
        <span className="label">{eur(k.rent)} per day</span>
        <div className="step">
          <ButtonBase aria-label="Fewer days" onClick={() => p.onDays(Math.max(1, p.days - 1))}>−</ButtonBase>
          <span id="days">{plural(p.days)}</span>
          <ButtonBase aria-label="More days" onClick={() => p.onDays(Math.min(21, p.days + 1))}>+</ButtonBase>
        </div>
      </div>
      <div className="row"><span className="label">Size</span><a href="#" onClick={inert}>Size guide</a></div>
      <div id="sizes">
        {SIZES.map((s) => <ButtonBase key={s} className={s === p.size ? 'on' : ''} onClick={() => p.onSize(s)}>{s}</ButtonBase>)}
      </div>
      <div className="row" id="itemsRow"><span className="label">In this kit</span><span className="label" id="save">Save {eur(k.full - k.buy)} as a kit</span></div>
      <ul id="items" className="fresh" key={p.kit}>
        {k.items.map((it, j) => (
          <li key={it[0]} style={vars({ '--d': j * 60 })}>
            <span>{it[0]}</span><span className="pr">{eur(it[2])}</span>
            <ButtonBase className="add" aria-label={`Add ${it[0]} to bag`} onClick={() => p.onPiece(j)}>+</ButtonBase>
          </li>
        ))}
      </ul>
      <ButtonBase id="pack" onClick={p.onPack}>
        <span>{p.mode === 'buy' ? 'Add kit to bag' : `Rent for ${plural(p.days)}`}</span>
        <span id="price">€<span id="priceV">{price.toLocaleString('en')}</span></span>
      </ButtonBase>
      <div className="links"><a href="#" onClick={inert}>Delivery and returns</a><a href="#" onClick={inert}>Ask a guide</a></div>
    </section>
  );
}

export function Cart({ open, bag, onClose, onRemove, onCheckout }: { open: boolean; bag: BagLine[]; onClose: () => void; onRemove: (j: number) => void; onCheckout: () => void }) {
  const sub = bag.reduce((a, b) => a + lineTotal(b), 0);
  return (
    <>
      <Backdrop id="scrim" open={open} onClick={onClose} sx={{ position: 'absolute', zIndex: 9 }} />
      <Paper component="aside" id="cart" className="glass" elevation={0} aria-label="Bag" aria-hidden={!open}>
        <header>
          <h2>Your bag</h2>
          <IconButton className="round" id="close" aria-label="Close bag" onClick={onClose}><CloseIcon fontSize="small" /></IconButton>
        </header>
        <ul id="lines">
          {bag.map((b, j) => {
            const k = KITS[b.i], fitL = b.g === 'm' ? "Men's" : "Women's";
            const name = b.j != null ? k.items[b.j][0] : `${k.n} kit`;
            const how = b.j != null ? `From ${k.n} · ${fitL} ${b.size}` : b.mode === 'buy' ? `Buy · ${fitL} ${b.size}` : `Rent ${plural(b.days)} · ${fitL} ${b.size}`;
            return (
              <li key={j}>
                <span className="th" style={thumb(b.i, b.g)} />
                <span><b>{name}</b><small>{how}</small><br /><ButtonBase className="rm" onClick={() => onRemove(j)}>Remove</ButtonBase></span>
                <span className="p">{eur(lineTotal(b))}</span>
              </li>
            );
          })}
        </ul>
        {!bag.length && <div id="empty">Your bag is empty. Pick a kit or a single piece and add it here</div>}
        <footer>
          <div className="row"><span>Subtotal</span><span id="sub">{eur(sub)}</span></div>
          <ButtonBase id="checkout" onClick={onCheckout}>Checkout</ButtonBase>
          <div className="note">Shipping and taxes are calculated at checkout</div>
        </footer>
      </Paper>
    </>
  );
}
