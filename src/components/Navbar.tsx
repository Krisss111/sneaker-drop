import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Circle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cartCount } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/shop', label: 'SHOP' },
    { to: '/drops', label: 'DROPS' },
    { to: '/raffle', label: 'RAFFLE' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-void/98 backdrop-blur-md border-b-4 border-orange'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Circle
                  size={42}
                  className="text-orange fill-orange/20 group-hover:fill-orange/40 transition-all"
                  strokeWidth={3}
                />
                <span className="absolute inset-0 flex items-center justify-center font-display text-xl text-cream font-bold">
                  SD
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl tracking-wider text-cream leading-none">
                  SNEAKER
                </span>
                <span className="font-display text-2xl tracking-wider text-orange leading-none">
                  DROP
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`relative font-display text-lg tracking-widest transition-all duration-200 group ${
                    location.pathname === to
                      ? 'text-orange'
                      : 'text-cream hover:text-orange'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-1 bg-orange transition-all duration-300 ${
                      location.pathname === to ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <Link
                to="/cart"
                className="relative p-2 text-cream hover:text-orange transition-colors group"
              >
                <ShoppingBag size={28} strokeWidth={2.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-6 h-6 bg-orange text-void font-display text-base font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                className="md:hidden p-2 text-cream hover:text-orange transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-void flex flex-col items-center justify-center gap-8">
          <div className="absolute inset-0 court-lines opacity-30" />
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-display text-5xl tracking-widest transition-colors relative ${
                location.pathname === to ? 'text-orange' : 'text-cream hover:text-orange'
              }`}
            >
              {label}
              {location.pathname === to && (
                <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 bg-orange" />
              )}
            </Link>
          ))}
          <Link
            to="/cart"
            className="flex items-center gap-3 text-ghost hover:text-orange transition-colors mt-6"
          >
            <ShoppingBag size={24} />
            <span className="font-display text-2xl tracking-wider">CART ({cartCount})</span>
          </Link>
        </div>
      )}
    </>
  );
}
