export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  colorway: string;
  sku: string;
  price: number;
  retailPrice: number;
  images: string[];
  thumbnail: string;
  sizes: SneakerSize[];
  releaseDate: string;
  releaseType: 'fcfs' | 'raffle' | 'confirmed' | 'sold_out';
  description: string;
  tags: string[];
  totalStock: number;
  soldCount: number;
  isNew: boolean;
  isFeatured: boolean;
  raffleDeadline?: string;
  dropTime?: string;
  accentColor: string;
}

export interface SneakerSize {
  us: number;
  eu: number;
  uk: number;
  stock: number;
}

export interface CartItem {
  sneaker: Sneaker;
  size: SneakerSize;
  quantity: number;
}

export interface RaffleEntry {
  sneakerId: string;
  size: number;
  enteredAt: string;
  confirmationCode: string;
  status: 'pending' | 'won' | 'lost';
}

export type ReleaseStatus = 'upcoming' | 'live' | 'sold_out' | 'ended';

export function getReleaseStatus(sneaker: Sneaker): ReleaseStatus {
  const now = new Date();
  const dropTime = sneaker.dropTime ? new Date(sneaker.dropTime) : null;

  if (sneaker.releaseType === 'sold_out') return 'sold_out';
  if (!dropTime) return 'upcoming';
  if (now < dropTime) return 'upcoming';
  if (sneaker.soldCount >= sneaker.totalStock) return 'sold_out';
  return 'live';
}

export function getTimeUntilDrop(sneaker: Sneaker): number {
  if (!sneaker.dropTime) return 0;
  return Math.max(0, new Date(sneaker.dropTime).getTime() - Date.now());
}

export { getSneakerById } from '../data/sneakers';
