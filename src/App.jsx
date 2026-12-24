import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatINR } from './data/bakeryData';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import TrustStrip from './components/TrustStrip';
import ProductGrid from './components/ProductGrid';
import IngredientsAndFAQ from './components/IngredientsAndFAQ';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartItems, setCartItems] = useState([
    { productId: 'classic-rich-plum', weight: '500g', qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = useCallback((productId, weight) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.weight === weight);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { productId, weight, qty: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((productId, weight, delta) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.weight === weight
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId, weight) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.weight === weight))
    );
  }, []);

  const handleJumpToCategory = useCallback((catId) => {
    setActiveCategory(catId);
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cartItems.reduce((sum, i) => {
    const product = PRODUCTS.find((p) => p.id === i.productId);
    return sum + (product ? product.prices[i.weight] * i.qty : 0);
  }, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F7F8] text-[#18181B]">
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroBanner
            onQuickAdd={(id, w) => {
              handleAddToCart(id, w);
              setCartOpen(true);
            }}
            onJumpToCategory={handleJumpToCategory}
          />
          <TrustStrip />
          <ProductGrid
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onAddToCart={handleAddToCart}
          />
          <IngredientsAndFAQ />
        </main>

        <Footer />

        {/* Sticky Floating Cart Pill (Quick Access while scrolling) */}
        {cartCount > 0 && !cartOpen && (
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-3 rounded-full bg-zinc-900 px-5 py-3 text-xs font-bold text-white shadow-[0_14px_30px_rgba(24,24,27,0.28)] transition hover:scale-[1.03] hover:bg-[#C81E2B]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {cartCount} {cartCount === 1 ? 'item' : 'items'} · {formatINR(cartTotal)}
            </span>
          </button>
        )}

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </MotionConfig>
  );
}
