import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BAKERY_INFO } from '../data/bakeryData';

const LINKS = [
  { label: 'Shop Cakes', href: '#shop' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Visit Us', href: '#footer' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* Crisp Cranberry Top Delivery Bar */}
      <div className="bg-[#C81E2B] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-white">
        Free ribbon gift box on every order · Same-day Christmas Eve dispatch across Bengaluru
      </div>

      {/* Main White Sticky Header */}
      <header className="border-b border-zinc-200 bg-white/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C81E2B] text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-xl tracking-tight text-zinc-900">
                {BAKERY_INFO.shortName}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1B4D3E] sm:block">
                Plum Cakes
              </span>
            </div>
          </a>

          {/* Center Nav Links */}
          <div className="hidden items-center gap-1 rounded-full bg-zinc-100 p-1 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-1.5 text-xs font-semibold text-zinc-600 transition hover:bg-white hover:text-zinc-900 hover:shadow-xs"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Cart Trigger + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
              className="inline-flex items-center gap-2.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C81E2B]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition ${
                  cartCount > 0 ? 'bg-[#C81E2B] text-white' : 'bg-white/20 text-white'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

