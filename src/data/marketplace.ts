export interface ServiceListing {
  id: string;
  title: string;
  category: 'Services' | 'Tech' | 'Assistance' | 'Cooking' | 'Tutor' | 'Engineer';
  priceLabel: string;
  startingRate: number;
  location: string;
  visits: number;
  isPremiumAd?: boolean;
  providerName: string;
  responseSla: string;
  image: string;
  description: string;
  deliverables: string[];
}

export interface VendorProfile {
  id: string;
  name: string;
  specialty: 'Audio & Tech' | 'Fashion & Footwear' | 'Home & Living' | 'Services & Repairs';
  location: string;
  phone: string;
  registeredDate: string;
  rating: number;
  reviewCount: number;
  responseRate: string;
  bio: string;
  bannerImage: string;
  avatarImage: string;
  productCount: number;
  serviceCount: number;
  profileVisits: number;
  instagram: string;
  xHandle: string;
  gmail: string;
  productIds: string[];
  serviceIds: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Dispatched' | 'Delivered';
export type OrderPaymentFlow = 'Pay on Delivery' | 'Pay Before Delivery / Pickup';
export type OrderFulfillmentMode = 'Doorstep Delivery' | 'Hub Pickup';

export interface SellerOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  itemName: string;
  itemCondition: 'New' | 'Second-Hand';
  quantity: number;
  goodsSubtotal: number;
  deliveryFee: number;
  totalAmount: number;
  paymentFlow: OrderPaymentFlow;
  fulfillmentMode: OrderFulfillmentMode;
  escrowState: 'Collect on Delivery' | 'Awaiting Transfer' | 'In Escrow' | 'Settled';
  status: OrderStatus;
  createdAt: string;
}

export interface SellerTransaction {
  id: string;
  reference: string;
  title: string;
  type: 'Sale' | 'Escrow Release' | 'Withdrawal' | 'Platform Fee';
  amount: number;
  status: 'Completed' | 'Pending';
  date: string;
}

export interface SellerEmployee {
  id: string;
  name: string;
  email: string;
  role: 'Store Manager' | 'Inventory Clerk' | 'Dispatch Coordinator' | 'Accountant';
  permissions: string[];
  status: 'Active' | 'Suspended';
  lastActive: string;
}

export const SERVICES: ServiceListing[] = [
  {
    id: 'srv-customer-service',
    title: 'Customer service',
    category: 'Services',
    priceLabel: 'Contact for price',
    startingRate: 45000,
    location: 'Lagos, Ikeja',
    visits: 16,
    isPremiumAd: true,
    providerName: 'James Store Care Desk',
    responseSla: 'Replies within 30 mins',
    image: '/src/assets/images/service_tech_support_1795486248698.jpg',
    description:
      'Dedicated multi-channel customer support coverage for growing Lagos e-commerce merchants, covering live chat, order dispatch follow-ups, WhatsApp inquiry handling, and post-sale warranty resolution.',
    deliverables: [
      '6-day WhatsApp & phone order desk coverage',
      'Daily return & dispatch tracking updates',
      'Weekly customer satisfaction summary log',
    ],
  },
  {
    id: 'srv-virtual-assistant',
    title: 'Virtual assistant',
    category: 'Tech',
    priceLabel: 'Contact for price',
    startingRate: 35000,
    location: 'Lagos, Ikeja',
    visits: 4,
    isPremiumAd: true,
    providerName: 'Amaka Digital Ops',
    responseSla: 'Replies within 1 hr',
    image: '/src/assets/images/headphones_thumb_lifestyle_1795452536609.jpg',
    description:
      'Reliable remote executive and storefront administration for Nigerian founders, including inbox triage, catalog listing uploads, vendor invoicing, calendar coordination, and courier booking.',
    deliverables: [
      'Catalog SKU uploads & price audits',
      'Supplier scheduling & invoice tracking',
      'Weekly executive status brief',
    ],
  },
  {
    id: 'srv-express-dispatch',
    title: 'Express courier & payment help',
    category: 'Services',
    priceLabel: 'Contact for price',
    startingRate: 3500,
    location: 'Lagos, Ikeja',
    visits: 162,
    isPremiumAd: true,
    providerName: 'EazeDispatch Ikeja Fleet',
    responseSla: '2–4 hr pickup',
    image: '/src/assets/images/service_delivery_logistics_1795486249157.jpg',
    description:
      'End-to-end seller-to-buyer delivery across Lagos Mainland and Island with verified Pay-on-Delivery confirmation so buyers inspect packages before funds settle to the merchant.',
    deliverables: [
      'Insured Ikeja, VI, Lekki & Surulere dispatch',
      'Live rider phone & arrival verification',
      'Instant merchant payout upon buyer sign-off',
    ],
  },
  {
    id: 'srv-office-assistant',
    title: 'Office assistant',
    category: 'Assistance',
    priceLabel: 'Contact for price',
    startingRate: 50000,
    location: 'Lagos, Ikeja',
    visits: 14,
    isPremiumAd: true,
    providerName: 'Allen Workspace Staffing',
    responseSla: 'Same-day match',
    image: '/src/assets/images/team_member_one_1795486250632.jpg',
    description:
      'Vetted front-desk and showroom operations support for Ikeja and Victoria Island retail studios, handling walk-in pickups, inventory checks, and daily receipt reconciliation.',
    deliverables: [
      'Walk-in customer pickup coordination',
      'Stockroom shelf count & restock alerts',
      'Daily POS & cash reconciliation',
    ],
  },
  {
    id: 'srv-private-chef',
    title: 'Chef',
    category: 'Cooking',
    priceLabel: 'Contact for price',
    startingRate: 65000,
    location: 'Lagos, Ikeja',
    visits: 22,
    isPremiumAd: true,
    providerName: 'Aduke Kitchen Studio',
    responseSla: 'Replies within 2 hrs',
    image: '/src/assets/images/service_culinary_chef_1795486249738.jpg',
    description:
      'Private culinary prep and boutique event catering across Lagos featuring contemporary Nigerian grill, plated continental courses, and weekly family meal prep boxes.',
    deliverables: [
      'Custom menu & dietary planning',
      'Fresh market ingredient sourcing',
      'On-site plating or sealed meal-prep delivery',
    ],
  },
  {
    id: 'srv-science-tutor',
    title: 'Science tutor',
    category: 'Tutor',
    priceLabel: 'Contact for price',
    startingRate: 25000,
    location: 'Lagos, Ikeja',
    visits: 34,
    isPremiumAd: true,
    providerName: 'Ikeja STEM Mentors',
    responseSla: 'Replies within 1 hr',
    image: '/src/assets/images/team_member_two_1795486250312.jpg',
    description:
      'Structured one-on-one Physics, Chemistry, and Further Mathematics coaching for WAEC, IGCSE, and JAMB candidates, available in-person in Ikeja or via interactive online sessions.',
    deliverables: [
      'Diagnostic baseline assessment',
      'Weekly past-question timed drills',
      'Monthly parent progress scorecard',
    ],
  },
  {
    id: 'srv-interior-painting',
    title: 'Painting & store refresh',
    category: 'Services',
    priceLabel: 'Contact for price',
    startingRate: 80000,
    location: 'Lagos, Ikeja',
    visits: 78,
    isPremiumAd: true,
    providerName: 'James Store Craft Crew',
    responseSla: 'Site quote in 24 hrs',
    image: '/src/assets/images/vendor_storefront_banner_1795486249885.jpg',
    description:
      'Clean matte-finish interior wall painting, boutique display wall refinishing, and damp-seal prep for apartments, offices, and retail showrooms across Lagos.',
    deliverables: [
      'Surface sanding, priming & 2-coat finish',
      'Furniture masking & spotless post-job cleanup',
      'Dulux / Caplux low-odor paint options',
    ],
  },
  {
    id: 'srv-bicycle-repair',
    title: 'Bicycle repair',
    category: 'Services',
    priceLabel: 'Contact for price',
    startingRate: 8500,
    location: 'Lagos, Ikeja',
    visits: 1,
    isPremiumAd: true,
    providerName: 'Mainland Wheelworks',
    responseSla: 'Same-day workshop slot',
    image: '/src/assets/images/service_artisan_repair_1795486249968.jpg',
    description:
      'Precision gear indexing, hydraulic brake bleeding, wheel truing, and puncture repairs for road, commuter, and mountain bikes at our Ikeja workshop or mobile van.',
    deliverables: [
      'Full drivetrain degrease & chain tensioning',
      'Brake pad alignment & safety torque check',
      '30-day mechanical adjustment guarantee',
    ],
  },
  {
    id: 'srv-car-repair',
    title: 'Car repair & diagnostics',
    category: 'Engineer',
    priceLabel: 'Contact for price',
    startingRate: 28000,
    location: 'Lagos, Ikeja',
    visits: 90,
    isPremiumAd: true,
    providerName: 'Allen Precision Auto',
    responseSla: 'Replies within 45 mins',
    image: '/src/assets/images/about_customer_care_1795486250624.jpg',
    description:
      'OBD-II computerized engine diagnostics, AC servicing, brake rotor replacement, and scheduled preventive maintenance for Japanese, German, and Korean vehicles in Lagos.',
    deliverables: [
      'Digital diagnostic fault readout before work',
      'Genuine OEM part sourcing with receipt',
      '60-day service workmanship guarantee',
    ],
  },
];

export const VENDORS: VendorProfile[] = [
  {
    id: 'james-store',
    name: 'James Store',
    specialty: 'Fashion & Footwear',
    location: 'Lagos, Nigeria',
    phone: '08184383828',
    registeredDate: 'Mar 25, 2024',
    rating: 4.9,
    reviewCount: 214,
    responseRate: '99% within 20 mins',
    bio: 'Curated Lagos storefront supplying studio audio gear, solid oak home pieces, comfort footwear, pet care essentials, and verified dispatch services across Ikeja and Victoria Island.',
    bannerImage: '/src/assets/images/vendor_storefront_banner_1795486249885.jpg',
    avatarImage: '/src/assets/images/team_member_two_1795486250312.jpg',
    productCount: 14,
    serviceCount: 6,
    profileVisits: 412,
    instagram: '@jamesstore_ng',
    xHandle: '@jamesstore_ng',
    gmail: 'hello@jamesstore.ng',
    productIds: [
      'studio-pro-headphones',
      'preowned-studio-headphones',
      'cognac-leather-tote',
      'tortoise-polarized-sunglasses',
      'nordic-oak-stool',
      'matte-insulated-flask',
      'high-quality-crocs',
      'apex-smartwatch',
      'aether-smart-speaker',
      'breeze-pet-carrier',
      'woven-dog-leash-bowl-set',
      'smart-auto-pet-feeder',
      'orthopedic-dog-sofa-bed',
      'crystalview-rimless-aquarium',
    ],
    serviceIds: [
      'srv-customer-service',
      'srv-express-dispatch',
      'srv-interior-painting',
      'srv-virtual-assistant',
      'srv-office-assistant',
      'srv-bicycle-repair',
    ],
  },
  {
    id: 'eazetrades-audio-hub',
    name: 'Eazetrades Audio Hub',
    specialty: 'Audio & Tech',
    location: 'Ikeja, Lagos',
    phone: '08003293872',
    registeredDate: 'Jan 12, 2024',
    rating: 4.8,
    reviewCount: 168,
    responseRate: '98% within 15 mins',
    bio: 'Authorized Lagos audio and smart wellness hardware partner offering studio headphones, acoustic speakers, smartwatches, recovery tools, and same-day warranty support from Allen Avenue.',
    bannerImage: '/src/assets/images/about_customer_care_1795486250624.jpg',
    avatarImage: '/src/assets/images/team_member_three_1795486251608.jpg',
    productCount: 5,
    serviceCount: 2,
    profileVisits: 289,
    instagram: '@eazetrades_audio',
    xHandle: '@eazeaudio',
    gmail: 'audio@eazetrades.com',
    productIds: [
      'studio-pro-headphones',
      'aether-smart-speaker',
      'apex-smartwatch',
      'pulsepro-massage-gun',
      'aethera-hepa-air-purifier',
    ],
    serviceIds: ['srv-customer-service', 'srv-express-dispatch'],
  },
  {
    id: 'ikeja-footwear-co',
    name: 'Ikeja Footwear Co.',
    specialty: 'Fashion & Footwear',
    location: 'Ikeja, Lagos',
    phone: '08095124410',
    registeredDate: 'Jun 04, 2024',
    rating: 4.7,
    reviewCount: 142,
    responseRate: '96% within 30 mins',
    bio: 'Everyday athletic sneakers, molded footwear, tailored linen menswear, outdoor trail packs, camping tents, and cycling gear dispatched within hours across Lagos.',
    bannerImage: '/src/assets/images/product_colorful_clogs_1795452533961.jpg',
    avatarImage: '/src/assets/images/team_member_one_1795486250632.jpg',
    productCount: 9,
    serviceCount: 2,
    profileVisits: 194,
    instagram: '@ikejafootwear',
    xHandle: '@ikejafootwear',
    gmail: 'orders@ikejafootwear.ng',
    productIds: [
      'aeroknit-running-sneakers',
      'high-quality-crocs',
      'sand-linen-overshirt',
      'forge-expedition-backpack',
      'sahara-dome-camping-tent',
      'protrail-cycling-helmet-goggles',
      'preowned-protrail-cycling-kit',
      'matte-insulated-flask',
      'nordic-oak-stool',
    ],
    serviceIds: ['srv-express-dispatch', 'srv-office-assistant'],
  },
  {
    id: 'lagos-timber-guild',
    name: 'Lagos Timber Guild',
    specialty: 'Home & Living',
    location: 'Victoria Island, Lagos',
    phone: '08034198200',
    registeredDate: 'Feb 18, 2024',
    rating: 4.9,
    reviewCount: 97,
    responseRate: '97% within 40 mins',
    bio: 'Handcrafted kiln-dried solid oak stools, beechwood studio art easels, multi-tier sisal cat towers, and interior retail refresh crews serving Lagos homes and studios.',
    bannerImage: '/src/assets/images/product_wooden_stool_1795452534731.jpg',
    avatarImage: '/src/assets/images/service_artisan_repair_1795486249968.jpg',
    productCount: 5,
    serviceCount: 2,
    profileVisits: 238,
    instagram: '@lagostimber',
    xHandle: '@lagostimber',
    gmail: 'craft@lagostimber.ng',
    productIds: [
      'nordic-oak-stool',
      'preowned-oak-stool',
      'studio-beechwood-easel-kit',
      'boucle-sisal-cat-tower',
      'aether-smart-speaker',
    ],
    serviceIds: ['srv-interior-painting', 'srv-bicycle-repair'],
  },
  {
    id: 'allen-precision-auto',
    name: 'Allen Precision Auto',
    specialty: 'Services & Repairs',
    location: 'Allen Avenue, Ikeja',
    phone: '08127745901',
    registeredDate: 'Apr 09, 2024',
    rating: 4.8,
    reviewCount: 119,
    responseRate: '99% within 25 mins',
    bio: 'Computerized OBD-II engine diagnostics, cordless cabin vacuums, 4K dashcams, leather seat organizers, tire inflators, and preventive auto maintenance in Ikeja.',
    bannerImage: '/src/assets/images/service_delivery_logistics_1795486249157.jpg',
    avatarImage: '/src/assets/images/service_tech_support_1795486248698.jpg',
    productCount: 7,
    serviceCount: 3,
    profileVisits: 315,
    instagram: '@allenprecision_ng',
    xHandle: '@allenprecision',
    gmail: 'service@allenprecision.ng',
    productIds: [
      'vantrue-4k-dashcam',
      'motocharge-tire-inflator',
      'preowned-tire-inflator',
      'quilted-car-seat-organizer',
      'roadwarrior-obd2-scanner',
      'turbovac-car-vacuum',
      'apex-smartwatch',
    ],
    serviceIds: ['srv-car-repair', 'srv-bicycle-repair', 'srv-express-dispatch'],
  },
  {
    id: 'aduke-kitchen-studio',
    name: 'Aduke Kitchen & Lifestyle',
    specialty: 'Services & Repairs',
    location: 'Wuse II, Abuja & Ikeja',
    phone: '08059216634',
    registeredDate: 'May 19, 2024',
    rating: 4.9,
    reviewCount: 88,
    responseRate: '98% within 30 mins',
    bio: 'Boutique culinary catering, smart HEPA air purifiers, home wellness tech, insulated hydration carry gear, and dedicated operations support for busy professionals.',
    bannerImage: '/src/assets/images/service_culinary_chef_1795486249738.jpg',
    avatarImage: '/src/assets/images/service_culinary_chef_1795486249738.jpg',
    productCount: 7,
    serviceCount: 3,
    profileVisits: 176,
    instagram: '@adukestudio_ng',
    xHandle: '@adukestudio',
    gmail: 'bookings@adukestudio.ng',
    productIds: [
      'cork-yoga-recovery-kit',
      'aethera-hepa-air-purifier',
      'preowned-aethera-purifier',
      'luna-smart-body-scale',
      'pulsepro-massage-gun',
      'matte-insulated-flask',
      'high-quality-crocs',
    ],
    serviceIds: ['srv-private-chef', 'srv-virtual-assistant', 'srv-office-assistant'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Eazetrades escrow gave me peace of mind ordering studio headphones to Abuja. The courier waited while I inspected the seal before confirming payment.',
    author: 'Ngozi Eze',
    role: 'Product Manager',
    company: 'Paystack Merchant Partner',
    avatar: '/src/assets/images/team_member_one_1795486250632.jpg',
  },
  {
    id: 'test-2',
    quote:
      'Moving our Ikeja boutique catalog onto Eazetrades doubled our weekly repeat orders. Customers love transparent shipping windows and genuine warranty terms.',
    author: 'Kolawole Martins',
    role: 'Founder',
    company: 'James Store Lagos',
    avatar: '/src/assets/images/team_member_two_1795486250312.jpg',
  },
  {
    id: 'test-3',
    quote:
      'Booked an Allen Avenue diagnostics specialist and received a full digital fault report in under two hours. Fast, accountable, and zero hidden fees.',
    author: 'Amina Bello',
    role: 'Operations Lead',
    company: 'Verve Logistics NG',
    avatar: '/src/assets/images/team_member_three_1795486251608.jpg',
  },
];

export const ABOUT_FAQS = [
  {
    q: 'How does Eazetrades buyer-to-seller escrow work?',
    a: 'When you place an order, funds are held safely in escrow or collected via our verified dispatch rider only after you physically inspect your package at delivery.',
  },
  {
    q: 'How fast is delivery within Lagos and to other states?',
    a: 'Orders placed before 2:00 PM WAT in Lagos qualify for 2–4 hour express dispatch from Ikeja. Interstate orders reach Abuja, Port Harcourt, and Ibadan within 2–4 business days.',
  },
  {
    q: 'Are all products and service providers verified?',
    a: 'Yes. Every Premium Ad merchant and service studio completes storefront address verification and quality review at our 24 Allen Avenue, Ikeja hub before going live.',
  },
  {
    q: 'What happens if an item arrives damaged or needs warranty support?',
    a: 'All eligible products carry up to a 12-month hardware warranty and a 14-day hassle-free return window handled directly through our Ikeja Care Desk.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Zainab Adeyinka',
    role: 'Head of Product & Design',
    bio: 'Leads buyer discovery, escrow checkout flows, and vendor tooling across Eazetrades.',
    image: '/src/assets/images/team_member_one_1795486250632.jpg',
  },
  {
    id: 'tm-2',
    name: 'Chukwuemeka Obi',
    role: 'Director of Fulfillment & Ops',
    bio: 'Oversees our 2–4 hour Ikeja dispatch network and interstate courier SLAs.',
    image: '/src/assets/images/team_member_two_1795486250312.jpg',
  },
  {
    id: 'tm-3',
    name: 'Funke Adebayo',
    role: 'Vendor Partnerships Lead',
    bio: 'Onboards and verifies independent Lagos & Abuja storefronts before launch.',
    image: '/src/assets/images/team_member_three_1795486251608.jpg',
  },
  {
    id: 'tm-4',
    name: 'Seyi Ogunbiyi',
    role: 'Customer Experience Lead',
    bio: 'Runs our 6-day Allen Avenue resolution desk, warranty swaps, and buyer care.',
    image: '/src/assets/images/service_culinary_chef_1795486249738.jpg',
  },
  {
    id: 'tm-5',
    name: 'Tunde Lawal',
    role: 'Marketplace Engineering Lead',
    bio: 'Architects real-time merchant payouts, inventory sync, and fraud protection.',
    image: '/src/assets/images/service_tech_support_1795486248698.jpg',
  },
];

export const SELLER_INITIAL_ORDERS: SellerOrder[] = [
  {
    id: 'ord-101',
    orderNumber: 'EZ-88421',
    customerName: 'Tunde Adeyemi',
    customerPhone: '0803 442 1190',
    deliveryAddress: '14 Adeola Odeku St, Victoria Island, Lagos',
    itemName: 'Studio Pro ANC Headphones (Verified Pre-Owned)',
    itemCondition: 'Second-Hand',
    quantity: 1,
    goodsSubtotal: 24500,
    deliveryFee: 2500,
    totalAmount: 27000,
    paymentFlow: 'Pay on Delivery',
    fulfillmentMode: 'Doorstep Delivery',
    escrowState: 'Collect on Delivery',
    status: 'Pending',
    createdAt: 'Today, 11:24 AM',
  },
  {
    id: 'ord-102',
    orderNumber: 'EZ-88418',
    customerName: 'Chidinma Okafor',
    customerPhone: '0809 771 5302',
    deliveryAddress: 'Plot 204 Aminu Kano Cres, Wuse II, Abuja',
    itemName: 'Apex Series 7 AMOLED Smartwatch (45mm)',
    itemCondition: 'New',
    quantity: 2,
    goodsSubtotal: 90000,
    deliveryFee: 3500,
    totalAmount: 93500,
    paymentFlow: 'Pay Before Delivery / Pickup',
    fulfillmentMode: 'Doorstep Delivery',
    escrowState: 'In Escrow',
    status: 'Processing',
    createdAt: 'Today, 09:10 AM',
  },
  {
    id: 'ord-103',
    orderNumber: 'EZ-88409',
    customerName: 'Damilola Balogun',
    customerPhone: '0814 290 6618',
    deliveryAddress: '42 Opebi Road, Ikeja, Lagos',
    itemName: 'High Quality Comfort Crocs (Size 9, Lavender)',
    itemCondition: 'New',
    quantity: 2,
    goodsSubtotal: 40000,
    deliveryFee: 2500,
    totalAmount: 42500,
    paymentFlow: 'Pay on Delivery',
    fulfillmentMode: 'Doorstep Delivery',
    escrowState: 'Collect on Delivery',
    status: 'Dispatched',
    createdAt: 'Yesterday, 4:45 PM',
  },
  {
    id: 'ord-104',
    orderNumber: 'EZ-88394',
    customerName: 'Ngozi Eze',
    customerPhone: '0802 918 3340',
    deliveryAddress: 'Pickup: 24 Allen Avenue, Ikeja Inspection Hub',
    itemName: 'Nordic Solid Oak Studio Stool (65cm Studio)',
    itemCondition: 'New',
    quantity: 2,
    goodsSubtotal: 40000,
    deliveryFee: 0,
    totalAmount: 40000,
    paymentFlow: 'Pay Before Delivery / Pickup',
    fulfillmentMode: 'Hub Pickup',
    escrowState: 'Settled',
    status: 'Delivered',
    createdAt: '21 Nov 2026',
  },
  {
    id: 'ord-105',
    orderNumber: 'EZ-88381',
    customerName: 'Babatunde Fashola',
    customerPhone: '0818 602 9104',
    deliveryAddress: '19 Bode Thomas St, Surulere, Lagos',
    itemName: 'Aether 360 Acoustic Smart Speaker',
    itemCondition: 'New',
    quantity: 1,
    goodsSubtotal: 32000,
    deliveryFee: 2500,
    totalAmount: 34500,
    paymentFlow: 'Pay Before Delivery / Pickup',
    fulfillmentMode: 'Doorstep Delivery',
    escrowState: 'Settled',
    status: 'Delivered',
    createdAt: '19 Nov 2026',
  },
];

export const SELLER_INITIAL_TRANSACTIONS: SellerTransaction[] = [
  {
    id: 'tx-1',
    reference: 'PAY-90482',
    title: 'Escrow Release · Order #EZ-88394 (Nordic Oak Stool)',
    type: 'Escrow Release',
    amount: 40000,
    status: 'Completed',
    date: '21 Nov 2026 · 05:12 PM',
  },
  {
    id: 'tx-2',
    reference: 'PAY-90460',
    title: 'Escrow Release · Order #EZ-88381 (Aether Speaker)',
    type: 'Escrow Release',
    amount: 32000,
    status: 'Completed',
    date: '19 Nov 2026 · 02:40 PM',
  },
  {
    id: 'tx-3',
    reference: 'WDR-44109',
    title: 'Bank Payout · GTBank •••• 4821',
    type: 'Withdrawal',
    amount: -185000,
    status: 'Completed',
    date: '18 Nov 2026 · 10:05 AM',
  },
  {
    id: 'tx-4',
    reference: 'FEE-30912',
    title: 'Premium Ad Boost · Ikeja Electronics & Fashion',
    type: 'Platform Fee',
    amount: -12500,
    status: 'Completed',
    date: '15 Nov 2026 · 09:00 AM',
  },
  {
    id: 'tx-5',
    reference: 'SAL-88421',
    title: 'Buyer Escrow Hold · Order #EZ-88418 (2x Apex Watch)',
    type: 'Sale',
    amount: 90000,
    status: 'Pending',
    date: 'Today · 09:10 AM',
  },
];

export const SELLER_INITIAL_EMPLOYEES: SellerEmployee[] = [
  {
    id: 'emp-1',
    name: 'Kolawole Martins',
    email: 'kolawole@jamesstore.ng',
    role: 'Store Manager',
    permissions: ['Upload Listings', 'Manage Orders', 'View Analytics', 'Approve Withdrawals'],
    status: 'Active',
    lastActive: 'Online now',
  },
  {
    id: 'emp-2',
    name: 'Rukayat Sulaimon',
    email: 'inventory@jamesstore.ng',
    role: 'Inventory Clerk',
    permissions: ['Upload Listings', 'Manage Orders'],
    status: 'Active',
    lastActive: '25 mins ago',
  },
  {
    id: 'emp-3',
    name: 'Emeka Nwosu',
    email: 'dispatch@jamesstore.ng',
    role: 'Dispatch Coordinator',
    permissions: ['Manage Orders'],
    status: 'Active',
    lastActive: '2 hrs ago',
  },
  {
    id: 'emp-4',
    name: 'Toluwanimi Adesanya',
    email: 'accounts@jamesstore.ng',
    role: 'Accountant',
    permissions: ['View Analytics', 'Approve Withdrawals'],
    status: 'Active',
    lastActive: 'Yesterday',
  },
];

export const SELLER_ANALYTICS_SERIES = {
  '7d': [
    { label: 'Mon', revenue: 64000, orders: 3, visits: 94 },
    { label: 'Tue', revenue: 88000, orders: 4, visits: 118 },
    { label: 'Wed', revenue: 52000, orders: 2, visits: 87 },
    { label: 'Thu', revenue: 124000, orders: 5, visits: 156 },
    { label: 'Fri', revenue: 146000, orders: 6, visits: 192 },
    { label: 'Sat', revenue: 178000, orders: 7, visits: 224 },
    { label: 'Sun', revenue: 112000, orders: 4, visits: 141 },
  ],
  '30d': [
    { label: 'Wk 1', revenue: 390000, orders: 16, visits: 540 },
    { label: 'Wk 2', revenue: 485000, orders: 21, visits: 690 },
    { label: 'Wk 3', revenue: 612000, orders: 27, visits: 815 },
    { label: 'Wk 4', revenue: 764000, orders: 31, visits: 1012 },
  ],
  '90d': [
    { label: 'Sep', revenue: 1420000, orders: 58, visits: 2140 },
    { label: 'Oct', revenue: 1860000, orders: 74, visits: 2680 },
    { label: 'Nov', revenue: 2251000, orders: 95, visits: 3057 },
  ],
};

