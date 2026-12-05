// Kit data and prices are illustrative sample content for the template; kit price = pieces −15 %
export type Gender = 'w' | 'm';
export type Mode = 'buy' | 'rent';
export type Piece = [name: string, grams: number, price: number];
export type Spot = [x: number, y: number, title: string, note: string];

export interface Kit { n: string; use: string; rate: number; rent: number; items: Piece[]; full: number; buy: number }
export interface Cond { n: string; t: number; w: number; rec: number; f: string; tint: string }
export interface BagLine { i: number; j?: number; mode: Mode; size: string; days: number; g: Gender }

const RAW: Omit<Kit, 'full' | 'buy'>[] = [
  { n: 'Summit Down', use: '8,000 m push', rate: -40, rent: 39, items: [['Baffled down suit', 1650, 890], ['Double boots + gaiters', 2400, 640], ['Liner gloves', 60, 45]] },
  { n: 'Alpine Shell', use: 'Mixed ridge', rate: -10, rent: 24, items: [['Hardshell jacket', 420, 380], ['Softshell trousers', 480, 190], ['Harness + 4 biners', 520, 160], ['Leather mountain boots', 1700, 330]] },
  { n: 'Ski Tour', use: 'Skin track', rate: -15, rent: 32, items: [['Touring jacket', 380, 320], ['Bib pants', 620, 290], ['Touring boots', 2600, 590]] },
  { n: 'Trail Run', use: 'Fast approach', rate: 8, rent: 12, items: [['Wind shell', 95, 120], ['Run shorts', 110, 55], ['Hydration vest', 290, 140], ['Trail shoes', 540, 160]] },
  { n: 'Rain Trek', use: 'Valley storms', rate: 5, rent: 15, items: [['Rain jacket', 360, 240], ['Trek trousers', 410, 120], ['Mid boots', 1100, 210]] },
  { n: 'Desert Trek', use: 'Dry heat', rate: 35, rent: 13, items: [['Linen sun shirt', 220, 85], ['Convertible pants', 380, 110], ['Desert boots', 900, 190], ['Neck gaiter', 40, 25]] },
  { n: 'Ice Line', use: 'Frozen falls', rate: -20, rent: 34, items: [['Belay softshell', 560, 260], ['Insulated trousers', 640, 230], ['Boots + crampons', 2800, 720]] },
  { n: 'Hut Night', use: 'Rest day', rate: 18, rent: 8, items: [['Wool fleece', 380, 120], ['Wool joggers', 340, 90], ['Hut slippers', 260, 60]] },
];
export const KITS: Kit[] = RAW.map((k) => {
  const full = k.items.reduce((a, b) => a + b[2], 0);
  return { ...k, full, buy: Math.round((full * 0.85) / 10) * 10 };
});

export const CONDS: Cond[] = [
  { n: 'Clear dawn', t: -6, w: 12, rec: 1, f: 'none', tint: 'transparent' },
  { n: 'Whiteout', t: -14, w: 48, rec: 6, f: 'brightness(1.12) contrast(.78) saturate(.4)', tint: 'linear-gradient(180deg,rgba(255,255,255,.7),rgba(220,230,240,.6))' },
  { n: 'Alpenglow', t: -3, w: 8, rec: 2, f: 'saturate(1.25) contrast(1.06) sepia(.15)', tint: 'linear-gradient(180deg,rgba(255,110,70,.85),rgba(255,180,110,.6))' },
  { n: 'Storm front', t: -18, w: 70, rec: 0, f: 'brightness(.78) contrast(1.12) saturate(.7)', tint: 'linear-gradient(180deg,rgba(40,50,80,.7),rgba(90,100,120,.5))' },
  { n: 'Night bivy', t: -22, w: 20, rec: 0, f: 'brightness(.62) contrast(1.15) saturate(.8)', tint: 'linear-gradient(180deg,rgba(30,40,110,.8),rgba(60,50,120,.6))' },
];

// fabric hotspots per kit: [x, y] on the 1024×1536 cut-out, piece, material; photo = img/fab/kit-<k>-<n>.webp
export const HOT: Spot[][] = [
  [[583, 500, 'Baffled down suit', 'Ripstop shell, sewn-through baffles'], [633, 1267, 'Gaiters', 'Coated nylon, snow-tight'], [260, 800, 'Liner gloves', 'Stretch fleece knit']],
  [[600, 567, 'Hardshell jacket', 'Three-layer membrane, water beads off'], [583, 1100, 'Softshell trousers', 'Stretch weave'], [427, 833, 'Harness', 'Webbing with bar-tack stitching']],
  [[683, 533, 'Touring jacket', 'Breathable ripstop'], [550, 1067, 'Bib pants', 'Cordura kick panels'], [593, 1450, 'Touring boots', 'Rigid shell']],
  [[683, 533, 'Wind shell', 'Ultralight ripstop'], [567, 750, 'Run shorts', 'Fine stretch weave'], [583, 417, 'Hydration vest', 'Spacer mesh']],
  [[633, 463, 'Rain jacket', 'Coated shell, water beads off'], [550, 1063, 'Trek trousers', 'Ripstop'], [617, 1430, 'Mid boots', 'Nubuck leather']],
  [[583, 467, 'Linen sun shirt', 'Open linen weave'], [550, 1063, 'Convertible pants', 'Cotton twill'], [510, 263, 'Neck gaiter', 'Soft jersey knit']],
  [[617, 467, 'Belay softshell', 'Brushed face'], [583, 1067, 'Insulated trousers', 'Quilted ripstop'], [617, 1430, 'Boots + crampons', 'Steel front points']],
  [[600, 500, 'Wool fleece', 'Sherpa pile'], [583, 1067, 'Wool joggers', 'Heather knit'], [617, 1363, 'Hut slippers', 'Nordic wool socks']],
];
// same pieces on the men's cut-outs (img/kit-m-<k>.webp), points moved to fit
const HOTM: [number, number][][] = [
  [[600, 400], [617, 1267], [260, 800]], [[600, 433], [583, 1100], [427, 817]], [[700, 567], [550, 1100], [633, 1450]], [[717, 567], [583, 867], [617, 400]],
  [[633, 433], [550, 1067], [617, 1417]], [[600, 467], [550, 1067], [510, 233]], [[617, 467], [583, 1067], [617, 1417]], [[617, 467], [600, 1067], [617, 1367]],
];
export const spots = (i: number, g: Gender): Spot[] =>
  g === 'm' ? HOT[i].map((s, n) => [HOTM[i][n][0], HOTM[i][n][1], s[2], s[3]] as Spot) : HOT[i];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const kitSrc = (i: number, g: Gender) => `img/kit-${g === 'm' ? 'm-' : ''}${i}.webp`;
export const eur = (v: number) => '€' + v.toLocaleString('en');
export const deg = (v: number) => String(v).replace('-', '−') + '°';
export const plural = (d: number) => `${d} day${d === 1 ? '' : 's'}`;
export const lineTotal = (b: BagLine) =>
  b.j != null ? KITS[b.i].items[b.j][2] : b.mode === 'buy' ? KITS[b.i].buy : KITS[b.i].rent * b.days;
