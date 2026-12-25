import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import type { FaqItem } from '@data/site';
import { ChevronDownIcon } from './Icons';

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="divide-y divide-[var(--border-subtle)] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-trigger-${idx}`;
          return (
            <div key={item.question} className="px-6 py-1 sm:px-7">
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="btn-tactile flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[var(--ink-primary)] hover:text-[var(--brand)]"
                >
                  <span>{item.question}</span>
                  <span
                    className={`shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                    }`}
                  >
                    <ChevronDownIcon className="h-5 w-5" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
