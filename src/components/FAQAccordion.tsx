import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { createCustomWhatsAppLink } from '../utils/whatsapp';

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
  showCategoryFilter?: boolean;
}

export function FAQAccordion({
  items,
  title = 'Frequently Asked Questions',
  subtitle = 'Find answers to common questions about self-drive car rentals, documents, deposits, and airport delivery in Goa.',
  showCategoryFilter = false,
}: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Booking & Payments', 'Pick-up & Drop-off', 'Policies & Documents'];

  const filteredItems = items.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div id="faq-accordion-component" className="w-full">
      {(title || subtitle) && (
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            Clear Answers
          </span>
          {title && (
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {showCategoryFilter && (
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`faq-cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto space-y-3">
        {filteredItems.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id || idx}
              id={`faq-item-${item.id}`}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-white border-emerald-300 shadow-sm'
                  : 'bg-white/80 hover:bg-white border-slate-200'
              }`}
            >
              <button
                id={`faq-toggle-${item.id}`}
                onClick={() => toggleFAQ(item.id)}
                className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base font-bold text-slate-900">
                  {item.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-emerald-100 text-emerald-700 rotate-180' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div
                  id={`faq-answer-${item.id}`}
                  className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in-50 duration-150"
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions banner */}
      <div className="max-w-3xl mx-auto mt-10 p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h4 className="text-sm font-bold text-emerald-950">Have another question not listed here?</h4>
          <p className="text-xs text-emerald-800 mt-0.5">Our local Goa rental team is available on WhatsApp.</p>
        </div>
        <a
          id="faq-custom-wa-ask-btn"
          href={createCustomWhatsAppLink('Hello AA Car Rental, I have a question regarding car rentals in Goa:')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-emerald-100" />
          <span>Ask on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
