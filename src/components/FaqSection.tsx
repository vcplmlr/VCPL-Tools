import { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS, FAQ_TOPICS, type FaqTopic } from '../data/faqData.ts';

interface FaqSectionProps {
  variant?: 'home' | 'directory';
}

export function FaqSection({ variant = 'home' }: FaqSectionProps) {
  const [activeTopic, setActiveTopic] = useState<FaqTopic>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (activeTopic === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.topic === activeTopic);
  }, [activeTopic]);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const innerContent = (
    <div className="bg-[#FFFDF5] dark:bg-[#131C2E] border-[1.5px] border-[#2F3E4E] dark:border-slate-700 rounded-2xl p-6 sm:p-8 md:p-10 shadow-[0_5px_0_#2F3E4E] dark:shadow-[0_5px_0_#020617] space-y-6">
      {/* Header + Topic Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#2F3E4E]/15 dark:border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-[#2F3E4E] dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F9C80E] border border-[#2F3E4E] text-[#0F172A]">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>FAQ</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#12805C] dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{FAQ_ITEMS.length} Common Questions</span>
            </span>
          </div>
          <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-[#2F3E4E] dark:text-slate-50 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
            Clear answers about client-side privacy, SBI &amp; HDFC slip formats, GST/26AS Excel
            exports, PDF security, and browser compatibility.
          </p>
        </div>

        {/* Topic Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter FAQ topics"
          className="flex flex-wrap items-center gap-2"
        >
          {FAQ_TOPICS.map((topic) => {
            const isSelected = activeTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveTopic(topic);
                  const first =
                    topic === 'All'
                      ? FAQ_ITEMS[0]
                      : FAQ_ITEMS.find((item) => item.topic === topic);
                  if (first) setOpenId(first.id);
                }}
                className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-bold border-[1.5px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#2F3E4E] dark:bg-[#F9C80E] text-[#F9C80E] dark:text-[#0F172A] border-[#2F3E4E] dark:border-[#F9C80E]'
                    : 'bg-[#FEF2C8] dark:bg-slate-800 text-[#2F3E4E] dark:text-slate-200 border-[#2F3E4E]/45 dark:border-slate-600 hover:bg-[#F9C80E] dark:hover:bg-[#F9C80E] dark:hover:text-[#0F172A]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {visibleFaqs.map((item, idx) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-trigger-${item.id}`;
          return (
            <div
              key={item.id}
              className={`rounded-xl border-[1.5px] transition-colors ${
                isOpen
                  ? 'border-[#2F3E4E] dark:border-[#F9C80E]/70 bg-[#FEF2C8]/65 dark:bg-[#0F172A] shadow-[0_3px_0_#2F3E4E] dark:shadow-[0_3px_0_#020617]'
                  : 'border-[#2F3E4E]/35 dark:border-slate-700 bg-white dark:bg-[#0F172A]/60 hover:border-[#2F3E4E] dark:hover:border-slate-500'
              }`}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F3E4E] dark:focus-visible:ring-[#F9C80E] rounded-xl"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span className="mt-0.5 sm:mt-0 px-2 py-0.5 rounded bg-[#CEE5DC] dark:bg-emerald-500/20 border border-[#2F3E4E]/40 dark:border-emerald-400/40 text-[10px] font-mono font-extrabold text-[#2F3E4E] dark:text-emerald-300 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display font-bold text-sm sm:text-[15px] text-[#2F3E4E] dark:text-slate-100 leading-snug">
                      {item.question}
                    </span>
                    <span className="inline-block mt-0.5 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                      {item.topic}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-[#2F3E4E] dark:text-slate-300 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 sm:px-5 pb-4 pt-1 border-t border-[#2F3E4E]/10 dark:border-slate-800"
                >
                  <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed sm:pl-10">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (variant === 'directory') {
    return (
      <div id="faq" className="scroll-mt-24">
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id="faq"
      className="w-full bg-[#FEF2C8] dark:bg-[#0B1120] py-14 sm:py-16 md:py-20 border-t border-[#2F3E4E]/10 dark:border-slate-800 scroll-mt-24 transition-colors duration-200"
    >
      <div className="max-w-[1100px] mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6">{innerContent}</div>
    </section>
  );
}
