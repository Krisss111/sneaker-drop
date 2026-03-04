import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Ticket, Clock, Flame } from 'lucide-react';
import { sneakers, featuredSneaker, getUpcomingSneakers } from '../data/sneakers';
import { getReleaseStatus } from '../types';
import SneakerCard from '../components/SneakerCard';
import Countdown from '../components/Countdown';

// 街头篮球风格背景 - 明亮、活力
const BASKBALL_BG = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1920&q=80';
const COURT_BG = 'https://images.unsplash.com/photo-1548759338-cd8c33be30db?w=1920&q=80';
const PLAYER_BG = 'https://images.unsplash.com/photo-1520012218364-3dbe62c99bee?w=1920&q=80';
const UPCOMING_BG = 'https://images.unsplash.com/photo-1519861531473-92002639313d?w=1920&q=80';
const ALL_PRODUCTS_BG = 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1920&q=80';

export default function HomePage() {
  const featured = featuredSneaker;
  const upcoming = getUpcomingSneakers().slice(0, 4);
  const hotDrops = sneakers.filter((s) => s.releaseType !== 'sold_out' && s.isFeatured).slice(0, 3);
  const status = getReleaseStatus(featured);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={BASKBALL_BG} alt="Street Basketball" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-void/90 via-void/70 to-void/90" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="slide-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-14 bg-gradient-to-b from-orange to-red" />
                <div>
                  <span className="font-stamp text-xl text-orange tracking-widest">★ FEATURED DROP ★</span>
                </div>
              </div>

              <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none tracking-tight mb-4">
                <span className="text-cream">{featured.name.split(' ').slice(0, 2).join(' ')}</span>
                <br />
                <span className="gradient-orange gradient-animate">{featured.name.split(' ').slice(2).join(' ')}</span>
              </h1>
              <p className="font-heading text-3xl text-ghost mb-3">{featured.colorway}</p>
              <p className="font-body text-lg text-mist tracking-widest mb-12">
                SKU: {featured.sku}
              </p>

              {status === 'upcoming' && featured.dropTime && (
                <div className="mb-12">
                  <p className="font-display text-xl text-yellow tracking-widest mb-5">⚡ DROP IN</p>
                  <Countdown targetDate={featured.dropTime} />
                </div>
              )}

              <div className="flex items-baseline gap-8 mb-12">
                <span className="font-display text-6xl text-orange text-glow-orange">
                  ¥{featured.price.toLocaleString()}
                </span>
                <span className="font-body text-xl text-mist line-through">
                  零售 ¥{featured.retailPrice.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-6">
                <Link
                  to={`/product/${featured.id}`}
                  className="btn-street btn-primary flex items-center gap-4 text-xl"
                >
                  {featured.releaseType === 'raffle' ? (
                    <>
                      <Ticket size={26} /> 参与抽签
                    </>
                  ) : (
                    <>
                      <Zap size={26} /> 立即购买
                    </>
                  )}
                </Link>
                <Link
                  to="/shop"
                  className="btn-street btn-outline flex items-center gap-3 text-lg group"
                >
                  全部球鞋
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-4 mt-12">
                {featured.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="font-marker text-lg text-orange border-3 border-orange/60 px-4 py-2 transform rotate-2"
                  >
                    ★ {tag} ★
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex justify-end items-center">
              <div className="relative corner-accent">
                <div className="w-[520px] h-[420px] overflow-hidden border-4 border-orange/50 shadow-2xl">
                  <img
                    src={featured.images[1] || featured.images[0]}
                    alt={featured.name}
                    className="w-full h-full object-cover float-anim"
                  />
                </div>
                <div className="absolute -inset-8 -z-10">
                  <div className="w-full h-full bg-gradient-to-br from-orange/40 to-red/40 blur-3xl opacity-60" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-orange text-void font-display text-2xl px-6 py-2">
                  {featured.releaseType === 'raffle' ? '🎰 RAFFLE' : '🔥 HOT'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <div className="flex flex-col items-center">
            <span className="font-stamp text-orange text-lg mb-2">SCROLL DOWN</span>
            <div className="w-8 h-14 border-4 border-orange/50 rounded-full flex justify-center pt-2">
              <div className="w-3 h-3 bg-orange rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Drops */}
      {upcoming.length > 0 && (
        <section className="relative py-20">
          <div className="absolute inset-0 z-0">
            <img src={UPCOMING_BG} alt="Basketball" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-void via-void/85 to-void" />
          </div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-5">
                <Clock size={32} className="text-orange" />
                <h2 className="font-display text-4xl tracking-wider text-cream">UPCOMING DROPS</h2>
              </div>
              <Link
                to="/drops"
                className="font-display text-xl text-orange hover:text-yellow transition-colors flex items-center gap-3 group"
              >
                VIEW ALL <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {upcoming.map((s) => (
                <SneakerCard key={s.id} sneaker={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hot Drops Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 z-0">
          <img src={COURT_BG} alt="Basketball Court" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-14">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <Flame size={36} className="text-red" />
                <span className="font-stamp text-2xl text-red tracking-wider">⚡ HOT RIGHT NOW ⚡</span>
              </div>
              <h2 className="font-display text-6xl text-cream">精选 Drops</h2>
            </div>
            <Link to="/shop" className="btn-street btn-outline text-lg">
              全部商品 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {hotDrops.map((s) => (
              <SneakerCard key={s.id} sneaker={s} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Raffle CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={PLAYER_BG} alt="Street Basketball" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/70 to-void/90" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="scoreboard p-16">
            <Ticket size={64} className="text-orange mx-auto mb-8 glow-orange" />
            <h2 className="font-display text-6xl gradient-orange mb-8">公平抽签系统</h2>
            <p className="font-body text-xl text-ghost max-w-xl mx-auto mb-10 leading-relaxed">
              我们采用公开透明的随机抽签机制，确保每位用户都有平等的购买机会。
              现在注册参与最新一期限量球鞋抽签。
            </p>
            <Link to="/raffle" className="btn-street btn-neon inline-flex items-center gap-4 text-xl">
              <Ticket size={24} /> 参与抽签
            </Link>
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 z-0">
          <img src={ALL_PRODUCTS_BG} alt="Basketball Sneakers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/85 to-void" />
        </div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-12 bg-yellow" />
            <h2 className="font-display text-5xl text-cream">全部发售</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sneakers.map((s) => (
              <SneakerCard key={s.id} sneaker={s} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
