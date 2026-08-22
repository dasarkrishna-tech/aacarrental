import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { HomePage } from './pages/HomePage';
import { CarsPage } from './pages/CarsPage';
import { CarDetailPage } from './pages/CarDetailPage';
import { LocationDetailPage, LocationsHubPage } from './pages/LocationDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { GoaGuidePage } from './pages/GoaGuidePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { FAQPage } from './pages/FAQPage';
import { LOCATIONS } from './data/locations';
import { VEHICLES } from './data/cars';
import { BLOG_POSTS } from './data/blog';

function AppContent() {
  const { path, currentPath } = useRouter();
  const rawPath = currentPath || path || '/';

  // Scroll to top whenever the route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [rawPath]);

  // Clean path without query params or trailing slash
  const cleanPath = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';

  // Route matching logic
  let pageComponent = <HomePage />;

  if (cleanPath === '/' || cleanPath === '') {
    pageComponent = <HomePage />;
  } else if (cleanPath === '/cars') {
    pageComponent = <CarsPage />;
  } else if (cleanPath.startsWith('/cars/')) {
    const slug = cleanPath.replace('/cars/', '');
    pageComponent = <CarDetailPage slug={slug} />;
  } else if (cleanPath === '/locations') {
    pageComponent = <LocationsHubPage />;
  } else if (cleanPath === '/blog') {
    pageComponent = <BlogListPage />;
  } else if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    pageComponent = <BlogPostPage slug={slug} />;
  } else if (cleanPath === '/why-choose-us') {
    pageComponent = <HomePage scrollToSection="goa-travel-driving-information" />;
  } else if (cleanPath === '/goa-car-rental-guide' || cleanPath === '/goa-travel-driving-information') {
    pageComponent = <GoaGuidePage />;
  } else if (cleanPath === '/about-us' || cleanPath === '/about') {
    pageComponent = <AboutPage />;
  } else if (cleanPath === '/contact' || cleanPath === '/contact-us') {
    pageComponent = <ContactPage />;
  } else if (cleanPath === '/terms-and-conditions') {
    pageComponent = <TermsPage />;
  } else if (cleanPath === '/privacy-policy') {
    pageComponent = <PrivacyPage />;
  } else if (cleanPath === '/faq') {
    pageComponent = <FAQPage />;
  } else {
    // Check if it matches a location slug (e.g. /car-rental-calangute-goa)
    const locationMatch = LOCATIONS.find(
      (l) => `/${l.slug}` === cleanPath || l.slug === cleanPath.replace(/^\//, '')
    );
    if (locationMatch) {
      pageComponent = <LocationDetailPage slug={locationMatch.slug} />;
    } else {
      // Check if it directly matches a car slug (e.g. /maruti-suzuki-baleno-automatic)
      const carMatch = VEHICLES.find(
        (c) => `/${c.slug}` === cleanPath || c.slug === cleanPath.replace(/^\//, '')
      );
      if (carMatch) {
        pageComponent = <CarDetailPage slug={carMatch.slug} />;
      } else {
        // Check if it matches a blog slug
        const blogMatch = BLOG_POSTS.find(
          (b) => `/${b.slug}` === cleanPath || b.slug === cleanPath.replace(/^\//, '')
        );
        if (blogMatch) {
          pageComponent = <BlogPostPage slug={blogMatch.slug} />;
        } else {
          // 404 fallback to Home with helpful note
          pageComponent = <HomePage />;
        }
      }
    }
  }

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-slate-50 antialiased selection:bg-emerald-500 selection:text-white pb-14 sm:pb-0">
      <Header />
      <main className="flex-1">
        {pageComponent}
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
