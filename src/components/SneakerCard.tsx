import { Link } from 'react-router-dom';
import type { Sneaker } from '../types';
import { getReleaseStatus } from '../types';
import { useCountdown } from '../hooks/useCountdown';
import { Clock, Ticket, Zap, Flame } from 'lucide-react';

interface SneakerCardProps {
  sneaker: Sneaker;
  featured?: boolean;
}

export default function SneakerCard({ sneaker, featured = false }: SneakerCardProps) {
  const status = getReleaseStatus(sneaker);
  const countdown = useCountdown(sneaker.dropTime);
  const stockPct = Math.round(((sneaker.totalStock - sneaker.soldCount) / sneaker.totalStock) * 100);

  const statusConfig = {
    upcoming: { label: 'COMING SOON', color: 'text-yellow', bg: 'tag-stamp tag-raffle' },
    live: { label: 'LIVE NOW', color: 'text-orange', bg: 'tag-stamp tag-hot' },
    sold_out: { label: 'SOLD OUT', color: 'text-mist', bg: 'tag-stamp tag-soldout' },
    ended: { label: 'ENDED', color: 'text-mist', bg: 'tag-stamp tag-soldout' },
  };

  const cfg = statusConfig[status];

  return (
    <Link to={`/product/${sneaker.id}`} className="group block">
      <div
        className={`card-street overflow-hidden relative ${
          featured ? 'h-full' : ''
        }`}
      >
        <div className={`relative overflow-hidden bg-iron ${featured ? 'h-80' : 'h-60'}`}>
          <img
            src={sneaker.thumbnail}
            alt={sneaker.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {sneaker.isNew && (
              <span className="tag-stamp tag-new">
                <Flame size={14} className="inline mr-1" /> NEW
              </span>
            )}
            {sneaker.releaseType === 'raffle' && status !== 'sold_out' && (
              <span className="tag-stamp tag-raffle">
                <Ticket size={14} className="inline mr-1" /> RAFFLE
              </span>
            )}
          </div>

          <div className="absolute top-4 right-4">
            <span className={cfg.bg}>{cfg.label}</span>
          </div>

          {status === 'upcoming' && countdown.total > 0 && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-void to-transparent px-4 py-4">
              <div className="flex items-center gap-2 text-yellow">
                <Clock size={16} />
                <span className="font-display text-lg tracking-wider">
                  {countdown.days > 0 ? `${countdown.days}D ` : ''}
                  {String(countdown.hours).padStart(2, '0')}:
                  {String(countdown.minutes).padStart(2, '0')}:
                  {String(countdown.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>
          )}

          {status === 'sold_out' && (
            <div className="absolute inset-0 bg-void/70 flex items-center justify-center">
              <span className="font-display text-4xl text-mist tracking-widest border-4 border-mist px-6 py-2 rotate-[-12deg]">
                SOLD OUT
              </span>
            </div>
          )}

          {status === 'live' && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-orange/30 to-transparent px-4 py-4">
              <div className="flex items-center gap-2 text-orange pulse-orange">
                <Zap size={18} className="fill-orange" />
                <span className="font-display text-lg tracking-wider">抢购中</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-5">
          <p className="font-body text-xs text-mist tracking-wider uppercase mb-1">{sneaker.brand}</p>
          <h3 className="font-heading text-xl text-cream leading-tight mb-1 group-hover:text-orange transition-colors">
            {sneaker.name}
          </h3>
          <p className="text-ghost text-sm mb-4">{sneaker.colorway}</p>

          {status !== 'sold_out' && status !== 'ended' && (
            <div className="mb-4">
              <div className="flex justify-between text-xs font-body text-mist mb-1">
                <span>STOCK</span>
                <span className={stockPct < 20 ? 'text-red font-bold' : 'text-yellow'}>
                  {stockPct}%
                </span>
              </div>
              <div className="h-2 bg-steel overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    stockPct < 20 ? 'bg-red' : 'bg-orange'
                  }`}
                  style={{ width: `${stockPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-end justify-between">
            <div>
              <p className="font-display text-3xl text-orange text-glow-orange">
                ¥{sneaker.price.toLocaleString()}
              </p>
              <p className="font-body text-xs text-mist line-through">
                零售 ¥{sneaker.retailPrice.toLocaleString()}
              </p>
            </div>
            <div
              className={`font-display text-sm tracking-wider px-3 py-1.5 border-2 ${
                status === 'live'
                  ? 'bg-orange border-orange text-void'
                  : status === 'sold_out'
                  ? 'border-smoke text-mist'
                  : 'border-orange text-orange group-hover:bg-orange group-hover:text-void'
              } transition-all`}
            >
              {sneaker.releaseType === 'raffle' && status !== 'sold_out'
                ? 'ENTER'
                : status === 'live'
                ? 'BUY'
                : 'VIEW'}
            </div>
          </div>
        </div>

        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-orange/0 group-hover:border-orange transition-all" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-orange/0 group-hover:border-orange transition-all" />
      </div>
    </Link>
  );
}
