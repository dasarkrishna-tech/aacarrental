import React, { useState } from 'react';
import { FAQS } from '../data/faqs';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { getFAQSchema } from '../utils/schema';
import { createCustomWhatsAppLink } from '../utils/whatsapp';
import { Search, HelpCircle, MessageSquare } from 'lucide-react';

export function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const searchedFaqs = FAQS.filter((faq) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
  });

  return (
    <div id="faq-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Goa Car Rental FAQs | Questions & Answers | AA Car Rental"
        description="Got questions about renting a self-drive car in Goa? Read answers on security deposit refunds, license requirements, fuel rules, airport handovers at Mopa/Dabolim, and rental terms."
        keywords="goa car rental faq, self drive car deposit goa, documents for car rental in goa, airport car delivery faq goa, goa self drive questions"
        canonicalUrl="/faq"
        schema={getFAQSchema(FAQS)}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Frequently Asked Questions', url: '/faq' }]} />

        <header className="my-6 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Help & Knowledge Base
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Clear, straightforward answers regarding documents, refundable deposits, airport handovers at Mopa & Dabolim, and rental terms.
          </p>

          {/* Quick Search */}
          <div className="max-w-md mx-auto mt-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. deposit, airport, documents)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </header>

        <div className="my-8">
          <FAQAccordion
            items={searchedFaqs}
            title=""
            subtitle=""
            showCategoryFilter={!searchQuery}
          />
        </div>
      </div>
    </div>
  );
}
