import { ArrowRight, Gift, Leaf, ShieldCheck, Clock, Plus } from 'lucide-react';
import { formatINR } from '../data/bakeryData';

export default function HeroBanner({ onQuickAdd, onJumpToCategory }) {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 sm:pt-8 lg:px-8">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Main Bold Cranberry Hero Card with Full-Bleed Cake Photo */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#C81E2B] text-white shadow-[0_18px_40px_rgba(200,30,43,0.18)] lg:col-span-8">
          {/* Mobile Full-Width 16:9 Cake Photo */}
          <div className="relative aspect-[16/9] w-full overflow-hidden md:hidden">
            <img
              src="/images/hero-plum-cake.png"
              alt="Starlight glazed Christmas plum cake topped with roasted cashews and cherries"
              className="h-full w-full object-cover object-[70%_center]"
            />
          </div>

          {/* Desktop Full-Bleed Background Cake Photo */}
          <img
            src="/images/hero-plum-cake.png"
            alt="Starlight glazed Christmas plum cake topped with roasted cashews and cherries"
            className="hidden h-full w-full object-cover object-[78%_center] md:absolute md:inset-0 md:block"
          />

          {/* Smooth Cranberry Gradient Scrim (Desktop) keeping text ultra-crisp & cake fully visible */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:absolute md:inset-0 md:block md:bg-[linear-gradient(90deg,#C81E2B_0%,#C81E2B_38%,rgba(200,30,43,0.88)_50%,rgba(200,30,43,0.22)_68%,rgba(200,30,43,0)_84%)]"
          />

          {/* Hero Copy Content */}
          <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-10 md:max-w-[58%] lg:p-11">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                Christmas 2026 Collection
              </span>

              <h1 className="mt-5 font-serif text-4xl leading-[1.06] tracking-tight text-white sm:text-5xl">
                Freshly Baked Nordic-Style Christmas Plum Cakes
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                Slow-soaked dry fruits, butter-roasted nuts, and pure Ceylon spices—packed in crisp
                ribbon gift boxes and dispatched fresh for your holiday table.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#C81E2B] shadow-md transition hover:bg-zinc-100"
              >
                <span>Shop Cakes</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => onJumpToCategory('hamper')}
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/12 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/22"
              >
                <Gift className="h-4 w-4" />
                <span>View Gift Hampers</span>
              </button>
            </div>

            {/* Inline Crisp Metric Row */}
            <div className="mt-8 grid max-w-sm grid-cols-3 gap-4 border-t border-white/25 pt-5">
              <div>
                <span className="block text-xl font-extrabold text-white">90+</span>
                <span className="text-[11px] font-medium text-white/85">Days Soaked</span>
              </div>
              <div>
                <span className="block text-xl font-extrabold text-white">0%</span>
                <span className="text-[11px] font-medium text-white/85">Artificial Essence</span>
              </div>
              <div>
                <span className="block text-xl font-extrabold text-white">4.9★</span>
                <span className="text-[11px] font-medium text-white/85">Happy Homes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Stacked Bento Promo Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {/* Top White Highlight Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECF4F1] px-2.5 py-1 text-[11px] font-bold text-[#1B4D3E]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Save 15%
                </span>
                <span className="text-xs font-semibold text-zinc-400">NO. 05</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl text-zinc-900">
                Nordic Celebration Hamper
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                Classic Rich Plum cake paired with spiced shortbread tin and wax-sealed wish card.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
              <div>
                <span className="text-lg font-extrabold text-zinc-900">{formatINR(1190)}</span>
                <span className="ml-1.5 text-xs text-zinc-400">500g set</span>
              </div>
              <button
                type="button"
                onClick={() => onQuickAdd('nordic-duo-hamper', '500g')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#A81622]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          {/* Bottom Pine Green Highlight Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#1B4D3E] p-6 text-white shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white">
                  <Leaf className="h-3.5 w-3.5" />
                  100% Alcohol-Free
                </span>
                <Clock className="h-4 w-4 text-white/60" />
              </div>
              <h2 className="mt-3 font-serif text-2xl text-white">
                Family Non-Alcoholic Plum
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                Steeped in fresh blood-orange juice &amp; spiced grape reduction. Loved by kids &amp;
                elders alike.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/18 pt-4">
              <div>
                <span className="text-lg font-extrabold text-white">{formatINR(620)}</span>
                <span className="ml-1.5 text-xs text-white/70">500g loaf</span>
              </div>
              <button
                type="button"
                onClick={() => onQuickAdd('family-non-alcoholic', '500g')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#1B4D3E] transition hover:bg-zinc-100"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

