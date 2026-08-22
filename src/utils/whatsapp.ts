export const BUSINESS_INFO = {
  name: 'AA Car Rental',
  phone: '+91 97644 23317',
  phoneClean: '919764423317',
  address: 'Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403802',
  email: 'info@aacarrental.com',
  whatsappUrl: 'https://wa.me/919764423317',
  serviceArea: 'Goa, India',
  startingPrice: '₹1,200/day',
};

export interface WhatsAppBookingParams {
  vehicleName?: string;
  pickupLocation?: string;
  pickupDate?: string;
  pickupTime?: string;
  dropoffLocation?: string;
  dropoffDate?: string;
  dropoffTime?: string;
  passengers?: string;
  customerName?: string;
  customerPhone?: string;
  numberOfDays?: number | string;
  specialRequests?: string;
}

/**
 * Creates formatted WhatsApp URL for car booking
 */
export function createWhatsAppBooking(params: WhatsAppBookingParams): string {
  let message = `Hello AA Car Rental,\n\nI would like to enquire about renting a car in Goa.\n\n`;

  if (params.vehicleName) {
    message += `🚗 *Vehicle:* ${params.vehicleName}\n`;
  }
  if (params.pickupLocation) {
    message += `📍 *Pick-up Location:* ${params.pickupLocation}\n`;
  }
  if (params.pickupDate) {
    message += `📅 *Pick-up Date:* ${params.pickupDate}${params.pickupTime ? ` at ${params.pickupTime}` : ''}\n`;
  }
  if (params.dropoffLocation) {
    message += `📍 *Drop-off Location:* ${params.dropoffLocation}\n`;
  }
  if (params.dropoffDate) {
    message += `📅 *Drop-off Date:* ${params.dropoffDate}${params.dropoffTime ? ` at ${params.dropoffTime}` : ''}\n`;
  }
  if (params.numberOfDays) {
    message += `⏳ *Duration:* ${params.numberOfDays} Days\n`;
  }
  if (params.passengers) {
    message += `👥 *Passengers:* ${params.passengers}\n`;
  }
  if (params.customerName) {
    message += `👤 *Customer Name:* ${params.customerName}\n`;
  }
  if (params.customerPhone) {
    message += `📞 *Phone:* ${params.customerPhone}\n`;
  }
  if (params.specialRequests) {
    message += `📝 *Notes/Requests:* ${params.specialRequests}\n`;
  }

  message += `\nPlease confirm availability and total rental price.\n\nThank you!`;

  return `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(message)}`;
}

/**
 * Creates quick WhatsApp booking link for a specific vehicle
 */
export function createVehicleQuickWhatsApp(vehicleName: string, pricePerDay?: number): string {
  const priceInfo = pricePerDay ? ` (Starting from ₹${pricePerDay.toLocaleString('en-IN')}/day)` : '';
  const message = `Hello AA Car Rental,\n\nI would like to book:\n\n🚗 *Vehicle:* ${vehicleName}${priceInfo}\n📍 *Pick-up Location:* [Airport / Hotel / Train Station]\n📅 *Rental Dates:* [Start Date] to [End Date]\n⏳ *Number of Days:* [e.g. 3 Days]\n👤 *My Name:* \n📞 *My Phone:* \n\nPlease confirm availability, documents needed, and total rental price.\n\nThank you.`;
  return `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(message)}`;
}

/**
 * Creates a generic WhatsApp chat link with custom starting text
 */
export function createCustomWhatsAppLink(customPrompt?: string): string {
  const text = customPrompt || `Hello AA Car Rental, I have an enquiry about self-drive car rentals in Goa. Please assist me.`;
  return `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(text)}`;
}

/**
 * Creates location-specific WhatsApp link
 */
export function createLocationWhatsApp(locationName: string): string {
  const message = `Hello AA Car Rental,\n\nI would like to enquire about self-drive car rental near *${locationName}*.\n\n📍 *Pickup Location:* ${locationName}\n📅 *Expected Dates:* [Enter dates]\n🚗 *Preferred Car Type:* [Automatic / Manual / SUV / 7-Seater]\n\nPlease let me know the available cars and prices.\n\nThank you!`;
  return `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(message)}`;
}
