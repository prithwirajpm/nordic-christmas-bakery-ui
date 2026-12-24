import { MapPin, Phone, Mail, Clock, Sparkles } from 'lucide-react';
import { BAKERY_INFO } from '../data/bakeryData';

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C81E2B] text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-serif text-xl text-zinc-900">{BAKERY_INFO.name}</span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-500 sm:text-sm">
              Handcrafted small-batch Christmas plum cakes &amp; holiday hampers delivered fresh
              across Bengaluru.
            </p>
          </div>

          <div className="space-y-2 text-xs text-zinc-600 sm:text-sm md:col-span-4">
            <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-900">
              Bakery &amp; Pickup
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]" />
              <span>{BAKERY_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#C81E2B]" />
              <span>{BAKERY_INFO.phoneDisplay}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#C81E2B]" />
              <span>{BAKERY_INFO.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#1B4D3E]" />
              <span>
                {BAKERY_INFO.hours} · {BAKERY_INFO.eveHours}
              </span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-zinc-600">
              <li>
                <a href="#shop" className="hover:text-[#C81E2B]">
                  Shop Cakes
                </a>
              </li>
              <li>
                <a href="#ingredients" className="hover:text-[#C81E2B]">
                  Ingredients
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C81E2B]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-zinc-100 pt-5 text-[11px] text-zinc-500 sm:flex-row">
          <span>© 2026 {BAKERY_INFO.name}. All rights reserved.</span>
          <span className="font-semibold text-[#1B4D3E]">Happy Christmas!</span>
        </div>
      </div>
    </footer>
  );
}

