import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Ticket,
  Share2,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Zap,
} from 'lucide-react';
import { getSneakerById, getReleaseStatus, type SneakerSize } from '../types';
import { useApp } from '../context/AppContext';
import Countdown from '../components/Countdown';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const sneaker = id ? getSneakerById(id) : undefined;
  const { addToCart, notify, state } = useApp();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SneakerSize | null>(null);
  const [sizeUnit, setSizeUnit] = useState<'us' | 'eu' | 'uk'>('us');

  if (!sneaker) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-2xl text-mist mb-4">球鞋未找到</p>
          <Link to="/shop" className="font-body text-lg text-orange hover:text-yellow">
            ← 返回商城
          </Link>
        </div>
      </main>
    );
  }

  const status = getReleaseStatus(sneaker);
  const stockPct = Math.round(
    ((sneaker.totalStock - sneaker.soldCount) / sneaker.totalStock) * 100
  );
  const inCart = state.cart.some(
    (i) => i.sneaker.id === sneaker.id && i.size.us === selectedSize?.us
  );
  const hasRaffleEntry = state.raffleEntries.some((e) => e.sneakerId === sneaker.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      notify('请先选择尺码', 'error');
      return;
    }
    if (selectedSize.stock === 0) {
      notify('该尺码已售罄', 'error');
      return;
    }
    addToCart(sneaker, selectedSize);
    notify(`已加入购物车 — US ${selectedSize.us}`, 'success');
  };

  const handleRaffle = () => {
    if (!selectedSize) {
      notify('请先选择尺码', 'error');
      return;
    }
    if (hasRaffleEntry) {
      notify('你已参与过此鞋款的抽签', 'info');
      return;
    }
    window.location.href = `/raffle?sneakerId=${sneaker.id}&size=${selectedSize.us}`;
  };

  return (
    <main className="min-h-screen pt-24 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1920&q=80" alt="Basketball" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/85 to-void" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <Link
            to="/shop"
            className="flex items-center gap-2 text-ghost hover:text-orange font-body text-lg transition-colors"
          >
            <ArrowLeft size={20} /> SHOP
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div
              className="relative bg-iron overflow-hidden aspect-[4/3] border-4 border-orange/20"
            >
              <img
                src={sneaker.images[activeImg]}
                alt={sneaker.name}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${sneaker.accentColor}, transparent 70%)`,
                }}
              />
              {sneaker.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImg((p) => (p - 1 + sneaker.images.length) % sneaker.images.length)
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-void/70 flex items-center justify-center text-cream hover:text-orange border-2 border-smoke hover:border-orange transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImg((p) => (p + 1) % sneaker.images.length)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-void/70 flex items-center justify-center text-cream hover:text-orange border-2 border-smoke hover:border-orange transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-3 mt-4">
              {sneaker.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 overflow-hidden border-3 transition-all ${
                    activeImg === i ? 'border-orange' : 'border-smoke hover:border-ash'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-body text-sm text-mist tracking-wider uppercase mb-2">
                  {sneaker.brand}
                </p>
                <h1 className="font-display text-4xl lg:text-5xl text-cream leading-tight">
                  {sneaker.name}
                </h1>
                <p className="font-heading text-2xl text-ghost mt-2">{sneaker.colorway}</p>
              </div>
              <button className="text-ghost hover:text-orange p-3 transition-colors border-2 border-smoke hover:border-orange">
                <Share2 size={22} />
              </button>
            </div>

            <p className="font-body text-sm text-smoke tracking-widest mb-8">
              SKU: {sneaker.sku}
            </p>

            <div className="flex items-center gap-6 mb-8">
              <span className="font-display text-5xl text-orange text-glow-orange">
                ¥{sneaker.price.toLocaleString()}
              </span>
              <div>
                <span className="font-body text-lg text-mist line-through block">
                  零售 ¥{sneaker.retailPrice.toLocaleString()}
                </span>
                <span className="font-stamp text-sm text-red">
                  溢价{' '}
                  {Math.round(((sneaker.price - sneaker.retailPrice) / sneaker.retailPrice) * 100)}%
                </span>
              </div>
            </div>

            {status === 'upcoming' && sneaker.dropTime && (
              <div className="bg-charcoal border-2 border-orange/30 p-6 mb-6">
                <p className="font-display text-lg text-yellow mb-4">
                  {sneaker.releaseType === 'raffle' ? '抽签截止倒计时' : '发售倒计时'}
                </p>
                <Countdown
                  targetDate={
                    sneaker.releaseType === 'raffle' && sneaker.raffleDeadline
                      ? sneaker.raffleDeadline
                      : sneaker.dropTime
                  }
                />
              </div>
            )}

            {status !== 'sold_out' && (
              <div className="mb-8">
                <div className="flex justify-between font-body text-base text-mist mb-2">
                  <span>库存状态</span>
                  <span className={stockPct < 20 ? 'text-red font-bold' : 'text-yellow'}>
                    {status === 'upcoming'
                      ? '即将开放'
                      : `剩余 ${sneaker.totalStock - sneaker.soldCount} 双`}
                  </span>
                </div>
                <div className="h-3 bg-steel">
                  <div
                    className={`h-full transition-all duration-500 ${
                      stockPct < 20 ? 'bg-red' : 'bg-orange'
                    }`}
                    style={{ width: `${stockPct}%` }}
                  />
                </div>
              </div>
            )}

            {status !== 'sold_out' && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-display text-lg text-orange">选择尺码</p>
                  <div className="flex border-2 border-orange">
                    {(['us', 'eu', 'uk'] as const).map((unit) => (
                      <button
                        key={unit}
                        onClick={() => setSizeUnit(unit)}
                        className={`font-body text-sm px-4 py-2 uppercase tracking-wider transition-all ${
                          sizeUnit === unit
                            ? 'bg-orange text-void'
                            : 'text-ghost hover:text-orange'
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-3">
                  {sneaker.sizes.map((size: SneakerSize) => {
                    const isSelected = selectedSize?.us === size.us;
                    const isOos = size.stock === 0;
                    return (
                      <button
                        key={size.us}
                        onClick={() => !isOos && setSelectedSize(size)}
                        disabled={isOos}
                        className={`py-4 font-body text-lg border-3 transition-all relative ${
                          isSelected
                            ? 'border-orange text-orange bg-orange/10 glow-orange'
                            : isOos
                            ? 'border-smoke/30 text-smoke/40 cursor-not-allowed'
                            : 'border-smoke text-ghost hover:border-orange hover:text-orange'
                        }`}
                      >
                        {size[sizeUnit]}
                        {isOos && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-full h-1 bg-smoke/60 rotate-45 absolute" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedSize && (
                  <p className="font-body text-base text-mist mt-3">
                    US {selectedSize.us} = EU {selectedSize.eu} = UK {selectedSize.uk}
                  </p>
                )}
              </div>
            )}

            {status === 'sold_out' ? (
              <div className="flex items-center gap-3 text-mist font-body text-lg border-2 border-smoke/50 px-5 py-4 mb-6 bg-charcoal">
                <AlertCircle size={22} />
                <span>此款已售罄</span>
              </div>
            ) : sneaker.releaseType === 'raffle' ? (
              <button
                onClick={handleRaffle}
                disabled={hasRaffleEntry}
                className={`w-full flex items-center justify-center gap-3 font-display text-2xl tracking-wider px-6 py-5 transition-all mb-6 ${
                  hasRaffleEntry
                    ? 'bg-steel text-ghost cursor-not-allowed border-2 border-smoke'
                    : 'bg-yellow text-void hover:bg-yellow/90'
                }`}
              >
                {hasRaffleEntry ? (
                  <>
                    <CheckCircle size={24} /> 已参与抽签
                  </>
                ) : (
                  <>
                    <Ticket size={24} /> 参与抽签
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                disabled={status === 'upcoming'}
                className={`w-full flex items-center justify-center gap-3 font-display text-2xl tracking-wider px-6 py-5 transition-all mb-6 ${
                  status === 'upcoming'
                    ? 'bg-steel text-ghost cursor-not-allowed border-2 border-smoke'
                    : inCart
                    ? 'bg-orange/20 text-orange border-2 border-orange hover:bg-orange/30'
                    : 'bg-orange text-void hover:bg-orange-dark'
                }`}
              >
                {status === 'upcoming' ? (
                  <>
                    <Zap size={24} /> 即将发售
                  </>
                ) : inCart ? (
                  <>
                    <CheckCircle size={24} /> 已加入购物车
                  </>
                ) : (
                  <>
                    <ShoppingBag size={24} /> 加入购物车
                  </>
                )}
              </button>
            )}

            <div className="border-t-2 border-smoke pt-6">
              <h3 className="font-display text-xl text-orange mb-4">商品详情</h3>
              <p className="font-body text-lg text-ghost leading-relaxed">{sneaker.description}</p>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {sneaker.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="font-marker text-base text-orange border-2 border-orange/50 px-3 py-1"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
