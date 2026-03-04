import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { sneakers } from '../data/sneakers';
import SneakerCard from '../components/SneakerCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'drop-soon';
type ReleaseFilter = 'all' | 'fcfs' | 'raffle' | 'sold_out';
type BrandFilter = string;

const BRANDS = Array.from(new Set(sneakers.map((s) => s.brand)));

export default function ShopPage() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');
  const [releaseFilter, setReleaseFilter] = useState<ReleaseFilter>('all');
  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...sneakers];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.brand.toLowerCase().includes(q) ||
          s.colorway.toLowerCase().includes(q) ||
          s.tags.some((t: string) => t.toLowerCase().includes(q))
      );
    }

    if (releaseFilter !== 'all') {
      list = list.filter((s) => s.releaseType === releaseFilter);
    }

    if (brandFilter !== 'all') {
      list = list.filter((s) => s.brand === brandFilter);
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'drop-soon':
        list.sort((a, b) => {
          const ta = a.dropTime ? new Date(a.dropTime).getTime() : Infinity;
          const tb = b.dropTime ? new Date(b.dropTime).getTime() : Infinity;
          return ta - tb;
        });
        break;
      default:
        list.sort((a, b) => (a.isNew ? -1 : 1) - (b.isNew ? -1 : 1));
    }

    return list;
  }, [query, sort, releaseFilter, brandFilter]);

  const activeFiltersCount = [
    releaseFilter !== 'all',
    brandFilter !== 'all',
  ].filter(Boolean).length;

  return (
    <main className="min-h-screen pt-24 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1548759338-cd8c33be30db?w=1920&q=80" alt="Basketball" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 border-b-4 border-orange/30 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-10 bg-orange" />
            <span className="font-stamp text-lg text-orange tracking-wider">ALL RELEASES</span>
          </div>
          <h1 className="font-display text-5xl text-cream">球鞋商城</h1>
          <p className="font-body text-lg text-ghost mt-2">
            共 {filtered.length} 款 / {sneakers.length} 款
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-mist" />
            <input
              type="text"
              placeholder="搜索球鞋、品牌、配色..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-charcoal border-2 border-smoke text-cream placeholder-mist pl-12 pr-12 py-4 text-base font-body focus:outline-none focus:border-orange transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-mist hover:text-orange"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="bg-charcoal border-2 border-smoke text-ghost text-base font-body px-5 py-4 focus:outline-none focus:border-orange cursor-pointer min-w-[180px]"
          >
            <option value="newest">最新上架</option>
            <option value="price-asc">价格: 低到高</option>
            <option value="price-desc">价格: 高到低</option>
            <option value="drop-soon">即将发售</option>
          </select>

          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-3 border-2 px-5 py-4 font-body text-base transition-all ${
              filtersOpen || activeFiltersCount > 0
                ? 'border-orange text-orange bg-orange/10'
                : 'border-smoke text-ghost hover:border-orange hover:text-orange'
            }`}
          >
            <SlidersHorizontal size={18} />
            筛选
            {activeFiltersCount > 0 && (
              <span className="w-6 h-6 bg-orange text-void text-sm font-bold rounded-full flex items-center justify-center font-body">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {filtersOpen && (
          <div className="bg-charcoal border-2 border-orange/30 p-6 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display text-lg text-orange mb-4">发售类型</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { val: 'all' as ReleaseFilter, label: '全部' },
                  { val: 'fcfs' as ReleaseFilter, label: '先到先得' },
                  { val: 'raffle' as ReleaseFilter, label: '抽签' },
                  { val: 'sold_out' as ReleaseFilter, label: '已售罄' },
                ].map(({ val, label }) => (
                    <button
                      key={val}
                      onClick={() => setReleaseFilter(val)}
                      className={`font-body text-base px-4 py-2 border-2 transition-all ${
                        releaseFilter === val
                          ? 'border-orange text-orange bg-orange/10'
                          : 'border-smoke text-ghost hover:border-orange hover:text-orange'
                      }`}
                    >
                      {label}
                    </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg text-orange mb-4">品牌</h3>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setBrandFilter('all')}
                  className={`font-body text-base px-4 py-2 border-2 transition-all ${
                    brandFilter === 'all'
                      ? 'border-orange text-orange bg-orange/10'
                      : 'border-smoke text-ghost hover:border-orange hover:text-orange'
                  }`}
                >
                  全部
                </button>
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setBrandFilter(brand)}
                    className={`font-body text-base px-4 py-2 border-2 transition-all ${
                      brandFilter === brand
                        ? 'border-orange text-orange bg-orange/10'
                        : 'border-smoke text-ghost hover:border-orange hover:text-orange'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={() => {
                  setReleaseFilter('all');
                  setBrandFilter('all');
                }}
                className="text-red font-body text-base hover:text-yellow transition-colors flex items-center gap-2"
              >
                <X size={16} /> 清除筛选
              </button>
            )}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-2xl text-mist mb-4">未找到相关球鞋</p>
            <button
              onClick={() => {
                setQuery('');
                setReleaseFilter('all');
                setBrandFilter('all');
              }}
              className="font-body text-lg text-orange hover:text-yellow transition-colors"
            >
              清除所有筛选
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((s) => (
              <SneakerCard key={s.id} sneaker={s} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
