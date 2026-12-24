import { Flame, Gift, MessageCircle, Timer } from 'lucide-react';

const ITEMS = [
  { icon: Timer, title: '90-Day Fruit Soak', desc: 'Plump raisins, dates & ruby cherries' },
  { icon: Flame, title: 'Small-Batch Baked', desc: 'Low heat at 170°C for deep aroma' },
  { icon: Gift, title: 'Gift-Ready Ribbon Box', desc: 'Complimentary on every cake order' },
  { icon: MessageCircle, title: 'WhatsApp Checkout', desc: 'Instant pickup & delivery confirmation' },
];

export default function TrustStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF2F3] text-[#C81E2B]">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-zinc-900 sm:text-sm">{item.title}</p>
                <p className="truncate text-[11px] text-zinc-500">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

