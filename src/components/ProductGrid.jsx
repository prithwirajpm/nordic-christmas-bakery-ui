import { useState } from 'react';
import { motion } from 'framer-motion';
import { CakeSlice, Sparkles, Leaf, Flame, Gift, Package, Check, Plus } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatINR } from '../data/bakeryData';

const ICON_MAP = {
  cake: CakeSlice,
  sparkles: Sparkles,
  leaf: Leaf,
  flame: Flame,
  gift: Gift,
  package: Package,
};

function ProductCard({ product, onAdd }) {
  const [weight, setWeight] = useState('500g');
  const [justAdded, setJustAdded] = useState(false);

  const Icon = ICON_MAP[product.iconName] || CakeSlice;
  const price = product.prices[weight];

  const handleAdd = () => {
    onAdd(product.id, weight);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition hover:border-zinc-300 hover:shadow-[0_14px_30px_rgba(24,24,27,0.07)]"
    >
      {/* Crisp Nordic Typographic Product Header (no fake CSS illustrations) */}
      <div className={`relative flex flex-col justify-between p-5 ${product.surfaceTone}`}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
              product.badgeTone === 'pine'
                ? 'bg-[#1B4D3E] text-white'
                : 'bg-[#C81E2B] text-white'
            }`}
          >
            {product.badge}
          </span>
          <span className="font-mono text-[11px] font-bold tracking-widest text-zinc-500">
            {product.sku}
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xs">
            <Icon className={`h-6 w-6 ${product.accentText}`} />
          </div>
          <div className="text-right">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              {weight} Loaf
            </span>
            <span className="font-serif text-3xl leading-none text-zinc-900">
              {formatINR(price)}
            </span>
          </div>
        </div>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl text-zinc-900">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-zinc-500 sm:text-sm">
          {product.tagline}
        </p>

        {/* Feature Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Weight Selector + Add to Cart Row */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-zinc-100 pt-4">
          <div
            role="group"
            aria-label={`Select weight for ${product.name}`}
            className="inline-flex rounded-xl bg-zinc-100 p-1"
          >
            {['500g', '1kg'].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeight(w)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  weight === w
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              justAdded
                ? 'bg-[#1B4D3E] text-white'
                : 'bg-[#C81E2B] text-white hover:bg-[#A81622]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductGrid({ activeCategory, onCategoryChange, onAddToCart }) {
  const filtered =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header + Filter Pills */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C81E2B]">
            Holiday Menu
          </span>
          <h2 className="mt-1 font-serif text-3xl text-zinc-900 sm:text-4xl">
            Order Freshly Baked Loaves
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Shop Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

