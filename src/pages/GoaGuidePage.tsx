import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { FAQAccordion } from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';
import { getFAQSchema } from '../utils/schema';
import { createCustomWhatsAppLink, BUSINESS_INFO } from '../utils/whatsapp';
import {
  Compass,
  FileCheck,
  ShieldAlert,
  Fuel,
  MapPin,
  Plane,
  Car,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Phone,
} from 'lucide-react';

export function GoaGuidePage() {
  const { navigate } = useRouter();

  const guideFaqs = FAQS.slice(0, 6);

  return (
    <div id="goa-guide-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Goa Travel & Driving Information | Complete Self-Drive Guide | AA Car Rental"
        description="Complete Goa self-drive car rental & travel handbook. Driving regulations, speed limits, police checkpoints, parking rules in Calangute/Panaji, documents needed, fuel policies & airport handover advice."
        keywords="goa car rental guide, driving in goa rules, self drive car rules goa, speed limits goa, parking in calangute baga, documents required to rent car in goa, mopa airport car handover"
        canonicalUrl="/goa-car-rental-guide"
        schema={getFAQSchema(guideFaqs)}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Goa Travel & Driving Information', url: '/goa-car-rental-guide' }]} />

        <header className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Goa Travel & Driving Information
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Car Rental in Goa – Self Drive Cars for Your Goa Trip
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Everything you must know before hiring and driving a self-drive car in Goa: valid documents, driving rules, parking strategies in beach hotspots, and avoiding common tourist traps.
          </p>
        </header>

        {/* Guide Content Sections */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
          {/* Section 1: Documents */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                1. Required Documents for Renting in Goa
              </h2>
            </div>
            <p>
              Under the Goa Motor Vehicles Act and transport regulations, legitimate self-drive rental agencies are strictly mandated to verify customer credentials prior to key handover. When booking with AA Car Rental, please have the following ready:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Original Driving Licence:</strong> Must be physically present and valid. Digilocker / mParivahan digital licences are also accepted.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Government ID Proof:</strong> Aadhaar Card, Passport, or Voter ID for identity and address verification.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>International Visitors:</strong> Original Home Country Licence + International Driving Permit (IDP) and Passport with valid visa.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Security Deposit:</strong> Refundable security deposit (₹2,000 to ₹5,000 depending on model) collected via UPI or Cash.</span>
              </div>
            </div>
          </section>

          {/* Section 2: Black-and-Yellow Number Plates */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                2. Legal Compliance: Beware of White-Plate Rental Scams
              </h2>
            </div>
            <p>
              In Goa, it is <strong>strictly illegal</strong> for unauthorized operators to rent out private white-board vehicles. If you are stopped at a Goa Traffic Police checkpoint driving a private white-board car rented for money, the vehicle can be impounded on the spot and substantial fines levied on the driver.
            </p>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Important Consumer Advice:</strong> Always insist on a certified self-drive vehicle with official yellow lettering on a black registration plate (commercial self-drive permit) accompanied by valid comprehensive rental insurance, PUC certificate, and permit papers. All AA Car Rental vehicles are 100% compliant.
              </div>
            </div>
          </section>

          {/* Section 3: Driving Rules & Speed Limits */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                3. Speed Limits, Traffic Police & Road Rules
              </h2>
            </div>
            <p>
              Goa’s highways (NH 66 and Atal Setu) feature modern multi-lane stretches, but coastal beach roads are narrow and shared with two-wheelers, pedestrians, and cattle.
            </p>
            <ul className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs sm:text-sm">
              <li>• <strong>Highway Speed Limits:</strong> 60 to 80 km/h on designated national highway stretches (speed cameras active on Atal Setu and Zuari Bridge).</li>
              <li>• <strong>Internal Village Roads:</strong> 30 to 40 km/h in residential zones like Assagao, Siolim, Candolim, and Benaulim.</li>
              <li>• <strong>Zero Tolerance for Drink & Drive:</strong> Heavy fines (₹10,000+) and immediate court summons for driving under alcohol influence.</li>
              <li>• <strong>Beach Driving is a Criminal Offence:</strong> Driving onto beach sands is strictly forbidden under the Goa Coastal Zone Management Authority.</li>
            </ul>
          </section>

          {/* Section 4: Parking Strategies */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                4. Parking Guidelines in Popular Destinations
              </h2>
            </div>
            <p>
              Finding parking in North Goa hotspots requires planning:
            </p>
            <div className="space-y-2 text-xs sm:text-sm">
              <p><strong>Calangute & Baga:</strong> Use the multi-level Panchayat pay-and-park grounds behind Tito’s Lane or near Calangute Football Ground. Avoid blocking narrow residential lanes.</p>
              <p><strong>Panaji City (Fontainhas):</strong> Park at the multi-level automated car park near the Santa Monica Jetty or along Dayanand Bandodkar Marg and explore the Latin Quarter on foot.</p>
              <p><strong>South Goa Beaches (Palolem/Colva):</strong> Ample designated open-air parking lots adjacent to the beach entrances with small nominal fees (₹30–₹50).</p>
            </div>
          </section>

          {/* Section 5: Fuel Policy */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 shrink-0">
                <Fuel className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                5. Fuel Policy & Gas Station Networks
              </h2>
            </div>
            <p>
              AA Car Rental operates on a standard <strong>Same-to-Same Fuel Policy</strong>. The vehicle is provided with an agreed fuel bar level (e.g. half tank or full tank) recorded in your handover photo, and you return it at the identical level. Petrol pumps in Goa are widely available along main arteries (Indian Oil, Bharat Petroleum, HPCL, Shell). Most stations close between 10:30 PM and 6:00 AM outside of main highway corridors.
            </p>
          </section>

          {/* Direct CTA */}
          <div className="p-6 rounded-2xl bg-emerald-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-white text-lg">Ready to Book Your Self-Drive Car?</h3>
              <p className="text-xs text-emerald-100 mt-0.5">Chat with AA Car Rental on WhatsApp for instant quotes.</p>
            </div>
            <a
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-extrabold text-xs shadow shrink-0"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10">
          <FAQAccordion items={guideFaqs} title="Self-Drive Quick FAQs" subtitle="Common queries regarding renting in Goa." />
        </div>
      </div>
    </div>
  );
}
