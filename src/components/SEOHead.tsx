import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_TITLE = 'Car Rental in Goa | Self Drive Cars in Goa | AA Car Rental';
const DEFAULT_DESCRIPTION =
  'Rent a car in Goa with AA Car Rental. Choose from automatic and manual self-drive cars, SUVs and 7-seater vehicles. Easy WhatsApp booking and convenient pickup options across Goa.';
const DEFAULT_KEYWORDS =
  'car rental in goa, self drive cars goa, rent a car goa, car hire goa, automatic car rental goa, mopa airport car rental, dabolim airport car rental, self drive car hire goa';
const BASE_URL = typeof window !== 'undefined' ? window.location.origin : 'https://aacarrental.com';

function setMetaTag(attributeName: string, attributeValue: string, content: string) {
  if (typeof document === 'undefined') return;
  let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SEOHead({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  canonicalUrl,
  ogImage = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
  ogType = 'website',
  schema,
}: SEOHeadProps) {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    // Update document title
    document.title = title;

    // Standard Meta Description & Keywords
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);
    setMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

    // Local Goa Geo Tags
    setMetaTag('name', 'geo.region', 'IN-GA');
    setMetaTag('name', 'geo.placename', 'Goa');
    setMetaTag('name', 'geo.position', '15.3857;73.8441');
    setMetaTag('name', 'ICBM', '15.3857, 73.8441');

    // Canonical link
    const targetCanonical = canonicalUrl
      ? `${BASE_URL}${canonicalUrl.startsWith('/') ? canonicalUrl : `/${canonicalUrl}`}`
      : typeof window !== 'undefined'
      ? window.location.href
      : BASE_URL;

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', targetCanonical);

    // Open Graph Meta
    setMetaTag('property', 'og:site_name', 'AA Car Rental');
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:url', targetCanonical);

    // Twitter Card Meta
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // Inject JSON-LD Schema
    const scriptId = 'seo-schema-jsonld';
    let schemaScript = document.getElementById(scriptId);
    if (schemaScript) {
      schemaScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
    };
  }, [title, description, keywords, canonicalUrl, ogImage, ogType, schema]);

  return null;
}

