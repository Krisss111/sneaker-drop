import { Link } from 'react-router-dom';
import { Circle, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t-4 border-orange/50 mt-24 relative overflow-hidden">
      <div className="absolute inset-0 court-lines opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Circle size={42} className="text-orange fill-orange/20" strokeWidth={3} />
              <span className="absolute inset-0 flex items-center justify-center font-display text-xl text-cream font-bold ml-0.5 mt-0.5">
                SD
              </span>
              <div className="flex flex-col ml-11">
                <span className="font-display text-xl tracking-wider text-cream leading-none">
                  SNEAKER
                </span>
                <span className="font-display text-xl tracking-wider text-orange leading-none">
                  DROP
                </span>
              </div>
            </Link>
            <p className="text-ghost text-base leading-relaxed mb-6">
              街头篮球限量球鞋平台<br />
              公平抽签 · 先到先得<br />
              正品保证 · 全球发售
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 bg-steel border-2 border-smoke flex items-center justify-center text-ghost hover:text-orange hover:border-orange transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: 'DROPS',
              links: ['最新发售', '即将登场', '已售罄', '限量联名'],
            },
            {
              title: 'BRANDS',
              links: ['Jordan Brand', 'Nike', 'Adidas Yeezy', 'New Balance'],
            },
            {
              title: 'HELP',
              links: ['发售规则', '抽签说明', '配送信息', '联系我们'],
            },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-display text-xl tracking-wider text-orange mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-base text-ghost hover:text-cream hover:translate-x-1 transition-all inline-block"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-smoke mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ghost text-sm">
            © 2026 SNEAKER DROP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2">
            <Circle size={12} className="text-orange fill-orange" />
            <span className="font-marker text-sm text-orange">STREETBALL CULTURE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
