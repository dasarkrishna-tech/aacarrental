import { Vehicle, BlogPost, LocationData, FAQItem } from '../types';
import { BUSINESS_INFO } from './whatsapp';

export function getAutoRentalSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: BUSINESS_INFO.name,
    description: 'Self-drive car rental in Goa offering hatchbacks, sedans, SUVs and 7-seater vehicles with WhatsApp booking.',
    telephone: BUSINESS_INFO.phone,
    url: 'https://aacarrental.com',
    priceRange: '₹1200 - ₹3500 per day',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop 32, Anand Tower, 2, Airport Rd, Chicalim',
      addressLocality: 'Dabolim',
      addressRegion: 'Goa',
      postalCode: '403802',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '15.3887',
      longitude: '73.8344',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Goa, India' },
      { '@type': 'Place', name: 'Mopa International Airport' },
      { '@type': 'Place', name: 'Dabolim Airport' },
      { '@type': 'Place', name: 'Calangute, Goa' },
      { '@type': 'Place', name: 'Baga, Goa' },
      { '@type': 'Place', name: 'Candolim, Goa' },
      { '@type': 'Place', name: 'Panjim, Goa' },
      { '@type': 'Place', name: 'Margao, Goa' },
      { '@type': 'Place', name: 'Colva, Goa' },
      { '@type': 'Place', name: 'Palolem, Goa' },
      { '@type': 'Place', name: 'Vasco da Gama, Goa' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '22:00',
      },
    ],
  };
}

export function getVehicleSchema(vehicle: Vehicle) {
  const brandName = vehicle?.name ? vehicle.name.split(' ')[0] : 'Car';
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${vehicle?.name || 'Vehicle'} - Self Drive Car Rental Goa`,
    description: vehicle?.description || '',
    image: vehicle?.images || [],
    brand: {
      '@type': 'Brand',
      name: brandName,
    },
    vehicleTransmission: vehicle.transmission,
    fuelType: vehicle.fuel,
    seatingCapacity: vehicle.seats,
    offers: {
      '@type': 'Offer',
      price: vehicle.pricePerDay,
      priceCurrency: 'INR',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'AutoRental',
        name: BUSINESS_INFO.name,
        telephone: BUSINESS_INFO.phone,
      },
    },
  };
}

export function getArticleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: [post.image],
    datePublished: '2026-06-01',
    dateModified: '2026-08-14',
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: 'https://aacarrental.com/logo.png',
      },
    },
  };
}

export function getFAQSchema(faqs: (FAQItem | { question: string; answer: string })[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://aacarrental.com${item.url}`,
    })),
  };
}
