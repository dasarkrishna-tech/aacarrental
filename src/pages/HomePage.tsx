import React from 'react';
import { useRouter } from '../context/RouterContext';
import { VEHICLES } from '../data/cars';
import { LOCATIONS } from '../data/locations';
import { FAQS } from '../data/faqs';
import { BLOG_POSTS } from '../data/blog';
import { HeroBookingWidget } from '../components/HeroBookingWidget';
import { CarCard } from '../components/CarCard';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { getAutoRentalSchema, getFAQSchema } from '../utils/schema';
import { createCustomWhatsAppLink, BUSINESS_INFO } from '../utils/whatsapp';
import {
  Car,
  ShieldCheck,
  MapPin,
  Plane,
  Sparkles,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  Calendar,
  Compass,
  Phone,
  BookOpen,
} from 'lucide-react';

interface HomePageProps {
  scrollToSection?: string;
}

export function HomePage({ scrollToSection }: HomePageProps = {}) {
  const { navigate } = useRouter();
  const featuredCars = VEHICLES.filter((c) => c.featured).slice(0, 6);
  const topFaqs = FAQS.slice(0, 8);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;
      const path = window.location.pathname;
      if (
        scrollToSection === 'footer-contact' ||
        scrollToSection === 'contact' ||
        scrollToSection === 'brand-contact-card' ||
        hash === '#brand-contact-card' ||
        hash === '#footer-contact' ||
        hash === '#contact' ||
        hash === '#site-footer' ||
        search.includes('section=contact') ||
        path === '/contact' ||
        path === '/contact-us'
      ) {
        const target =
          document.getElementById('brand-contact-card') ||
          document.getElementById('footer-contact') ||
          document.getElementById('site-footer');
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
            setTimeout(() => {
              target.classList.remove('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
            }, 2500);
          }, 100);
        }
      } else if (
        scrollToSection === 'goa-travel-driving-information' ||
        hash === '#goa-travel-driving-information' ||
        search.includes('section=goa-travel-driving-information') ||
        hash === '#why-choose-us' ||
        path === '/why-choose-us'
      ) {
        const target = document.getElementById('goa-travel-driving-information');
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    }
  }, [scrollToSection]);

  const homeSchema = [
    getAutoRentalSchema(),
    getFAQSchema(topFaqs)
  ];

  return (
    <div id="home-page-view" className="min-h-screen bg-slate-50/50">
      <SEOHead
        title="Car Rental in Goa | Self Drive Cars in Goa | AA Car Rental"
        description="Rent a self-drive car in Goa with AA Car Rental from ₹1,300/day. Choose from automatic & manual Baleno, Brezza, Thar 4x4, Ertiga & Innova Crysta. Instant WhatsApp booking & airport delivery across Goa."
        keywords="car rental in goa, self drive cars in goa, rent a car in goa, self drive car rental goa, mopa airport car rental, dabolim airport car rental, automatic car rental goa, car hire goa"
        canonicalUrl="/"
        schema={homeSchema}
      />

      {/* Hero Section */}
      <section id="homepage-hero-section" className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 text-white pt-10 pb-20 sm:pt-14 sm:pb-28 overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.15),transparent_50%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Self-Drive Car Rental in Goa • Instant WhatsApp Booking</span>
            </div>

            {/* Exact Headline as requested */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Car Rental in Goa – Self Drive Cars at Affordable Prices
            </h1>

            {/* Exact Subheadline as requested */}
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Explore Goa at your own pace with reliable self-drive cars. Choose your car, select your dates and book easily through WhatsApp.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                id="hero-primary-wa-booking-btn"
                href={createCustomWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
              >
                <MessageSquare className="w-5 h-5 fill-slate-950" />
                <span>Book a Car on WhatsApp</span>
              </a>

              <button
                id="hero-secondary-view-cars-btn"
                onClick={() => navigate('/cars')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-sm sm:text-base border border-slate-700 transition-colors"
              >
                <Car className="w-5 h-5 text-emerald-400" />
                <span>View Cars</span>
              </button>
            </div>
          </div>

          {/* Hero Search & Booking Component */}
          <div className="max-w-4xl mx-auto mt-6">
            <HeroBookingWidget />
          </div>

          {/* Quick Trust Highlights Banner */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 text-center max-w-4xl mx-auto">
            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60">
              <span className="block text-emerald-400 font-extrabold text-sm sm:text-base">Mopa & Dabolim</span>
              <span className="text-[11px] text-slate-400">Airport Pickup Available</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60">
              <span className="block text-emerald-400 font-extrabold text-sm sm:text-base">From ₹1,300/day</span>
              <span className="text-[11px] text-slate-400">Affordable Clear Pricing</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60">
              <span className="block text-emerald-400 font-extrabold text-sm sm:text-base">Automatic & Manual</span>
              <span className="text-[11px] text-slate-400">7 Verified Models</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60">
              <span className="block text-emerald-400 font-extrabold text-sm sm:text-base">Direct WhatsApp</span>
              <span className="text-[11px] text-slate-400">Fast Human Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicle Catalog Preview */}
      <section id="featured-cars-section" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
              Handpicked Fleet
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Self-Drive Cars in Goa
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              Automatic and manual hatchbacks, rugged Thar 4x4, Brezza SUV, and 7-seater Innova Crysta and Ertiga.
            </p>
          </div>
          <button
            onClick={() => navigate('/cars')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs self-start md:self-auto transition-colors"
          >
            <span>Explore All 7 Cars</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} vehicle={car} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigate('/cars')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 font-bold text-sm transition-all"
          >
            <span>View Complete Fleet With Filters & Rates &rarr;</span>
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Comprehensive Original SEO Content Section (Goa Travel & Driving Information) */}
      <section id="goa-travel-driving-information" className="py-16 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
              Goa Travel & Driving Information
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Car Rental in Goa – Self Drive Cars for Your Goa Trip
            </h2>
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 space-y-6 text-sm sm:text-base leading-relaxed">
            <p>
              Renting a <strong>self drive car in Goa</strong> is widely considered the most liberating, cost-effective, and comfortable way to discover India’s favorite coastal state. Whether you are arriving on a brief romantic holiday, a family road trip with children and elders, or an extended seaside workation, having your own dedicated set of wheels frees you from unpredictable taxi fares, fixed public transport routes, and excessive luggage handling.
            </p>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 pt-2">
              Why Opt for Self Drive Car Rental in Goa?
            </h3>
            <p>
              Goa is far larger than many first-time visitors realize. Stretching over 100 kilometers from the red cliffs of Arambol in the far north down to the quiet crescent bay of Palolem in the south, the state’s most scenic vistas, heritage colonial mansions, Portuguese churches, and secluded beach shacks are spread out across peaceful village corridors.
            </p>
            <p>
              When you rent a self-drive car from <strong>AA Car Rental</strong>, you gain absolute authority over your itinerary. Stop for fresh coconut water alongside the lush Mandovi backwaters, detour through the picturesque Latin Quarter of Fontainhas in Panaji, or visit Fort Aguada and Chapora Fort without watching a taxi meter tick or haggling for a return ride at sunset.
            </p>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 pt-2">
              Automatic vs Manual Car Rental in Goa
            </h3>
            <p>
              At AA Car Rental, we maintain an updated fleet of both automatic and manual transmission cars:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Automatic Car Rental Goa:</strong> Highly recommended for tourists visiting bustling North Goa spots such as Calangute, Baga, Candolim, and Panjim. Models like the Baleno Automatic, Thar 4x4 Automatic, and Innova Crysta Automatic provide relaxed cruising and effortless driving.
              </li>
              <li>
                <strong>Manual Self Drive Cars:</strong> Perfect for budget-conscious travellers who prefer manual control. Models like the Maruti Baleno Manual (₹1,300/day) and Maruti Brezza Manual (₹1,600/day) offer exceptional petrol mileage and affordable rates.
              </li>
              <li>
                <strong>7-Seater and SUV Rentals:</strong> Ideal for larger families and group holidays. Vehicles like the Toyota Innova Crysta Manual (₹3,000/day), Innova Crysta Automatic (₹3,500/day), and Maruti Ertiga Manual (₹2,000/day) ensure that all 7 passengers travel together with room for suitcases.
              </li>
            </ul>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 pt-2">
              Goa Airport Car Rental: Mopa (GOX) & Dabolim (GOI)
            </h3>
            <p>
              Goa now features two international airports. <strong>Manohar International Airport at Mopa (GOX)</strong> in Pernem serves incoming flights into North Goa, while <strong>Dabolim International Airport (GOI)</strong> in Central/South Goa is located right next to our primary office on Airport Road, Chicalim, Dabolim.
            </p>
            <p>
              AA Car Rental offers coordinated vehicle handover at both airports. By sharing your incoming flight number on WhatsApp (+91 97644 23317), our representative will coordinate directly outside the terminal exit. You can step off the plane, complete a brief 3-minute handover check, and begin your Goa holiday immediately.
            </p>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 pt-2">
              Affordable and Transparent Car Rental Pricing
            </h3>
            <p>
              Unlike unverified brokers who add unexpected cleaning surcharges or airport delivery penalties at the time of return, AA Car Rental operates on straightforward, transparent terms. Our daily rates start from just <strong>₹1,300 per day</strong> for Baleno Manual, with clear security deposit terms that are refunded immediately upon return of the car in good condition.
            </p>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-extrabold text-emerald-950 text-base">Plan Your Goa Road Trip Today</h4>
              <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
                Message AA Car Rental on WhatsApp for instant confirmation.
              </p>
            </div>
            <a
              id="seo-content-wa-btn"
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs shrink-0"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-100" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Local SEO Hub: North Goa, South Goa & Airport Locations */}
      <section id="popular-locations-section" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
              Popular Pick-Up & Delivery Hubs
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Car Rental Across North & South Goa
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              We arrange direct doorstep car handover at both Goa airports, railway stations, interstate bus terminals, local Vasco/Dabolim neighborhoods, and top beach resorts.
            </p>
            <div className="mt-4">
              <button
                onClick={() => navigate('/locations')}
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-4 py-2 rounded-xl transition-all"
              >
                <span>Explore All Delivery Locations Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                id={`loc-card-${loc.id}`}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                      {loc.region}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {loc.shortTag}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                    Car Rental in {loc.name}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {loc.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => navigate(`/${loc.slug}`)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <span>Read Location Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <a
                    href={`https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(
                      `Hello AA Car Rental, I would like to enquire about car rental in ${loc.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 transition-colors"
                    title={`Enquire on WhatsApp for ${loc.name}`}
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Latest Goa Travel Guides Preview */}
      <section id="travel-guides-preview-section" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                Goa Travel Blog
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Self-Drive Tips, Costs & Itineraries
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Expert local advice on road conditions, parking spots, best routes, and car selection.
              </p>
            </div>
            <button
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              <span>View All 16 Articles &rarr;</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.id}
                id={`blog-card-${post.id}`}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group cursor-pointer"
                onClick={() => navigate(`/blog/${post.slug}`)}
              >
                <div>
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-medium">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded-md">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="homepage-faq-section" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={topFaqs} />

          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/faq')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              <span>View All 15+ Questions & Answers &rarr;</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
