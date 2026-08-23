import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/blog';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ArrowRight, BookOpen, Clock, Calendar, MessageSquare } from 'lucide-react';
import { createCustomWhatsAppLink } from '../utils/whatsapp';

export function BlogListPage() {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Guide', 'Comparison', 'Itinerary', 'Budget', 'Family'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  return (
    <div id="blog-list-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Goa Car Rental Blog & Travel Guides | Self Drive Tips | AA Car Rental"
        description="Expert Goa travel guides, self-drive car rental price comparisons, airport pickup tips at Mopa/Dabolim, best road trip itineraries, and holiday driving advice in Goa."
        keywords="goa car rental blog, goa travel guide, self drive tips goa, goa road trip routes, mopa vs dabolim airport car rental, north goa itinerary by car"
        canonicalUrl="/blog"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Travel Blog & Guides', url: '/blog' }]} />

        {/* Page Header */}
        <div className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Expert Travel Advice
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Goa Car Rental & Travel Guide Blog
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Everything you need to know about driving in Goa, airport pickups at Mopa & Dabolim, rental costs, and scenic coastal road trips.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 16 Blog Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              id={`blog-post-card-${post.slug}`}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group cursor-pointer"
              onClick={() => navigate(`/blog/${post.slug}`)}
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 mb-2">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-100">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Read Article</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-[11px] text-slate-400 font-medium">{post.publishDate}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Fast Action */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-black text-emerald-950">Have travel questions for your Goa trip?</h3>
            <p className="text-xs sm:text-sm text-emerald-800 mt-1">Our local team in Dabolim is happy to help you pick the right car.</p>
          </div>
          <a
            href={createCustomWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow shrink-0"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-100" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
