import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO } from '../utils/whatsapp';

export function PrivacyPage() {
  return (
    <div id="privacy-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Privacy Policy | Customer Data Protection | AA Car Rental"
        description="Learn how AA Car Rental protects your driving license records, identity documents, and WhatsApp booking communications in accordance with Indian transport laws in Goa."
        keywords="privacy policy AA Car Rental, customer data security goa car rental, driving licence verification privacy"
        canonicalUrl="/privacy-policy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Privacy Policy', url: '/privacy-policy' }]} />

        <header className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Data Protection Notice
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated: January 2025 • AA Car Rental
          </p>
        </header>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              AA Car Rental operates primarily through direct WhatsApp communications and in-person vehicle handovers. We collect:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Name and contact phone number.</li>
              <li>Travel itinerary details (pickup/drop-off dates, flight numbers, preferred car class).</li>
              <li>Government-issued identification (Driving Licence, Aadhaar Card, Passport) solely for mandatory legal compliance and rental agreement verification.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">2. How Your Information is Used</h2>
            <p>
              Your personal data is used exclusively to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Confirm vehicle availability and coordinate airport/hotel delivery.</li>
              <li>Execute the formal vehicle rental agreement required by Goa Transport Authority.</li>
              <li>Provide roadside support and respond to your rental enquiries.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">3. Non-Disclosure & Security</h2>
            <p>
              We do not sell, rent, or trade your personal information with third-party marketing companies. Customer identity documents are securely archived in accordance with Indian transport laws and will only be disclosed if legally required by law enforcement or transport authorities.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">4. Contact Us Regarding Your Privacy</h2>
            <p>
              If you have any questions regarding your information or wish to request deletion of non-mandated records after completion of your rental, please contact us on WhatsApp at <strong>{BUSINESS_INFO.phone}</strong> or write to our registered office:
            </p>
            <p className="text-xs font-semibold text-slate-800 bg-slate-50 p-4 rounded-xl border border-slate-200">
              AA Car Rental<br />
              {BUSINESS_INFO.address}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
