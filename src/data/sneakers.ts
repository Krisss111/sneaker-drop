import type { Sneaker } from '../types';

// Using high-quality sneaker images from Unsplash
const SNEAKER_IMAGES = {
  jordan1: [
    'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80',
    'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&q=80',
  ],
  yeezy: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
  ],
  nike: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
  ],
  airmax: [
    'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80',
    'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&q=80',
  ],
  dunk: [
    'https://images.unsplash.com/photo-1597248881519-db089d3744a5?w=800&q=80',
    'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=800&q=80',
  ],
  newbalance: [
    'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80',
    'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80',
  ],
};

const SIZES: { us: number; eu: number; uk: number }[] = [
  { us: 7, eu: 40, uk: 6 },
  { us: 7.5, eu: 40.5, uk: 6.5 },
  { us: 8, eu: 41, uk: 7 },
  { us: 8.5, eu: 42, uk: 7.5 },
  { us: 9, eu: 42.5, uk: 8 },
  { us: 9.5, eu: 43, uk: 8.5 },
  { us: 10, eu: 44, uk: 9 },
  { us: 10.5, eu: 44.5, uk: 9.5 },
  { us: 11, eu: 45, uk: 10 },
  { us: 12, eu: 46, uk: 11 },
];

function makeSizes(availableUs: number[], stock = 3) {
  return SIZES.filter(s => availableUs.includes(s.us)).map(s => ({ ...s, stock }));
}

// Dates relative to now
const now = new Date();
const inHours = (h: number) => new Date(now.getTime() + h * 3600000).toISOString();
const inDays = (d: number) => new Date(now.getTime() + d * 86400000).toISOString();
const pastDays = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const sneakers: Sneaker[] = [
  {
    id: 'aj1-chicago-reimagined',
    name: 'Air Jordan 1 Retro High OG',
    brand: 'Jordan Brand',
    colorway: 'Chicago Reimagined',
    sku: 'DZ5485-612',
    price: 1899,
    retailPrice: 1100,
    images: SNEAKER_IMAGES.jordan1,
    thumbnail: SNEAKER_IMAGES.jordan1[0],
    sizes: makeSizes([8, 8.5, 9, 9.5, 10, 10.5, 11], 2),
    releaseDate: inDays(2),
    releaseType: 'raffle',
    description: '经典芝加哥配色全新演绎，采用优质皮革鞋面，保留经典的红黑白三色设计。限量发售，全球仅3000双。',
    tags: ['Jordan', 'Limited', 'OG', 'Classic'],
    totalStock: 200,
    soldCount: 0,
    isNew: true,
    isFeatured: true,
    raffleDeadline: inDays(1),
    dropTime: inDays(2),
    accentColor: '#ff4444',
  },
  {
    id: 'yeezy-350-onyx',
    name: 'Yeezy Boost 350 V2',
    brand: 'Adidas x Ye',
    colorway: 'Onyx',
    sku: 'HQ4540',
    price: 2299,
    retailPrice: 1499,
    images: SNEAKER_IMAGES.yeezy,
    thumbnail: SNEAKER_IMAGES.yeezy[0],
    sizes: makeSizes([7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12], 1),
    releaseDate: inHours(6),
    releaseType: 'fcfs',
    description: '全黑配色 Yeezy 350 V2，Primeknit 编织鞋面搭配 Boost 中底缓震科技。发售即售罄，把握机会。',
    tags: ['Yeezy', 'Adidas', 'Boost', 'Triple Black'],
    totalStock: 150,
    soldCount: 143,
    isNew: false,
    isFeatured: true,
    dropTime: inHours(6),
    accentColor: '#ccff00',
  },
  {
    id: 'nike-dunk-low-panda',
    name: 'Nike Dunk Low Retro',
    brand: 'Nike',
    colorway: 'Panda',
    sku: 'DD1391-100',
    price: 999,
    retailPrice: 799,
    images: SNEAKER_IMAGES.dunk,
    thumbnail: SNEAKER_IMAGES.dunk[0],
    sizes: makeSizes([7, 8, 9, 10, 11], 5),
    releaseDate: inHours(2),
    releaseType: 'fcfs',
    description: '黑白熊猫配色 Dunk Low，经典街头配色，百搭实穿。已进入发售倒计时，准备好你的手速。',
    tags: ['Nike', 'Dunk', 'Panda', 'Retro'],
    totalStock: 300,
    soldCount: 280,
    isNew: false,
    isFeatured: false,
    dropTime: inHours(2),
    accentColor: '#ffffff',
  },
  {
    id: 'am1-travis-scott',
    name: 'Air Max 1',
    brand: 'Nike x Travis Scott',
    colorway: 'Baroque Brown',
    sku: 'DO9392-200',
    price: 4599,
    retailPrice: 1599,
    images: SNEAKER_IMAGES.airmax,
    thumbnail: SNEAKER_IMAGES.airmax[0],
    sizes: makeSizes([8, 8.5, 9, 9.5, 10, 11], 1),
    releaseDate: inDays(5),
    releaseType: 'raffle',
    description: 'Travis Scott x Nike Air Max 1 联名款，倒钩勾设计引爆潮流圈。限量抽签，全球仅1500双。',
    tags: ['Travis Scott', 'Nike', 'Collab', 'Air Max'],
    totalStock: 100,
    soldCount: 0,
    isNew: true,
    isFeatured: true,
    raffleDeadline: inDays(3),
    dropTime: inDays(5),
    accentColor: '#c8a882',
  },
  {
    id: 'nb-2002r-protection-pack',
    name: 'New Balance 2002R',
    brand: 'New Balance',
    colorway: 'Protection Pack Teal',
    sku: 'M2002RDA',
    price: 1299,
    retailPrice: 899,
    images: SNEAKER_IMAGES.newbalance,
    thumbnail: SNEAKER_IMAGES.newbalance[0],
    sizes: makeSizes([7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12], 3),
    releaseDate: pastDays(1),
    releaseType: 'fcfs',
    description: 'New Balance 2002R Protection Pack 蓝绿配色，ENCAP 中底科技提供卓越缓震，Y2K 复古设计。',
    tags: ['New Balance', '2002R', 'Y2K', 'Teal'],
    totalStock: 400,
    soldCount: 250,
    isNew: false,
    isFeatured: false,
    dropTime: pastDays(1),
    accentColor: '#4ecdc4',
  },
  {
    id: 'jordan4-military-blue',
    name: 'Air Jordan 4 Retro',
    brand: 'Jordan Brand',
    colorway: 'Military Blue 2024',
    sku: 'FV5029-141',
    price: 2899,
    retailPrice: 1299,
    images: SNEAKER_IMAGES.jordan1,
    thumbnail: 'https://images.unsplash.com/photo-1584735175315-9d5df23be71b?w=800&q=80',
    sizes: makeSizes([8, 8.5, 9, 9.5, 10, 10.5, 11, 12], 2),
    releaseDate: inDays(10),
    releaseType: 'raffle',
    description: 'Air Jordan 4 军蓝配色2024年复刻，标志性的飞翼和网眼设计依旧经典，搭配白色可见气垫。',
    tags: ['Jordan', 'Military Blue', 'OG', 'Retro'],
    totalStock: 180,
    soldCount: 0,
    isNew: true,
    isFeatured: false,
    raffleDeadline: inDays(7),
    dropTime: inDays(10),
    accentColor: '#4a7cc7',
  },
  {
    id: 'sb-dunk-homer-simpson',
    name: 'Nike SB Dunk Low Pro',
    brand: 'Nike SB',
    colorway: 'Homer',
    sku: 'DO9395-001',
    price: 3299,
    retailPrice: 999,
    images: SNEAKER_IMAGES.dunk,
    thumbnail: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    sizes: makeSizes([7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11], 1),
    releaseDate: pastDays(3),
    releaseType: 'sold_out',
    description: '辛普森一家联名 SB Dunk，Homer Simpson 经典形象，超高话题度。已售罄，二级市场火爆。',
    tags: ['Nike SB', 'Dunk', 'Homer', 'Collab'],
    totalStock: 80,
    soldCount: 80,
    isNew: false,
    isFeatured: false,
    dropTime: pastDays(3),
    accentColor: '#ffcc00',
  },
  {
    id: 'yeezy-foam-runner',
    name: 'Yeezy Foam Runner',
    brand: 'Adidas x Ye',
    colorway: 'Carbon',
    sku: 'GV6778',
    price: 1599,
    retailPrice: 1099,
    images: SNEAKER_IMAGES.yeezy,
    thumbnail: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80',
    sizes: makeSizes([7, 8, 9, 10, 11, 12], 4),
    releaseDate: inDays(14),
    releaseType: 'fcfs',
    description: 'Yeezy Foam Runner 碳黑配色，采用藻类生物基材料制成，未来感十足。14天后正式发售。',
    tags: ['Yeezy', 'Foam Runner', 'Carbon', 'Eco'],
    totalStock: 500,
    soldCount: 0,
    isNew: true,
    isFeatured: false,
    dropTime: inDays(14),
    accentColor: '#333333',
  },
];

export const featuredSneaker = sneakers.find(s => s.id === 'aj1-chicago-reimagined')!;

export function getSneakerById(id: string): Sneaker | undefined {
  return sneakers.find(s => s.id === id);
}

export function getSneakersByType(type: Sneaker['releaseType']): Sneaker[] {
  return sneakers.filter(s => s.releaseType === type);
}

export function getUpcomingSneakers(): Sneaker[] {
  const now = new Date();
  return sneakers.filter(s => s.dropTime && new Date(s.dropTime) > now).sort(
    (a, b) => new Date(a.dropTime!).getTime() - new Date(b.dropTime!).getTime()
  );
}
