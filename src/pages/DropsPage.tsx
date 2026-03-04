import { Clock, Zap } from 'lucide-react';
import { getUpcomingSneakers, sneakers } from '../data/sneakers';
import SneakerCard from '../components/SneakerCard';
import { getReleaseStatus } from '../types';

export default function DropsPage() {
  const upcoming = getUpcomingSneakers();
  const live = sneakers.filter((s) => getReleaseStatus(s) === 'live');
  const past = sneakers.filter((s) => {
    const st = getReleaseStatus(s);
    return st === 'sold_out' || st === 'ended';
  });

  return (
    <main className="min-h-screen pt-24 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1548759338-cd8c33be30db?w=1920&q=80" alt="Basketball" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 border-b-4 border-yellow/30 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-10 bg-yellow" />
            <span className="font-stamp text-lg text-yellow tracking-wider">RELEASE CALENDAR</span>
          </div>
          <h1 className="font-display text-5xl text-cream">发售日历</h1>
        </div>

        {live.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <Zap size={28} className="text-orange fill-orange" />
              <h2 className="font-display text-3xl tracking-wider text-orange">LIVE NOW</h2>
              <div className="w-3 h-3 bg-orange rounded-full pulse-orange" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {live.map((s) => (
                <SneakerCard key={s.id} sneaker={s} />
              ))}
            </div>
          </section>
        )}

        {upcoming.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <Clock size={28} className="text-yellow" />
              <h2 className="font-display text-3xl tracking-wider text-yellow">UPCOMING DROPS</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcoming.map((s) => (
                <SneakerCard key={s.id} sneaker={s} />
              ))}
            </div>
          </section>
        )}

        {past.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-6 h-6 border-2 border-smoke" />
              <h2 className="font-display text-3xl tracking-wider text-mist">PAST DROPS</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-60">
              {past.map((s) => (
                <SneakerCard key={s.id} sneaker={s} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
