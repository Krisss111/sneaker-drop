import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Ticket, CheckCircle, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { sneakers } from '../data/sneakers';
import { useApp } from '../context/AppContext';
import { getReleaseStatus } from '../types';
import Countdown from '../components/Countdown';
import SneakerCard from '../components/SneakerCard';

function generateCode() {
  return 'SD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
}

export default function RafflePage() {
  const [searchParams] = useSearchParams();
  const preselectedId = searchParams.get('sneakerId');
  const preselectedSize = searchParams.get('size');

  const { state, enterRaffle, notify } = useApp();
  const [email, setEmail] = useState('');
  const [selectedSneakerId, setSelectedSneakerId] = useState(preselectedId || '');
  const [selectedSizeUs, setSelectedSizeUs] = useState(
    preselectedSize ? parseFloat(preselectedSize) : 0
  );
  const [submitted, setSubmitted] = useState<string | null>(null);

  const raffleSneakers = sneakers.filter((s) => s.releaseType === 'raffle');
  const selectedSneaker = raffleSneakers.find((s) => s.id === selectedSneakerId);
  const raffleStatus = selectedSneaker ? getReleaseStatus(selectedSneaker) : null;

  const alreadyEntered = state.raffleEntries.some(
    (e) => e.sneakerId === selectedSneakerId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { notify('请输入邮箱地址', 'error'); return; }
    if (!selectedSneakerId) { notify('请选择球鞋款式', 'error'); return; }
    if (!selectedSizeUs) { notify('请选择尺码', 'error'); return; }
    if (alreadyEntered) { notify('你已参与过该鞋款的抽签', 'info'); return; }

    const code = generateCode();
    enterRaffle({
      sneakerId: selectedSneakerId,
      size: selectedSizeUs,
      enteredAt: new Date().toISOString(),
      confirmationCode: code,
      status: 'pending',
    });
    setSubmitted(code);
  };

  if (submitted) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center px-4 relative">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1520012218364-3dbe62c99bee?w=1920&q=80" alt="Street Basketball" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
        </div>
        <div className="relative bg-charcoal border-4 border-orange/40 p-12 max-w-md w-full text-center">
          <CheckCircle size={56} className="text-orange mx-auto mb-6 glow-orange" />
          <h2 className="font-display text-4xl gradient-orange mb-4">抽签成功！</h2>
          <p className="font-body text-lg text-ghost mb-8">
            你的抽签申请已提交。结果将发送至你的邮箱。
          </p>
          <div className="bg-void border-2 border-orange/40 p-5 mb-8">
            <p className="font-display text-sm text-mist tracking-widest mb-2">确认码</p>
            <p className="font-display text-3xl text-orange text-glow-orange">{submitted}</p>
          </div>
          <Link
            to="/"
            className="btn-street btn-primary inline-flex items-center gap-3"
          >
            返回首页 <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1520012218364-3dbe62c99bee?w=1920&q=80" alt="Street Basketball" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 border-b-4 border-yellow/30 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-10 bg-yellow" />
            <span className="font-stamp text-lg text-yellow tracking-wider">RAFFLE SYSTEM</span>
          </div>
          <h1 className="font-display text-5xl text-cream mb-4">限量抽签</h1>
          <p className="font-body text-lg text-ghost max-w-xl">
            参与公平随机抽签，每人限报一个尺码。中签通知将发送至你的邮箱，请在 24 小时内完成付款。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-display text-xl text-orange block mb-3">
                  邮箱地址
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-charcoal border-2 border-smoke text-cream placeholder-mist px-5 py-4 text-lg font-body focus:outline-none focus:border-orange transition-colors"
                />
              </div>

              <div>
                <label className="font-display text-xl text-orange block mb-4">
                  选择球鞋款式
                </label>
                <div className="space-y-3">
                  {raffleSneakers.map((s) => {
                    const st = getReleaseStatus(s);
                    const entered = state.raffleEntries.some((e) => e.sneakerId === s.id);
                    return (
                      <label
                        key={s.id}
                        className={`flex items-center gap-4 p-4 border-2 cursor-pointer transition-all ${
                          selectedSneakerId === s.id
                            ? 'border-orange bg-orange/10'
                            : 'border-smoke hover:border-ash'
                        } ${entered ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <input
                          type="radio"
                          name="sneaker"
                          value={s.id}
                          disabled={entered}
                          checked={selectedSneakerId === s.id}
                          onChange={() => {
                            setSelectedSneakerId(s.id);
                            setSelectedSizeUs(0);
                          }}
                          className="accent-orange w-5 h-5"
                        />
                        <img
                          src={s.thumbnail}
                          alt={s.name}
                          className="w-16 h-16 object-cover bg-iron shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-sm text-mist">{s.brand}</p>
                          <p className="font-heading text-lg text-cream truncate">{s.name}</p>
                          <p className="font-display text-xl text-orange">¥{s.price.toLocaleString()}</p>
                        </div>
                        <div className="text-right shrink-0">
                          {entered ? (
                            <span className="font-stamp text-sm text-orange">已参与</span>
                          ) : st === 'upcoming' && s.raffleDeadline ? (
                            <Countdown
                              targetDate={s.raffleDeadline}
                              compact
                              className="text-yellow"
                            />
                          ) : (
                            <span className="font-body text-sm text-mist">{st}</span>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {selectedSneaker && (
                <div>
                  <label className="font-display text-xl text-orange block mb-4">
                    选择尺码 (US)
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {selectedSneaker.sizes.map((size) => (
                      <button
                        key={size.us}
                        type="button"
                        onClick={() => setSelectedSizeUs(size.us)}
                        className={`py-4 font-body text-lg border-3 transition-all ${
                          selectedSizeUs === size.us
                            ? 'border-orange text-orange bg-orange/10'
                            : 'border-smoke text-ghost hover:border-orange hover:text-orange'
                        }`}
                      >
                        {size.us}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {alreadyEntered && (
                <div className="flex items-center gap-3 text-yellow font-body text-lg border-2 border-yellow/30 bg-yellow/5 px-4 py-3">
                  <AlertCircle size={20} />
                  你已参与此鞋款的抽签
                </div>
              )}

              {selectedSneaker && raffleStatus === 'live' && (
                <div className="flex items-center gap-3 text-red font-body text-lg border-2 border-red/30 bg-red/5 px-4 py-3">
                  <AlertCircle size={20} />
                  抽签已截止，该款式已进入先到先得发售
                </div>
              )}

              <button
                type="submit"
                disabled={alreadyEntered || raffleStatus === 'sold_out'}
                className={`w-full flex items-center justify-center gap-3 font-display text-2xl tracking-wider py-5 transition-all ${
                  alreadyEntered || raffleStatus === 'sold_out'
                    ? 'bg-steel text-ghost cursor-not-allowed border-2 border-smoke'
                    : 'bg-yellow text-void hover:bg-yellow/90'
                }`}
              >
                <Ticket size={24} />
                提交抽签申请
              </button>

              <p className="font-body text-sm text-mist text-center tracking-wide">
                每人每款限参与一次 · 结果公正随机 · 中签后 24h 内付款
              </p>
            </form>
          </div>

          <div className="space-y-6">
            {state.raffleEntries.length > 0 && (
              <div className="bg-charcoal border-2 border-orange/30 p-6">
                <h3 className="font-display text-2xl text-orange mb-5">我的抽签记录</h3>
                <div className="space-y-4">
                  {state.raffleEntries.map((entry) => {
                    const s = sneakers.find((s) => s.id === entry.sneakerId);
                    return (
                      <div
                        key={entry.confirmationCode}
                        className="flex items-center gap-4 border-b-2 border-smoke/50 pb-4 last:border-0 last:pb-0"
                      >
                        {s && (
                          <img
                            src={s.thumbnail}
                            alt={s.name}
                            className="w-14 h-14 object-cover bg-iron shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-base text-cream truncate">{s?.name}</p>
                          <p className="font-body text-sm text-mist">US {entry.size}</p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`font-stamp text-sm px-3 py-1 border-2 ${
                              entry.status === 'won'
                                ? 'text-orange border-orange/40 bg-orange/10'
                                : entry.status === 'lost'
                                ? 'text-red border-red/40'
                                : 'text-yellow border-yellow/40'
                            }`}
                          >
                            {entry.status === 'pending' ? '审核中' : entry.status === 'won' ? '中签' : '未中签'}
                          </span>
                          <p className="font-mono text-xs text-smoke mt-1">
                            {entry.confirmationCode}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-charcoal border-2 border-yellow/30 p-6">
              <div className="flex items-center gap-3 mb-5">
                <Clock size={20} className="text-yellow" />
                <h3 className="font-display text-2xl text-yellow">抽签规则</h3>
              </div>
              <ul className="space-y-4">
                {[
                  '每位用户每款球鞋限参与一次抽签',
                  '抽签截止后 2 小时内公布结果',
                  '中签通知发至注册邮箱，需 24 小时内完成支付',
                  '平台采用公开随机算法，确保公平性',
                  '未中签用户可参与下一期抽签',
                ].map((rule, i) => (
                  <li key={i} className="flex items-start gap-3 font-body text-base text-ghost">
                    <span className="font-display text-orange text-lg shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl text-orange mb-5">抽签款式</h3>
              <div className="grid grid-cols-1 gap-4">
                {raffleSneakers.slice(0, 2).map((s) => (
                  <SneakerCard key={s.id} sneaker={s} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
