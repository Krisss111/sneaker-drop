import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CartPage() {
  const { state, removeFromCart, clearCart, cartTotal, notify } = useApp();
  const { cart } = state;

  const handleCheckout = () => {
    notify('订单已提交！感谢你的购买。', 'success');
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center relative">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1548759338-cd8c33be30db?w=1920&q=80" alt="Basketball" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
        </div>
        <div className="relative text-center py-24">
          <ShoppingBag size={64} className="text-mist mx-auto mb-6" />
          <h2 className="font-display text-4xl text-cream mb-4">购物车为空</h2>
          <p className="font-body text-lg text-ghost mb-10">去挑选你心仪的限量球鞋吧</p>
          <Link
            to="/shop"
            className="btn-street btn-primary inline-flex items-center gap-3"
          >
            <ArrowLeft size={20} /> 去逛逛
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1548759338-cd8c33be30db?w=1920&q=80" alt="Basketball" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
      </div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 border-b-4 border-orange/30 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-10 bg-orange" />
            <span className="font-stamp text-lg text-orange tracking-wider">CART</span>
          </div>
          <h1 className="font-display text-5xl text-cream">购物车</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.sneaker.id}-${item.size.us}`}
                className="flex gap-5 bg-charcoal border-2 border-smoke p-5"
              >
                <Link to={`/product/${item.sneaker.id}`} className="shrink-0">
                  <div className="w-24 h-24 bg-iron overflow-hidden">
                    <img
                      src={item.sneaker.thumbnail}
                      alt={item.sneaker.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-mist uppercase tracking-wider">{item.sneaker.brand}</p>
                  <Link
                    to={`/product/${item.sneaker.id}`}
                    className="font-heading text-xl text-cream hover:text-orange transition-colors"
                  >
                    {item.sneaker.name}
                  </Link>
                  <p className="text-ghost text-base">{item.sneaker.colorway}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="font-body text-base text-mist border-2 border-smoke px-3 py-1">
                      US {item.size.us} / EU {item.size.eu}
                    </span>
                    <span className="font-body text-base text-mist">
                      × {item.quantity}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeFromCart(item.sneaker.id, item.size.us)}
                    className="text-smoke hover:text-red transition-colors p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                  <span className="font-display text-2xl text-orange">
                    ¥{(item.sneaker.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-4">
              <Link
                to="/shop"
                className="flex items-center gap-2 font-body text-lg text-ghost hover:text-orange transition-colors"
              >
                <ArrowLeft size={18} /> 继续购物
              </Link>
              <button
                onClick={clearCart}
                className="font-body text-base text-smoke hover:text-red transition-colors"
              >
                清空购物车
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-charcoal border-2 border-orange/30 p-6 sticky top-24">
              <h2 className="font-display text-2xl text-cream mb-6">订单摘要</h2>

              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div
                    key={`${item.sneaker.id}-${item.size.us}`}
                    className="flex justify-between text-base"
                  >
                    <span className="text-ghost truncate mr-3">
                      {item.sneaker.name} ×{item.quantity}
                    </span>
                    <span className="font-body text-cream shrink-0">
                      ¥{(item.sneaker.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-smoke pt-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-body text-base text-mist">运费</span>
                  <span className="font-body text-base text-orange">免运费</span>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-display text-2xl text-cream">合计</span>
                  <span className="font-display text-3xl text-orange text-glow-orange">
                    ¥{cartTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-3 btn-street btn-primary text-xl"
              >
                立即结账 <ArrowRight size={20} />
              </button>

              <p className="font-body text-sm text-mist text-center mt-5 tracking-wide">
                正品保证 · 7天退换 · 顺丰配送
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
