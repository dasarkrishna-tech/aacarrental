import React from 'react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/blog';
import { VEHICLES } from '../data/cars';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CarCard } from '../components/CarCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { getArticleSchema, getFAQSchema } from '../utils/schema';
import { createCustomWhatsAppLink, BUSINESS_INFO } from '../utils/whatsapp';
import { Clock, Calendar, User, MessageSquare, ArrowRight, Share2, Sparkles, CheckCircle2 } from 'lucide-react';

interface BlogPostPageProps {
  slug: string;
}

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const { navigate } = useRouter();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-md">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Article Not Found</h2>
          <p className="text-xs text-slate-600 mb-6">
            The blog guide you are looking for may have been updated or moved.
          </p>
          <button
            onClick={() => navigate('/blog')}
            className="px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700"
          >
            Browse All Guides
          </button>
        </div>
      </div>
    );
  }

  const relatedVehicles = VEHICLES.filter((v) => post.relatedCars.includes(v.slug)).slice(0, 3);

  const postFaqs = post.faqs?.map((f, idx) => ({
    id: `post-faq-${idx}`,
    question: f.question,
    answer: f.answer,
    category: 'General' as const,
  }));

  const schemaArray = [getArticleSchema(post)];
  if (postFaqs && postFaqs.length > 0) {
    schemaArray.push(getFAQSchema(postFaqs) as any);
  }

  return (
    <div id="blog-post-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title={`${post.title} | Goa Car Rental Guide | AA Car Rental`}
        description={post.excerpt}
        keywords={`goa travel guide, ${post.title.toLowerCase()}, car rental goa tips, self drive goa, goa road trip guide`}
        canonicalUrl={`/blog/${post.slug}`}
        ogImage={post.image}
        ogType="article"
        schema={schemaArray}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Blog', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` },
          ]}
        />

        {/* Article Header */}
        <header className="my-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{post.readTime}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{post.publishDate}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-700">By {post.author}</span>
            <span>AA Car Rental Editorial</span>
          </div>
        </header>

        {/* Hero Featured Image */}
        <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 my-8 shadow-sm border border-slate-200">
          <img src={post.image} alt={post.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        </div>

        {/* Article Body Content */}
        <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          {/* Introduction */}
          <div className="text-base sm:text-lg font-medium text-slate-800 border-l-4 border-emerald-600 pl-4 py-1 italic bg-slate-50 rounded-r-xl">
            {post.content.introduction}
          </div>

          {/* Dynamic Content Sections */}
          {post.content.sections.map((section, idx) => (
            <div key={idx} className="space-y-4 pt-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {section.heading}
              </h2>

              {section.subheading && (
                <h3 className="text-base font-bold text-slate-800">
                  {section.subheading}
                </h3>
              )}

              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="text-slate-600">
                  {para}
                </p>
              ))}

              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <ul className="space-y-2.5 my-4 bg-slate-50 p-5 rounded-xl border border-slate-100">
                  {section.bulletPoints.map((point, bpIdx) => (
                    <li key={bpIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Conclusion */}
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <h3 className="text-lg font-extrabold text-slate-900">Summary & Booking Advice</h3>
            <p className="text-slate-600">{post.content.conclusion}</p>
          </div>

          {/* WhatsApp Booking CTA Box inside Article */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 shadow-md">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                Direct Booking Assistance
              </span>
              <h4 className="text-base font-bold text-white">
                Reserve Your Self-Drive Car on WhatsApp
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Quick quotes, zero paperwork delays, and verified clean vehicles.
              </p>
            </div>
            <a
              href={createCustomWhatsAppLink(`Hello AA Car Rental, I read your article "${post.title}" and would like to enquire about renting a car:`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs shrink-0 shadow"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>WhatsApp Us Now</span>
            </a>
          </div>
        </article>

        {/* FAQs if present */}
        {postFaqs && postFaqs.length > 0 && (
          <div className="my-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <FAQAccordion items={postFaqs} title="Article FAQs" subtitle="" />
          </div>
        )}

        {/* Related Vehicles */}
        {relatedVehicles.length > 0 && (
          <div className="my-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Recommended For This Route
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Featured Cars Mentioned in This Guide
                </h3>
              </div>
              <button onClick={() => navigate('/cars')} className="text-xs font-bold text-emerald-700 hover:underline">
                View All Cars &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {relatedVehicles.map((car) => (
                <CarCard key={car.id} vehicle={car} />
              ))}
            </div>
          </div>
        )}

        {/* Next Articles Navigation */}
        <div className="my-10 pt-6 border-t border-slate-200 flex justify-between items-center text-xs">
          <button onClick={() => navigate('/blog')} className="font-bold text-emerald-700 hover:underline">
            &larr; Back to All 16 Travel Articles
          </button>
          <button onClick={() => navigate('/goa-car-rental-guide')} className="font-bold text-slate-700 hover:underline">
            Read Complete Goa Car Rental Guide &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
