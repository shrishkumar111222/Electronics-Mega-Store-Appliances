export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  specs: string[];
  price: string;
  mrp?: string;
  discount?: string;
  rating: number;
  reviews: number;
  badge?: string;
  emoji: string;
  tone: string;
};

export type NavItem = {
  label: string;
  href: string;
  columns?: { title: string; links: { label: string; href: string }[] }[];
  featured?: { title: string; text: string; href: string; cta: string };
};

/* ------------------------------------------------------------------ NAV */

export const navigation: NavItem[] = [
  {
    label: 'Categories',
    href: '#categories',
    columns: [
      {
        title: 'Mobiles & Wearables',
        links: [
          { label: 'Smartphones', href: '#smartphones' },
          { label: 'Feature Phones', href: '#smartphones' },
          { label: 'Smart Watches', href: '#accessories' },
          { label: 'Tablets', href: '#laptops' },
          { label: 'Power Banks', href: '#accessories' },
        ],
      },
      {
        title: 'Computing',
        links: [
          { label: 'Gaming Laptops', href: '#laptops' },
          { label: 'Business Laptops', href: '#laptops' },
          { label: 'Desktop PCs', href: '#laptops' },
          { label: 'Monitors', href: '#laptops' },
          { label: 'Printers', href: '#laptops' },
        ],
      },
      {
        title: 'Home & Living',
        links: [
          { label: 'Refrigerators', href: '#appliances' },
          { label: 'Washing Machines', href: '#appliances' },
          { label: 'Air Conditioners', href: '#appliances' },
          { label: 'Kitchen Appliances', href: '#appliances' },
          { label: 'Water Purifiers', href: '#appliances' },
        ],
      },
      {
        title: 'Entertainment',
        links: [
          { label: '4K & QLED TVs', href: '#televisions' },
          { label: 'OLED TVs', href: '#televisions' },
          { label: 'Soundbars', href: '#accessories' },
          { label: 'Gaming Consoles', href: '#bestsellers' },
          { label: 'Home Theatre', href: '#accessories' },
        ],
      },
    ],
    featured: {
      title: 'Mega Weekend Sale',
      text: 'Up to 55% off across 10,000+ products with No Cost EMI on all leading brands.',
      href: '#deals',
      cta: 'View all deals',
    },
  },
  { label: 'Smartphones', href: '#smartphones' },
  { label: 'Laptops', href: '#laptops' },
  { label: 'Televisions', href: '#televisions' },
  { label: 'Appliances', href: '#appliances' },
  { label: 'Smart Home', href: '#smart-home' },
  { label: 'Accessories', href: '#accessories' },
  { label: 'Deals', href: '#deals' },
  { label: 'Brands', href: '#brands' },
  { label: 'Contact', href: '#contact' },
];

/* ---------------------------------------------------------------- STATS */

export const stats = [
  { value: 100, suffix: '+', label: 'Top Brands', emoji: '🏆' },
  { value: 10000, suffix: '+', label: 'Products In Store', emoji: '📦' },
  { value: 50000, suffix: '+', label: 'Happy Customers', emoji: '😊' },
  { value: 15, suffix: '+', label: 'Years Experience', emoji: '📅' },
  { value: 500, suffix: '+', label: 'Daily Inquiries', emoji: '💬' },
];

/* ----------------------------------------------------------- CATEGORIES */

export const categories = [
  { name: 'Smartphones', count: '1,200+ models', emoji: '📱', href: '#smartphones', tone: 'from-blue-500 to-indigo-600' },
  { name: 'Laptops', count: '850+ models', emoji: '💻', href: '#laptops', tone: 'from-slate-700 to-slate-900' },
  { name: 'Televisions', count: '600+ models', emoji: '📺', href: '#televisions', tone: 'from-violet-500 to-purple-700' },
  { name: 'Refrigerators', count: '400+ models', emoji: '🧊', href: '#appliances', tone: 'from-cyan-500 to-blue-600' },
  { name: 'Air Conditioners', count: '320+ models', emoji: '❄️', href: '#appliances', tone: 'from-sky-400 to-cyan-600' },
  { name: 'Washing Machines', count: '380+ models', emoji: '🧺', href: '#appliances', tone: 'from-teal-500 to-emerald-600' },
  { name: 'Kitchen Appliances', count: '900+ products', emoji: '🍳', href: '#appliances', tone: 'from-orange-500 to-red-600' },
  { name: 'Smart Home Devices', count: '450+ products', emoji: '🏠', href: '#smart-home', tone: 'from-indigo-500 to-blue-700' },
  { name: 'Audio Systems', count: '700+ products', emoji: '🎧', href: '#accessories', tone: 'from-fuchsia-500 to-pink-600' },
  { name: 'Gaming Products', count: '300+ products', emoji: '🎮', href: '#bestsellers', tone: 'from-emerald-500 to-green-700' },
];

/* ---------------------------------------------------------- SMARTPHONES */

export const phoneBrands = [
  'Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Vivo', 'Oppo', 'Nothing', 'Motorola',
];

export const phones: Product[] = [
  {
    id: 'ph-1', name: 'iPhone 16 Pro Max', brand: 'Apple', category: 'Smartphones',
    specs: ['6.9" Super Retina XDR', 'A18 Pro Chip', '48MP Fusion Camera', '256GB / 512GB / 1TB'],
    price: '₹1,44,900', mrp: '₹1,59,900', discount: '9% OFF', rating: 4.9, reviews: 2140,
    badge: 'Flagship', emoji: '📱', tone: 'from-slate-800 to-slate-950',
  },
  {
    id: 'ph-2', name: 'Galaxy S25 Ultra', brand: 'Samsung', category: 'Smartphones',
    specs: ['6.8" QHD+ AMOLED 120Hz', 'Snapdragon 8 Elite', '200MP Quad Camera', 'S-Pen Included'],
    price: '₹1,29,999', mrp: '₹1,44,999', discount: '10% OFF', rating: 4.8, reviews: 1880,
    badge: 'Best Seller', emoji: '📱', tone: 'from-indigo-600 to-violet-800',
  },
  {
    id: 'ph-3', name: 'OnePlus 13', brand: 'OnePlus', category: 'Smartphones',
    specs: ['6.82" 2K LTPO AMOLED', 'Snapdragon 8 Elite', '100W SuperVOOC', '6000mAh Battery'],
    price: '₹69,999', mrp: '₹79,999', discount: '12% OFF', rating: 4.7, reviews: 1420,
    badge: 'Fast Charge', emoji: '📱', tone: 'from-red-600 to-rose-800',
  },
  {
    id: 'ph-4', name: 'Xiaomi 15 Pro', brand: 'Xiaomi', category: 'Smartphones',
    specs: ['6.73" AMOLED 120Hz', 'Leica Optics', '90W HyperCharge', '512GB Storage'],
    price: '₹64,999', mrp: '₹74,999', discount: '13% OFF', rating: 4.6, reviews: 1105,
    badge: 'Leica Camera', emoji: '📱', tone: 'from-orange-500 to-amber-700',
  },
  {
    id: 'ph-5', name: 'Vivo X200 Pro', brand: 'Vivo', category: 'Smartphones',
    specs: ['6.78" LTPO AMOLED', 'Dimensity 9400', '200MP Zeiss Telephoto', '6000mAh'],
    price: '₹94,999', mrp: '₹1,04,999', discount: '9% OFF', rating: 4.7, reviews: 860,
    badge: 'Zeiss Optics', emoji: '📱', tone: 'from-blue-600 to-sky-800',
  },
  {
    id: 'ph-6', name: 'Oppo Find X8 Pro', brand: 'Oppo', category: 'Smartphones',
    specs: ['6.78" AMOLED', 'Dimensity 9400', 'Quad 50MP Hasselblad', '80W Charging'],
    price: '₹89,999', mrp: '₹99,999', discount: '10% OFF', rating: 4.6, reviews: 640,
    badge: 'New Launch', emoji: '📱', tone: 'from-emerald-600 to-teal-800',
  },
  {
    id: 'ph-7', name: 'Nothing Phone (3)', brand: 'Nothing', category: 'Smartphones',
    specs: ['6.7" Flexible AMOLED', 'Glyph Interface', '50MP Dual Camera', 'Nothing OS 3'],
    price: '₹42,999', mrp: '₹49,999', discount: '14% OFF', rating: 4.5, reviews: 720,
    badge: 'Trending', emoji: '📱', tone: 'from-neutral-700 to-neutral-900',
  },
  {
    id: 'ph-8', name: 'Motorola Edge 60 Ultra', brand: 'Motorola', category: 'Smartphones',
    specs: ['6.7" pOLED Curved', 'Snapdragon 8s Gen 3', '125W TurboPower', 'IP68 Rated'],
    price: '₹54,999', mrp: '₹64,999', discount: '15% OFF', rating: 4.5, reviews: 510,
    badge: 'Value Pick', emoji: '📱', tone: 'from-blue-700 to-indigo-900',
  },
];

/* -------------------------------------------------------------- LAPTOPS */

export const laptopCategories = [
  'Gaming Laptops', 'Business Laptops', 'Student Laptops', 'Desktop PCs',
  'Monitors', 'Printers', 'Computer Accessories',
];

export const laptops: Product[] = [
  {
    id: 'lp-1', name: 'MacBook Pro 16" M4 Pro', brand: 'Apple', category: 'Business Laptops',
    specs: ['M4 Pro 14-Core CPU', '24GB Unified Memory', '1TB SSD', '16.2" Liquid Retina XDR'],
    price: '₹2,49,900', mrp: '₹2,69,900', discount: '7% OFF', rating: 4.9, reviews: 940,
    badge: 'Pro Choice', emoji: '💻', tone: 'from-slate-700 to-slate-900',
  },
  {
    id: 'lp-2', name: 'ASUS ROG Strix G18', brand: 'Asus', category: 'Gaming Laptops',
    specs: ['Intel Core i9 14th Gen', 'RTX 4070 8GB', '32GB DDR5 · 1TB SSD', '18" QHD+ 240Hz'],
    price: '₹1,84,990', mrp: '₹2,09,990', discount: '12% OFF', rating: 4.8, reviews: 620,
    badge: 'Gaming Beast', emoji: '🎮', tone: 'from-rose-600 to-red-800',
  },
  {
    id: 'lp-3', name: 'Dell XPS 14', brand: 'Dell', category: 'Business Laptops',
    specs: ['Intel Core Ultra 7', '16GB LPDDR5x', '512GB SSD', '14.5" OLED Touch'],
    price: '₹1,49,990', mrp: '₹1,69,990', discount: '12% OFF', rating: 4.7, reviews: 480,
    badge: 'Premium Build', emoji: '💻', tone: 'from-sky-600 to-blue-800',
  },
  {
    id: 'lp-4', name: 'HP Pavilion Plus 14', brand: 'HP', category: 'Student Laptops',
    specs: ['Ryzen 7 8840HS', '16GB RAM · 512GB SSD', '2.8K OLED Display', 'Backlit Keyboard'],
    price: '₹74,990', mrp: '₹89,990', discount: '17% OFF', rating: 4.6, reviews: 1220,
    badge: 'Student Fav', emoji: '💻', tone: 'from-indigo-500 to-blue-700',
  },
  {
    id: 'lp-5', name: 'Lenovo ThinkPad X1 Carbon', brand: 'Lenovo', category: 'Business Laptops',
    specs: ['Intel Core Ultra 7 155H', '32GB RAM · 1TB SSD', '14" 2.8K OLED', 'MIL-STD Certified'],
    price: '₹1,79,990', mrp: '₹1,99,990', discount: '10% OFF', rating: 4.8, reviews: 390,
    badge: 'Business Grade', emoji: '💼', tone: 'from-neutral-700 to-neutral-900',
  },
  {
    id: 'lp-6', name: 'Acer Predator Helios Neo', brand: 'Acer', category: 'Gaming Laptops',
    specs: ['Core i7 14650HX', 'RTX 4060 8GB', '16GB DDR5 · 512GB', '16" WQXGA 165Hz'],
    price: '₹1,19,990', mrp: '₹1,39,990', discount: '14% OFF', rating: 4.6, reviews: 730,
    badge: 'Best Value', emoji: '🎮', tone: 'from-emerald-600 to-teal-800',
  },
  {
    id: 'lp-7', name: 'VoltMart Custom Gaming PC', brand: 'Custom Build', category: 'Desktop PCs',
    specs: ['Ryzen 7 7800X3D', 'RTX 4070 Super', '32GB DDR5 RGB', 'Liquid Cooled Cabinet'],
    price: '₹1,64,999', mrp: '₹1,89,999', discount: '13% OFF', rating: 4.9, reviews: 210,
    badge: 'Built In-Store', emoji: '🖥️', tone: 'from-violet-600 to-purple-800',
  },
  {
    id: 'lp-8', name: 'LG UltraGear 27" Monitor', brand: 'LG', category: 'Monitors',
    specs: ['27" QHD Nano IPS', '180Hz · 1ms GtG', 'HDR10 · sRGB 99%', 'Height Adjustable'],
    price: '₹28,999', mrp: '₹36,999', discount: '22% OFF', rating: 4.7, reviews: 540,
    badge: 'Hot Deal', emoji: '🖥️', tone: 'from-red-500 to-rose-700',
  },
];

/* ---------------------------------------------------------- TELEVISIONS */

export const tvCategories = ['4K TVs', 'QLED TVs', 'OLED TVs', 'Smart TVs', 'Android TVs', 'Large Display TVs'];

export const televisions: Product[] = [
  {
    id: 'tv-1', name: 'Sony BRAVIA 9 Mini LED', brand: 'Sony', category: 'Large Display TVs',
    specs: ['85 inch · 4K 120Hz', 'XR Processor · Mini LED', 'Dolby Vision & Atmos', 'Google TV'],
    price: '₹4,49,990', mrp: '₹4,99,990', discount: '10% OFF', rating: 4.9, reviews: 320,
    badge: 'Cinema Class', emoji: '📺', tone: 'from-slate-800 to-black',
  },
  {
    id: 'tv-2', name: 'LG C4 evo OLED', brand: 'LG', category: 'OLED TVs',
    specs: ['65 inch · 4K OLED evo', 'α9 Gen7 AI Processor', '144Hz Gaming · G-Sync', 'webOS 24'],
    price: '₹2,19,990', mrp: '₹2,59,990', discount: '15% OFF', rating: 4.9, reviews: 610,
    badge: 'Best OLED', emoji: '📺', tone: 'from-purple-700 to-fuchsia-900',
  },
  {
    id: 'tv-3', name: 'Samsung Neo QLED QN90D', brand: 'Samsung', category: 'QLED TVs',
    specs: ['75 inch · Neo QLED 4K', 'Neural Quantum Processor', 'Anti-Reflection Screen', 'Tizen OS'],
    price: '₹2,64,990', mrp: '₹3,09,990', discount: '15% OFF', rating: 4.8, reviews: 470,
    badge: 'Bright Room', emoji: '📺', tone: 'from-blue-700 to-indigo-900',
  },
  {
    id: 'tv-4', name: 'Sony BRAVIA 7 QLED', brand: 'Sony', category: '4K TVs',
    specs: ['55 inch · 4K QLED', 'XR Backlight Master', 'Acoustic Multi-Audio', 'Google TV'],
    price: '₹1,19,990', mrp: '₹1,44,990', discount: '17% OFF', rating: 4.7, reviews: 380,
    badge: 'Family Pick', emoji: '📺', tone: 'from-sky-700 to-blue-900',
  },
  {
    id: 'tv-5', name: 'Panasonic 4K Android TV', brand: 'Panasonic', category: 'Android TVs',
    specs: ['50 inch · 4K HDR', 'Hexa Chroma Drive', 'Dolby Atmos Sound', 'Android TV 12'],
    price: '₹54,990', mrp: '₹69,990', discount: '21% OFF', rating: 4.5, reviews: 890,
    badge: 'Value 4K', emoji: '📺', tone: 'from-teal-600 to-emerald-800',
  },
  {
    id: 'tv-6', name: 'Xiaomi Smart TV X Pro', brand: 'Xiaomi', category: 'Smart TVs',
    specs: ['43 inch · 4K Smart', 'Vivid Picture Engine', '30W Dolby Audio', 'Fire TV Built-in'],
    price: '₹28,999', mrp: '₹39,999', discount: '27% OFF', rating: 4.4, reviews: 1560,
    badge: 'Budget Star', emoji: '📺', tone: 'from-orange-600 to-red-800',
  },
];

/* ----------------------------------------------------------- APPLIANCES */

export const appliances: Product[] = [
  {
    id: 'ap-1', name: 'LG 653L Side-by-Side Fridge', brand: 'LG', category: 'Refrigerators',
    specs: ['653 Litres · Frost Free', 'Inverter Linear Compressor', 'Door Cooling+ · Hygiene Fresh', '5 Star Energy Rating'],
    price: '₹89,990', mrp: '₹1,09,990', discount: '18% OFF', rating: 4.8, reviews: 720,
    badge: '5★ Energy', emoji: '🧊', tone: 'from-cyan-600 to-blue-800',
  },
  {
    id: 'ap-2', name: 'IFB 8kg Front Load Washer', brand: 'IFB', category: 'Washing Machines',
    specs: ['8 kg · 1400 RPM', 'AI Powered Wash', 'Steam Refresh · Aqua Energie', '5 Star Energy Rating'],
    price: '₹42,990', mrp: '₹52,990', discount: '19% OFF', rating: 4.7, reviews: 980,
    badge: 'Top Rated', emoji: '🧺', tone: 'from-teal-600 to-emerald-800',
  },
  {
    id: 'ap-3', name: 'Voltas 1.5T Inverter Split AC', brand: 'Voltas', category: 'Air Conditioners',
    specs: ['1.5 Ton · Inverter', '4-in-1 Adjustable Cooling', 'Anti-Dust Filter · Copper', '5 Star ISEER 5.0'],
    price: '₹38,490', mrp: '₹49,990', discount: '23% OFF', rating: 4.6, reviews: 1340,
    badge: 'Summer Deal', emoji: '❄️', tone: 'from-sky-500 to-cyan-700',
  },
  {
    id: 'ap-4', name: 'Samsung 32L Convection Microwave', brand: 'Samsung', category: 'Microwave Ovens',
    specs: ['32 Litres Convection', 'Slim Fry Technology', 'Ceramic Enamel Cavity', '10 Auto Cook Menus'],
    price: '₹19,990', mrp: '₹25,990', discount: '23% OFF', rating: 4.6, reviews: 610,
    badge: 'Kitchen Star', emoji: '🍽️', tone: 'from-indigo-600 to-violet-800',
  },
  {
    id: 'ap-5', name: 'Aquaguard RO+UV+MTDS Purifier', brand: 'Eureka Forbes', category: 'Water Purifiers',
    specs: ['7 Litre Storage', 'RO + UV + MTDS', 'Mineral Guard Technology', 'Free Installation'],
    price: '₹14,499', mrp: '₹19,999', discount: '28% OFF', rating: 4.5, reviews: 1420,
    badge: 'Health Pick', emoji: '💧', tone: 'from-blue-500 to-sky-700',
  },
  {
    id: 'ap-6', name: 'Eureka Forbes Robotic Vacuum', brand: 'Eureka Forbes', category: 'Vacuum Cleaners',
    specs: ['LiDAR Smart Mapping', '4000Pa Suction', 'Mop + Vacuum Combo', 'App & Alexa Control'],
    price: '₹27,999', mrp: '₹36,999', discount: '24% OFF', rating: 4.4, reviews: 380,
    badge: 'Smart Clean', emoji: '🤖', tone: 'from-slate-600 to-slate-900',
  },
  {
    id: 'ap-7', name: 'Bosch 12 Place Dishwasher', brand: 'Bosch', category: 'Dishwashers',
    specs: ['12 Place Settings', 'ExtraDry · Indian Wash', 'Silence Plus 46dB', '5 Star Energy Rating'],
    price: '₹47,990', mrp: '₹59,990', discount: '20% OFF', rating: 4.7, reviews: 460,
    badge: 'German Engg.', emoji: '🍴', tone: 'from-emerald-600 to-green-800',
  },
  {
    id: 'ap-8', name: 'Whirlpool 265L Double Door', brand: 'Whirlpool', category: 'Refrigerators',
    specs: ['265 Litres · Frost Free', 'IntelliSense Inverter', 'MicroBlock Technology', '3 Star Energy Rating'],
    price: '₹28,990', mrp: '₹36,990', discount: '22% OFF', rating: 4.5, reviews: 1180,
    badge: 'Family Size', emoji: '🧊', tone: 'from-blue-600 to-indigo-800',
  },
];

/* ---------------------------------------------------------- SMART HOME */

export const smartHome = [
  { name: 'Smart Speakers', desc: 'Alexa & Google Assistant enabled speakers with room-filling sound.', emoji: '🔊', items: ['Echo Dot 5th Gen', 'Nest Audio', 'JBL Authentics'], tone: 'from-indigo-500 to-blue-700' },
  { name: 'Smart Cameras', desc: '2K security cameras with motion alerts, night vision and cloud storage.', emoji: '📷', items: ['360° Pan-Tilt Cam', 'Outdoor Bullet Cam', 'Video Doorbell'], tone: 'from-slate-600 to-slate-900' },
  { name: 'Smart Locks', desc: 'Fingerprint, PIN, RFID and app-controlled door locks with audit logs.', emoji: '🔐', items: ['5-Way Smart Lock', 'Fingerprint Deadbolt', 'Keypad Lock'], tone: 'from-amber-500 to-orange-700' },
  { name: 'Smart Lighting', desc: '16 million colour smart bulbs, strips and panels with scene automation.', emoji: '💡', items: ['RGB Smart Bulbs', 'LED Strip Kits', 'Ambient Panels'], tone: 'from-fuchsia-500 to-purple-700' },
  { name: 'Smart Sensors', desc: 'Motion, door, water-leak and smoke sensors that trigger instant alerts.', emoji: '📡', items: ['Motion Sensor', 'Door Sensor', 'Leak Detector'], tone: 'from-cyan-500 to-teal-700' },
  { name: 'Home Automation', desc: 'End-to-end automation with switches, curtains, hubs and pro installation.', emoji: '🏠', items: ['Smart Switch Board', 'Curtain Motors', 'Automation Hub'], tone: 'from-emerald-500 to-green-700' },
];

/* --------------------------------------------------------------- DEALS */

export const deals = [
  {
    title: 'Flash Sale · Smartphones', product: 'Flagship phones from top 8 brands',
    off: '35%', code: 'VOLT35', stock: 72, emoji: '⚡', tone: 'from-orange-500 to-red-600',
    note: 'Extra ₹5,000 bank cashback',
  },
  {
    title: "Today's Offer · Large TVs", product: '55" – 85" 4K, QLED & OLED TVs',
    off: '42%', code: 'BIGTV42', stock: 40, emoji: '📺', tone: 'from-violet-500 to-indigo-700',
    note: 'Free wall mount + installation',
  },
  {
    title: 'Hot Deal · Air Conditioners', product: 'Inverter split ACs, 1T – 2T',
    off: '30%', code: 'COOL30', stock: 55, emoji: '❄️', tone: 'from-sky-500 to-blue-700',
    note: 'Free installation this week',
  },
  {
    title: 'Special Coupon · Laptops', product: 'Gaming, business & student laptops',
    off: '25%', code: 'STUDY25', stock: 88, emoji: '💻', tone: 'from-emerald-500 to-teal-700',
    note: 'No Cost EMI up to 12 months',
  },
];

/* --------------------------------------------------------- BESTSELLERS */

export const bestSellers: Product[] = [
  { id: 'bs-1', name: 'Galaxy S25 Ultra', brand: 'Samsung', category: 'Most Purchased', specs: ['200MP Camera', 'S-Pen', '5000mAh'], price: '₹1,29,999', rating: 4.8, reviews: 1880, badge: 'Most Purchased', emoji: '📱', tone: 'from-indigo-600 to-violet-800' },
  { id: 'bs-2', name: 'LG C4 evo OLED 65"', brand: 'LG', category: 'Top Rated', specs: ['4K OLED evo', '144Hz', 'Dolby Vision'], price: '₹2,19,990', rating: 4.9, reviews: 610, badge: 'Top Rated', emoji: '📺', tone: 'from-purple-700 to-fuchsia-900' },
  { id: 'bs-3', name: 'Voltas 1.5T Inverter AC', brand: 'Voltas', category: 'Trending', specs: ['5 Star', 'Copper Coil', 'Wi-Fi'], price: '₹38,490', rating: 4.6, reviews: 1340, badge: 'Trending', emoji: '❄️', tone: 'from-sky-500 to-cyan-700' },
  { id: 'bs-4', name: 'boAt Airdopes Max', brand: 'boAt', category: 'Customer Favourite', specs: ['ANC 45dB', '100Hr Playback', 'Low Latency'], price: '₹2,499', rating: 4.4, reviews: 5240, badge: 'Customer Favourite', emoji: '🎧', tone: 'from-rose-500 to-red-700' },
  { id: 'bs-5', name: 'MacBook Air M4 13"', brand: 'Apple', category: 'Popular Brand', specs: ['M4 Chip', '16GB RAM', '18Hr Battery'], price: '₹1,09,900', rating: 4.9, reviews: 1490, badge: 'Popular Brand', emoji: '💻', tone: 'from-slate-700 to-slate-900' },
  { id: 'bs-6', name: 'PlayStation 5 Slim', brand: 'Sony', category: 'Trending', specs: ['1TB SSD', '4K 120fps', 'DualSense'], price: '₹54,990', rating: 4.9, reviews: 2210, badge: 'Trending', emoji: '🎮', tone: 'from-blue-700 to-indigo-900' },
  { id: 'bs-7', name: 'IFB 8kg Front Load', brand: 'IFB', category: 'Most Purchased', specs: ['1400 RPM', 'AI Wash', 'Steam'], price: '₹42,990', rating: 4.7, reviews: 980, badge: 'Most Purchased', emoji: '🧺', tone: 'from-teal-600 to-emerald-800' },
  { id: 'bs-8', name: 'JBL Bar 1000 Soundbar', brand: 'JBL', category: 'Top Rated', specs: ['7.1.4 Dolby Atmos', 'Detachable Rears', '880W'], price: '₹89,999', rating: 4.8, reviews: 430, badge: 'Top Rated', emoji: '🔊', tone: 'from-orange-500 to-amber-700' },
];

/* ---------------------------------------------------------- ACCESSORIES */

export const accessories = [
  { name: 'Wireless Earbuds & Headphones', emoji: '🎧', count: '320+ models' },
  { name: 'Soundbars & Home Theatre', emoji: '🔊', count: '140+ models' },
  { name: 'Smart Watches & Bands', emoji: '⌚', count: '210+ models' },
  { name: 'Power Banks & Chargers', emoji: '🔋', count: '260+ models' },
  { name: 'Keyboards, Mice & Hubs', emoji: '⌨️', count: '190+ models' },
  { name: 'Cameras & Drones', emoji: '📸', count: '90+ models' },
  { name: 'Storage & Pen Drives', emoji: '💾', count: '150+ models' },
  { name: 'Cables & Connectors', emoji: '🔌', count: '400+ SKUs' },
];

/* ------------------------------------------------------------ EMI BANKS */

export const emiOptions = [
  { title: 'No Cost EMI', desc: 'Zero interest on 3, 6 and 9 month plans across leading credit cards.', emoji: '🎯' },
  { title: 'Instant Finance', desc: 'Paperless approval in under 10 minutes with Aadhaar + PAN.', emoji: '⚡' },
  { title: 'Credit Card EMI', desc: 'Convert any purchase above ₹5,000 into easy monthly instalments.', emoji: '💳' },
  { title: 'Flexible Payment Plans', desc: 'Tenures from 3 to 24 months with low down payment options.', emoji: '📆' },
  { title: 'Student Financing', desc: 'Special laptop & tablet finance for students with valid ID proof.', emoji: '🎓' },
  { title: 'Business Financing', desc: 'GST invoice, bulk orders and corporate credit lines available.', emoji: '🏢' },
];

export const financePartners = [
  'HDFC Bank', 'ICICI Bank', 'SBI Card', 'Axis Bank', 'Kotak', 'Bajaj Finserv',
  'HDB Financial', 'IDFC First', 'OneCard', 'Zest Money',
];

/* --------------------------------------------------------------- BRANDS */

export const brands = [
  { name: 'Apple', emoji: '', tone: 'from-slate-700 to-slate-900' },
  { name: 'Samsung', emoji: '', tone: 'from-blue-700 to-indigo-900' },
  { name: 'LG', emoji: '', tone: 'from-rose-600 to-red-800' },
  { name: 'Sony', emoji: '', tone: 'from-slate-800 to-black' },
  { name: 'Dell', emoji: '', tone: 'from-sky-600 to-blue-800' },
  { name: 'HP', emoji: '', tone: 'from-blue-600 to-cyan-800' },
  { name: 'Lenovo', emoji: '', tone: 'from-red-600 to-rose-800' },
  { name: 'Asus', emoji: '', tone: 'from-indigo-700 to-violet-900' },
  { name: 'Acer', emoji: '', tone: 'from-emerald-600 to-green-800' },
  { name: 'Whirlpool', emoji: '', tone: 'from-blue-500 to-sky-700' },
  { name: 'IFB', emoji: '', tone: 'from-teal-600 to-emerald-800' },
  { name: 'Voltas', emoji: '', tone: 'from-cyan-600 to-blue-800' },
  { name: 'Godrej', emoji: '', tone: 'from-green-600 to-emerald-800' },
  { name: 'Panasonic', emoji: '', tone: 'from-blue-800 to-indigo-950' },
  { name: 'boAt', emoji: '', tone: 'from-red-500 to-rose-700' },
  { name: 'JBL', emoji: '', tone: 'from-orange-500 to-amber-700' },
];

/* ----------------------------------------------------------------- USPS */

export const whyShop = [
  { title: 'Authorized Products', desc: '100% genuine, brand-authorized stock with original invoices.', emoji: '✅' },
  { title: 'Manufacturer Warranty', desc: 'Full brand warranty on every product, registered at billing.', emoji: '🛡️' },
  { title: 'Best Price Guarantee', desc: 'Found it cheaper elsewhere? We match or beat the price.', emoji: '🏷️' },
  { title: 'Easy EMI', desc: 'No Cost EMI on 20+ banks, instant approval in-store.', emoji: '💳' },
  { title: 'Fast Delivery', desc: 'Same-day delivery in city, next-day across the district.', emoji: '🚚' },
  { title: 'Expert Support', desc: 'Trained product specialists help you choose the right model.', emoji: '👨‍💼' },
  { title: 'After-Sales Service', desc: 'Dedicated service desk with brand-authorized technicians.', emoji: '🔧' },
  { title: 'Wide Product Selection', desc: '10,000+ products across 100+ brands under one roof.', emoji: '📦' },
];

/* ------------------------------------------------------------ COMPARISON */

export type CompareRow = { feature: string; values: string[] };
export type CompareSet = { key: string; label: string; items: string[]; rows: CompareRow[]; recommendation: string };

export const compareSets: CompareSet[] = [
  {
    key: 'phones', label: 'Phones',
    items: ['iPhone 16 Pro Max', 'Galaxy S25 Ultra', 'OnePlus 13'],
    rows: [
      { feature: 'Display', values: ['6.9" LTPO XDR 120Hz', '6.8" QHD+ AMOLED 120Hz', '6.82" 2K LTPO 120Hz'] },
      { feature: 'Processor', values: ['A18 Pro', 'Snapdragon 8 Elite', 'Snapdragon 8 Elite'] },
      { feature: 'Main Camera', values: ['48MP Fusion', '200MP Quad', '50MP Hasselblad'] },
      { feature: 'Battery', values: ['4685 mAh', '5000 mAh', '6000 mAh'] },
      { feature: 'Fast Charging', values: ['30W', '45W', '100W'] },
      { feature: 'Price', values: ['₹1,44,900', '₹1,29,999', '₹69,999'] },
      { feature: 'No Cost EMI', values: ['✔ 9 months', '✔ 12 months', '✔ 12 months'] },
    ],
    recommendation: 'Best all-round value: OnePlus 13 · Best camera system: Galaxy S25 Ultra · Best ecosystem: iPhone 16 Pro Max',
  },
  {
    key: 'laptops', label: 'Laptops',
    items: ['MacBook Pro 16" M4 Pro', 'ROG Strix G18', 'ThinkPad X1 Carbon'],
    rows: [
      { feature: 'Best For', values: ['Creators & Pros', 'Gaming & Streaming', 'Business & Travel'] },
      { feature: 'Processor', values: ['Apple M4 Pro', 'Core i9 14th Gen', 'Core Ultra 7 155H'] },
      { feature: 'Graphics', values: ['20-Core GPU', 'RTX 4070 8GB', 'Intel Arc'] },
      { feature: 'Memory / Storage', values: ['24GB / 1TB', '32GB / 1TB', '32GB / 1TB'] },
      { feature: 'Weight', values: ['2.14 kg', '3.00 kg', '1.12 kg'] },
      { feature: 'Price', values: ['₹2,49,900', '₹1,84,990', '₹1,79,990'] },
      { feature: 'No Cost EMI', values: ['✔ 12 months', '✔ 9 months', '✔ 12 months'] },
    ],
    recommendation: 'Best for video editing: MacBook Pro M4 Pro · Best FPS per rupee: ROG Strix G18 · Best portability: ThinkPad X1 Carbon',
  },
  {
    key: 'tvs', label: 'TVs',
    items: ['LG C4 OLED 65"', 'Samsung QN90D 75"', 'Sony BRAVIA 7 55"'],
    rows: [
      { feature: 'Panel', values: ['OLED evo', 'Neo QLED Mini LED', 'QLED Full Array'] },
      { feature: 'Refresh Rate', values: ['144 Hz', '120 Hz', '120 Hz'] },
      { feature: 'Best Room Type', values: ['Dark / Movie room', 'Bright living room', 'Mixed lighting'] },
      { feature: 'Gaming', values: ['4 × HDMI 2.1', '4 × HDMI 2.1', '2 × HDMI 2.1'] },
      { feature: 'Audio', values: ['40W 2.2ch', '60W 4.2.2ch', '30W Acoustic Multi'] },
      { feature: 'Price', values: ['₹2,19,990', '₹2,64,990', '₹1,19,990'] },
      { feature: 'Free Installation', values: ['✔', '✔', '✔'] },
    ],
    recommendation: 'Best picture quality: LG C4 OLED · Best for bright rooms: Samsung QN90D · Best value: Sony BRAVIA 7',
  },
  {
    key: 'appliances', label: 'Appliances',
    items: ['LG 653L Side-by-Side', 'Whirlpool 265L Double Door', 'IFB 8kg Front Load'],
    rows: [
      { feature: 'Type', values: ['Side-by-Side Fridge', 'Double Door Fridge', 'Front Load Washer'] },
      { feature: 'Capacity', values: ['653 L', '265 L', '8 kg'] },
      { feature: 'Energy Rating', values: ['5 Star', '3 Star', '5 Star'] },
      { feature: 'Key Tech', values: ['Linear Inverter', 'IntelliSense Inverter', 'AI Powered Wash'] },
      { feature: 'Warranty', values: ['1 Yr + 10 Yr Compressor', '1 Yr + 10 Yr Compressor', '4 Yr Comprehensive'] },
      { feature: 'Price', values: ['₹89,990', '₹28,990', '₹42,990'] },
      { feature: 'Free Installation', values: ['✔', '✔', '✔'] },
    ],
    recommendation: 'Best for large families: LG 653L · Best budget fridge: Whirlpool 265L · Best washer: IFB 8kg Front Load',
  },
];

/* -------------------------------------------------------------- GALLERY */

export const gallery = [
  { title: 'Store Front', desc: '12,000 sq ft flagship showroom on Ring Road', emoji: '🏬', tone: 'from-blue-600 to-indigo-800' },
  { title: 'Electronics Section', desc: 'Mobiles, laptops and cameras hands-on zone', emoji: '📱', tone: 'from-violet-600 to-purple-800' },
  { title: 'Appliance Zone', desc: 'Live demo fridges, washers and ACs', emoji: '🧊', tone: 'from-cyan-600 to-blue-800' },
  { title: 'TV Experience Area', desc: 'Dark room 4K, QLED and OLED wall', emoji: '📺', tone: 'from-slate-700 to-slate-900' },
  { title: 'Customer Service Desk', desc: 'Billing, EMI, warranty and service in one place', emoji: '🧾', tone: 'from-emerald-600 to-teal-800' },
  { title: 'Brand Experience Centers', desc: 'Dedicated Apple, Samsung and Sony corners', emoji: '🏆', tone: 'from-orange-500 to-amber-700' },
];

/* ------------------------------------------------------------ TESTIMONIALS */

export const testimonials = [
  { name: 'Rohit Ranjan', location: 'Patna, Bihar', product: 'LG C4 OLED 65" TV', rating: 5, initials: 'RR', text: 'Compared four TVs in their demo room and the staff explained every difference honestly. Delivered and wall-mounted the same evening. Best price in the city.' },
  { name: 'Anita Sharma', location: 'Danapur, Bihar', product: 'IFB 8kg Front Load Washer', rating: 5, initials: 'AS', text: 'Booked over WhatsApp, got the invoice on the same chat and installation was done next morning. No Cost EMI made it very affordable for us.' },
  { name: 'Mohd. Faizan', location: 'Kankarbagh, Patna', product: 'ASUS ROG Strix G18', rating: 5, initials: 'MF', text: 'They actually let me benchmark the laptop in store before buying. Genuine sealed piece, full warranty registered, and a free gaming mouse thrown in.' },
  { name: 'Priya Kumari', location: 'Boring Road, Patna', product: 'Voltas 1.5T Inverter AC', rating: 4, initials: 'PK', text: 'Ordered in peak summer and still got installation within 24 hours. The technician explained the settings patiently. Very professional service.' },
  { name: 'Sanjay Verma', location: 'Rajendra Nagar, Patna', product: 'Samsung Galaxy S25 Ultra', rating: 5, initials: 'SV', text: 'Got a better exchange value than any online site plus instant bank cashback. Data transfer from my old phone was done free at the counter.' },
  { name: 'Neha Gupta', location: 'Bailey Road, Patna', product: 'Bosch 12 Place Dishwasher', rating: 5, initials: 'NG', text: 'They demonstrated the dishwasher with Indian utensils before I bought it. That confidence is why I keep coming back to this store.' },
];

/* --------------------------------------------------------------- SERVICE */

export const services = [
  { title: 'Home Delivery', desc: 'Free same-day delivery within city limits on orders above ₹4,999.', emoji: '🚚' },
  { title: 'Installation Support', desc: 'Brand-certified engineers install ACs, TVs, washers and purifiers.', emoji: '🔧' },
  { title: 'Setup Assistance', desc: 'Free data transfer, account setup and smart-home pairing at home.', emoji: '⚙️' },
  { title: 'Warranty Registration', desc: 'We register your warranty with the brand at the time of billing.', emoji: '📝' },
  { title: 'Product Demonstration', desc: 'Live in-store and at-home demos before and after purchase.', emoji: '🎬' },
  { title: 'After-Sales Support', desc: 'Single-window service desk with escalation to brand service centres.', emoji: '☎️' },
];

/* ------------------------------------------------------------------ BLOG */

export const blogPosts = [
  { title: 'OLED vs QLED vs Mini LED: Which TV Should You Buy in 2026?', category: 'Buying Guides', read: '8 min read', date: 'Aug 2, 2026', emoji: '📺', tone: 'from-violet-600 to-purple-800' },
  { title: 'Inverter AC Buying Guide: Tonnage, ISEER and Real Electricity Bills', category: 'Buying Guides', read: '6 min read', date: 'Jul 28, 2026', emoji: '❄️', tone: 'from-sky-500 to-blue-700' },
  { title: 'iPhone 16 Pro Max vs Galaxy S25 Ultra: 30 Days With Both', category: 'Product Comparisons', read: '11 min read', date: 'Jul 21, 2026', emoji: '📱', tone: 'from-indigo-600 to-blue-800' },
  { title: '10 Smart Home Upgrades Under ₹10,000 That Actually Matter', category: 'Smart Home Tips', read: '7 min read', date: 'Jul 14, 2026', emoji: '🏠', tone: 'from-emerald-500 to-teal-700' },
  { title: 'Laptop RAM & SSD in 2026: How Much Do You Really Need?', category: 'Technology Trends', read: '5 min read', date: 'Jul 6, 2026', emoji: '💻', tone: 'from-slate-700 to-slate-900' },
  { title: 'Festive Season Deals: How To Actually Save ₹20,000+', category: 'Best Electronics Deals', read: '9 min read', date: 'Jun 30, 2026', emoji: '🔥', tone: 'from-orange-500 to-red-700' },
];

/* ------------------------------------------------------------------- FAQ */

export const faqs = [
  { q: 'Do you offer EMI?', a: 'Yes. We offer No Cost EMI on 3, 6, 9 and 12 month tenures across 20+ banks including HDFC, ICICI, SBI Card, Axis and Kotak, plus cardless finance from Bajaj Finserv and HDB Financial. Instant paperless approval takes under 10 minutes with Aadhaar and PAN.' },
  { q: 'Do you provide home delivery?', a: 'Yes. Same-day delivery within city limits on orders placed before 5 PM, and next-day delivery across the district. Delivery is free on orders above ₹4,999. Large appliances are delivered with an installation slot of your choice.' },
  { q: 'Are products covered under warranty?', a: 'Every product we sell is 100% genuine, brand-authorized stock with the full manufacturer warranty. We register the warranty for you at billing and hand over the original invoice, which is all you need for any service claim.' },
  { q: 'Can I order through WhatsApp?', a: 'Absolutely. Send us a message on WhatsApp with the product you want. Our team shares live stock, current pricing, EMI options and photos, then confirms the order and delivery slot on the same chat.' },
  { q: 'Do you provide installation services?', a: 'Yes. Brand-certified engineers handle installation for ACs, televisions, washing machines, water purifiers, dishwashers and smart home devices — usually within 24 hours of delivery.' },
  { q: 'Are you an authorized retailer?', a: 'Yes. We are an authorized multi-brand retail partner for Apple, Samsung, LG, Sony, Dell, HP, Lenovo, Whirlpool, IFB, Voltas, Godrej, Panasonic and 90+ other brands, with brand experience corners inside the showroom.' },
  { q: 'Do you accept exchange of old products?', a: 'Yes. We offer instant exchange valuation on smartphones, laptops, televisions, refrigerators, washing machines and ACs. Bring the device to the store or share photos on WhatsApp for an on-the-spot quote.' },
  { q: 'What are your store timings?', a: 'The showroom is open all seven days from 10:00 AM to 9:30 PM, including most public holidays. Our WhatsApp desk responds from 9:00 AM to 10:00 PM.' },
];

/* ------------------------------------------------------- BEFORE / AFTER */

export const beforeAfter = {
  before: [
    'Limited product visibility beyond the shop shutter',
    'Complete dependence on walk-in customers',
    'Missed online inquiries every single day',
    'Hard to showcase offers and new arrivals',
    'Low product discovery — customers never see your full range',
    'No way to compete with online marketplaces',
  ],
  after: [
    'Showcase your full inventory 24/7, even when the store is closed',
    'Promote daily deals and festive offers instantly',
    'Generate WhatsApp orders directly from every product',
    'Increase footfall — customers arrive already decided',
    'Build customer trust with reviews, warranty and service info',
    'Boost product sales across every category you stock',
  ],
};
