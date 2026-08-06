export const site = {
  name: 'VoltMart Electronics',
  tagline: 'Electronics Mega Store & Home Appliances',
  legalName: 'VoltMart Electronics Mega Store',
  url: 'https://shrishkumar111222.github.io/Electronics-Mega-Store-Appliances',
  description:
    'Electronics mega store for smartphones, laptops, televisions, home appliances and smart home devices. 100+ brands, easy EMI, same-day delivery and authorized warranty.',
  phone: '+919905429650',
  phoneDisplay: '+91 99054 29650',
  whatsapp: '919905429650',
  email: 'sales@voltmart-electronics.in',
  address: {
    street: 'Mega Tech Plaza, 1st & 2nd Floor, Ring Road',
    locality: 'Patna',
    region: 'Bihar',
    postalCode: '800001',
    country: 'IN',
  },
  hours: 'Mon – Sun · 10:00 AM – 9:30 PM',
  mapEmbed:
    'https://www.google.com/maps?q=Patna%20Bihar%20India&output=embed',
  mapDirections: 'https://www.google.com/maps/dir/?api=1&destination=Patna+Bihar+India',
  demoPrice: '₹4,999',
  socials: [
    { label: 'Facebook', href: 'https://facebook.com', icon: 'f' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'ig' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'yt' },
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'in' },
  ],
};

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT = waLink(
  `Hi ${site.name}! I saw your website and I'd like to enquire about a product.`,
);

export const WA_DEMO = waLink(
  `Hi! I own an electronics / home appliance store and I'd like a website like this demo. Please share details (starting ${site.demoPrice}).`,
);
