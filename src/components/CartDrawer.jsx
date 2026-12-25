import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Gift,
  ShoppingBag,
  MessageCircle,
  Truck,
  Store,
} from 'lucide-react';
import { BAKERY_INFO, PRODUCTS, TIN_UPGRADE_PRICE, formatINR } from '../data/bakeryData';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
}) {
  const [tinUpgrade, setTinUpgrade] = useState(false);
  const [fulfillment, setFulfillment] = useState('delivery');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const enrichedItems = items
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return null;
      return {
        ...entry,
        product,
        unitPrice: product.prices[entry.weight],
        lineTotal: product.prices[entry.weight] * entry.qty,
      };
    })
    .filter(Boolean);

  const totalCount = enrichedItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = enrichedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const tinTotal = tinUpgrade ? TIN_UPGRADE_PRICE * totalCount : 0;
  const grandTotal = subtotal + tinTotal;

  const whatsappMessage = [
    `Hello ${BAKERY_INFO.name}!`,
    `I'd like to order:`,
    ...enrichedItems.map(
      (i) => `• ${i.qty} × ${i.product.name} (${i.weight}) — ${formatINR(i.lineTotal)}`
    ),
    `• Packaging: ${tinUpgrade ? `Brushed Keepsake Tin (+${formatINR(tinTotal)})` : 'Complimentary Ribbon Gift Box'}`,
    `• Fulfillment: ${fulfillment === 'delivery' ? 'Christmas Eve Delivery' : 'Indiranagar Store Pickup'}`,
    note.trim() ? `• Gift Card Note: "${note.trim()}"` : null,
    `• Estimated Total: ${formatINR(grandTotal)}`,
    `Happy Christmas!`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${BAKERY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
          {/* Dimmed soft backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/40 backdrop-blur-[2px]"
          />

          {/* Slide-Over White Cart Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#C81E2B]" />
                <h2 className="text-base font-bold text-zinc-900">Your Cart ({totalCount})</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-5">
              {enrichedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDF2F3] text-[#C81E2B]">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-zinc-900">Your cart is empty</h3>
                  <p className="mt-1 max-w-xs text-xs text-zinc-500">
                    Pick your favourite plum cakes or gift hampers from the menu to get started.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 rounded-full bg-[#C81E2B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#A81622]"
                  >
                    Browse Cakes
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-3">
                    {enrichedItems.map((entry) => (
                      <div
                        key={`${entry.productId}-${entry.weight}`}
                        className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3"
                      >
                        <img
                          src={entry.product.image}
                          alt={entry.product.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-zinc-200 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-bold text-zinc-900">
                            {entry.product.name}
                          </h3>
                          <p className="text-xs text-zinc-500">
                            {entry.weight} · {formatINR(entry.unitPrice)} each
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => onUpdateQty(entry.productId, entry.weight, -1)}
                                className="flex h-7 w-7 items-center justify-center text-zinc-600 hover:bg-zinc-100"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-zinc-900">
                                {entry.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => onUpdateQty(entry.productId, entry.weight, 1)}
                                className="flex h-7 w-7 items-center justify-center text-zinc-600 hover:bg-zinc-100"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${entry.product.name}`}
                              onClick={() => onRemoveItem(entry.productId, entry.weight)}
                              className="p-1.5 text-zinc-400 transition hover:text-[#C81E2B]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-zinc-900">
                          {formatINR(entry.lineTotal)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Gift Tin Upgrade Toggle */}
                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 transition hover:border-[#1B4D3E]">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={tinUpgrade}
                        onChange={(e) => setTinUpgrade(e.target.checked)}
                        className="h-4 w-4 accent-[#1B4D3E]"
                      />
                      <div>
                        <span className="flex items-center gap-1 text-xs font-bold text-zinc-900">
                          <Gift className="h-3.5 w-3.5 text-[#C81E2B]" />
                          Upgrade to Keepsake Tin
                        </span>
                        <span className="block text-[11px] text-zinc-500">
                          +{formatINR(TIN_UPGRADE_PRICE)} per item (Ribbon box is free)
                        </span>
                      </div>
                    </div>
                  </label>

                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                        fulfillment === 'delivery'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-600'
                      }`}
                    >
                      <Truck className="h-3.5 w-3.5" />
                      Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                        fulfillment === 'pickup'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-600'
                      }`}
                    >
                      <Store className="h-3.5 w-3.5" />
                      Store Pickup
                    </button>
                  </div>

                  {/* Gift Card Message */}
                  <div>
                    <label
                      htmlFor="cart-note"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-zinc-500"
                    >
                      Optional Gift Card Note
                    </label>
                    <input
                      id="cart-note"
                      type="text"
                      maxLength={80}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g., Merry Christmas from our family!"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#C81E2B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {enrichedItems.length > 0 && (
              <div className="border-t border-zinc-200 bg-zinc-50 p-5">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Packaging</span>
                    <span>{tinUpgrade ? formatINR(tinTotal) : 'Free'}</span>
                  </div>
                  <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-extrabold text-zinc-900">
                    <span>Total</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4D3E] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#143B2F]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Checkout on WhatsApp</span>
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

