import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO, createCustomWhatsAppLink } from '../utils/whatsapp';
import {
  ShieldCheck,
  HeartHandshake,
  Car,
  MapPin,
  Clock,
  Sparkles,
  MessageSquare,
  Phone,
  CheckCircle2,
  Users,
} from 'lucide-react';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div id="about-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="About Us | Trusted Self-Drive Car Rental Company in Goa | AA Car Rental"
        description="About AA Car Rental: Goa's dependable self-drive car rental provider based in Dabolim, Goa (Shop 32, Anand Tower, 2, Airport Rd, Chicalim). Sanitized cars, zero hidden fees, verified legal permits, and 24/7 airport delivery across Goa."
        keywords="about AA Car Rental, car rental agency in goa, self drive car company goa, dabolim car rental, chicalim car rental, trusted car rental goa, goa car hire company"
        canonicalUrl="/about-us"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'About Us', url: '/about-us' }]} />

        <header className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Local Goa Rental Agency
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            About AA Car Rental
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Your trusted self-drive car rental partner in Goa. Providing sanitized, legally certified, and pocket-friendly vehicles delivered across every corner of Goa.
          </p>
        </header>

        {/* Content Box */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          {/* Key Milestones Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-slate-50 border border-emerald-100 text-center">
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">2008</span>
              <p className="text-xs font-semibold text-slate-600">Founded with Passion</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">28,000+</span>
              <p className="text-xs font-semibold text-slate-600">Happy Travellers Served</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">100%</span>
              <p className="text-xs font-semibold text-slate-600">Verified Legal Permits</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">0</span>
              <p className="text-xs font-semibold text-slate-600">Hidden Surcharges</p>
            </div>
          </div>

          {/* Why Rent in Goa & Easy Self-Drive Section */}
          <section className="space-y-4 bg-emerald-50/40 p-6 sm:p-7 rounded-2xl border border-emerald-100/80">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Exploring Goa Made Easy, Affordable & Limitless
            </h2>
            <p>
              When you arrive in Goa, you will notice car rental providers at almost every corner and crossroad—and for good reason! As India’s most visited holiday destination, Goa has endless coastlines, colonial heritage lanes, spice plantations, and lively nightlife waiting to be discovered.
            </p>
            <p>
              To truly visit each and every corner of Goa at your own pace, having a reliable personal vehicle is essential. While public buses and local auto-rickshaws are available, relying on them often turns out to be time-consuming, rigid, and surprisingly expensive—putting an unnecessary strain on your holiday budget.
            </p>
            <p>
              That is why travellers choose <strong>AA Car Rental</strong> (your reliable, easy self-drive car rental provider). We offer dependable, pocket-friendly car rental services delivered seamlessly across the entire state of Goa—from North Goa’s vibrant beaches to South Goa’s peaceful coves, and direct delivery at Mopa (GOX) and Dabolim (GOI) airports.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Our Journey: From Humble Word-of-Mouth to Goa’s Trusted Fleet
            </h2>
            <p>
              Our journey began in <strong>2008</strong> with a clear and singular objective: to provide dependable, sanitized self-drive rental cars at truly accessible and honest prices. In the early days, our operations were primarily offline—built one customer at a time through direct phone calls, genuine personal attention, and heartfelt word-of-mouth recommendations.
            </p>
            <p>
              Travellers loved the uncompromised simplicity and crystal-clear transparency of our service. Because we never surprised clients with unexpected fees or substandard vehicles, our patrons regularly recommended us to their close friends, extended families, and colleagues visiting Goa. As our community of loyal customers expanded, so did our fleet and dedicated local team.
            </p>
          </section>

          <section className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              The Digital Evolution & The Next Chapter
            </h2>
            <p>
              During the unprecedented challenges of the global pandemic, tourism in India experienced a dramatic slowdown, posing significant hardships for our entire team. Rather than stepping back, we treated this pivotal period as an opportunity to rethink and elevate the entire car rental experience in Goa.
            </p>
            <p>
              We decided to modernize our infrastructure by launching a best-in-class online booking platform and streamlined WhatsApp communication channels. This digital transition allowed us to connect with holidaymakers across India and worldwide before they even boarded their flights, ensuring seamless airport meet-and-greets at both Mopa (GOX) and Dabolim (GOI) airports.
            </p>
            <p>
              Today, we are proud to stand as one of Goa’s most reputable and trusted self-drive car rental providers, having successfully delivered memorable holiday road trips to <strong>over 28,000 satisfied customers</strong>. Our foundational pillars remain unchanged: absolute pricing transparency, impeccable vehicle maintenance, and prompt local Goan hospitality.
            </p>
          </section>

          {/* Core Values */}
          <section className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              What Sets AA Car Rental Apart
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-sm">100% Commercial Permits</h3>
                </div>
                <p className="text-xs text-slate-600">
                  Every car in our fleet holds valid black-and-yellow commercial self-drive registration, comprehensive insurance, and updated fitness certificates.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <HeartHandshake className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-sm">No Hidden Surcharges</h3>
                </div>
                <p className="text-xs text-slate-600">
                  We quote transparent daily rates upfront. Our security deposit policies are clearly documented with immediate refunds upon car return.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <Car className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-sm">Maintained & Clean Cars</h3>
                </div>
                <p className="text-xs text-slate-600">
                  All vehicles undergo thorough mechanical checks and deep interior sanitization before every rental dispatch.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-sm">Direct WhatsApp Service</h3>
                </div>
                <p className="text-xs text-slate-600">
                  No automated bots or complex app downloads. Chat directly with real local staff who understand Goa's roads and geography.
                </p>
              </div>
            </div>
          </section>

          {/* Business Details Grid */}
          <section className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Company Information
            </h2>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-xs sm:text-sm space-y-2.5">
              <div>
                <span className="font-bold text-slate-900">Trade Name:</span> AA Car Rental
              </div>
              <div>
                <span className="font-bold text-slate-900">Registered Office:</span> {BUSINESS_INFO.address}
              </div>
              <div>
                <span className="font-bold text-slate-900">Phone & WhatsApp:</span> {BUSINESS_INFO.phone}
              </div>
              <div>
                <span className="font-bold text-slate-900">Operational Region:</span> All of Goa, India (North Goa, South Goa, Mopa Airport, Dabolim Airport)
              </div>
            </div>
          </section>

          {/* WhatsApp CTA */}
          <div className="p-6 rounded-2xl bg-emerald-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-white text-base sm:text-lg">Need a self-drive car for your Goa holiday?</h3>
              <p className="text-xs text-emerald-100 mt-0.5">Chat with us on WhatsApp for fast availability and seasonal quotes.</p>
            </div>
            <a
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-extrabold text-xs shadow shrink-0"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
