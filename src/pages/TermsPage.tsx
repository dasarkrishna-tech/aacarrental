import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO } from '../utils/whatsapp';
import { ShieldCheck, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';

export function TermsPage() {
  return (
    <div id="terms-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Terms & Conditions | Self-Drive Car Rental Agreement | AA Car Rental"
        description="Official terms and rental conditions for self-drive car rentals in Goa with AA Car Rental: 24-hour billing cycle, refundable security deposit policy, document verification, and fuel guidelines."
        keywords="goa car rental terms, self drive car agreement goa, security deposit terms goa car hire, car rental policy goa"
        canonicalUrl="/terms-and-conditions"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Terms & Conditions', url: '/terms-and-conditions' }]} />

        <header className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Rental Agreement Policy
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated: January 2025 • AA Car Rental (Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403711)
          </p>
        </header>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">1. Eligibility & Documentation</h2>
            <p>
              The hirer must be at least 21 years of age and hold a physically valid Indian Driving Licence or International Driving Permit (IDP) with Passport. Government ID proof (Aadhaar Card, Passport, or Voter ID) must be provided at the time of vehicle delivery.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">2. Rental Billing Cycle (24 Hours)</h2>
            <p>
              Car rentals are calculated on a standard 24-hour cycle starting from the time of vehicle handover. A grace period of up to 1 hour is permitted for returns. Extensions must be requested in advance via WhatsApp and are subject to vehicle availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">3. Security Deposit & Refund</h2>
            <p>
              A refundable security deposit ranging from ₹2,000 to ₹5,000 (depending on the vehicle class) is collected before delivery. The deposit is refunded immediately upon return of the vehicle following a 3-minute handover inspection confirming no unauthorized accidental damage, traffic challans, or missing accessories.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">4. Fuel Policy</h2>
            <p>
              Vehicles are handed over with a recorded fuel level and must be returned with an equivalent fuel level (Same-to-Same policy). Fuel costs during the rental period are the sole responsibility of the hirer.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">5. Prohibited Uses & Severe Violations</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Driving onto beach sands, tidal waters, or wildlife sanctuaries.</li>
              <li>Driving under the influence of alcohol, drugs, or intoxicating substances.</li>
              <li>Sub-leasing, renting, or transferring control of the vehicle to unauthorized third parties.</li>
              <li>Participating in vehicle races, stunts, or commercial transport of goods/passengers.</li>
              <li>Taking the vehicle outside the territorial boundaries of Goa without explicit written permission and interstate permits from AA Car Rental.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">6. Breakdown & Roadside Assistance</h2>
            <p>
              In the rare event of a mechanical malfunction or flat tire, the hirer must immediately notify AA Car Rental via WhatsApp or phone (+91 97644 23317). We provide local roadside assistance and replacement vehicle arrangements subject to location.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
