import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { FAQS, INGREDIENTS } from '../data/bakeryData';

export default function IngredientsAndFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Crisp Ingredients Card */}
        <div
          id="ingredients"
          className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-6"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4D3E]">
            Honest Sourcing
          </span>
          <h2 className="mt-1 font-serif text-3xl text-zinc-900">
            What&apos;s Inside Every Loaf
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Real orchard fruits, whole nuts, and freshly cracked spices—zero artificial colour,
            essence, or shortcuts.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {INGREDIENTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-zinc-800"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECF4F1] text-[#1B4D3E]">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick FAQ Accordion */}
        <div
          id="faq"
          className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-6"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C81E2B]">
            Good to Know
          </span>
          <h2 className="mt-1 font-serif text-3xl text-zinc-900">Frequently Asked</h2>

          <div className="mt-5 divide-y divide-zinc-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-zinc-900">{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
                        isOpen ? 'rotate-180 text-[#C81E2B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pr-6 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

