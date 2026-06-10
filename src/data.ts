import { Product } from './types';

export const products: Product[] = [
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    tagline: 'Titanium. So strong. So light. So Pro.',
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    price: 1199,
    img: '/src/assets/images/iphone_hero_1781115540896.png',
    category: 'iphone',
    colors: [
      { name: 'Natural Titanium', hex: '#a6a19a' },
      { name: 'Blue Titanium', hex: '#2f4452' },
      { name: 'White Titanium', hex: '#f2f1ed' },
      { name: 'Black Titanium', hex: '#3b3c3e' }
    ],
    specs: [
      { label: 'Chip', value: 'A17 Pro chip with 6-core GPU' },
      { label: 'Camera', value: 'Pro camera system (48MP Main, Ultra Wide, and 5x Telephoto)' },
      { label: 'Battery', value: 'Up to 29 hours video playback' },
      { label: 'Connector', value: 'USB-C with USB 3 speeds' }
    ],
    highlights: [
      'Aerospace-grade titanium design is incredibly strong and light',
      'The A17 Pro is an entirely new class of iPhone chip that delivers our best graphics performance by far',
      'Choose the perfect titanium color that reflects your style',
      'Customizable Action button is a fast track to your favorite feature'
    ]
  },
  {
    id: 'macbook-pro-16',
    name: 'MacBook Pro 16"',
    tagline: 'Supercharged by M2 Pro and M2 Max',
    description: 'The ultimate pro laptop. With stellar battery life, a breathtaking Liquid Retina XDR display, and all the ports you need.',
    price: 2499,
    img: '/src/assets/images/macbook_pro_1781115557467.png',
    category: 'mac',
    colors: [
      { name: 'Space Black', hex: '#2e3033' },
      { name: 'Silver', hex: '#e3e4e5' }
    ],
    specs: [
      { label: 'Processor', value: 'Apple M2 Pro or M2 Max chip' },
      { label: 'Display', value: '16.2-inch Liquid Retina XDR display' },
      { label: 'Battery Life', value: 'Up to 22 hours of movie playback' },
      { label: 'Memory Support', value: 'Up to 96GB unified memory' }
    ],
    highlights: [
      'Mind-blowing performance from M2 Pro or M2 Max chipsets',
      'Stunning Liquid Retina XDR display features extreme dynamic range and super-fluid ProMotion rates',
      'An array of professional ports: Thunderbolt 4, HDMI, SDXC card slot, and MagSafe 3',
      'Studio-quality three-mic array and six-speaker sound physical system with Spatial Audio'
    ]
  },
  {
    id: 'ipad-pro',
    name: 'iPad Pro',
    tagline: 'Supercharged by M2 chip',
    description: 'Astonishing performance. Incredibly advanced displays. Superfast wireless connectivity. Next-level Apple Pencil capabilities.',
    price: 799,
    img: '/src/assets/images/ipad_pro_1781115572757.png',
    category: 'ipad',
    colors: [
      { name: 'Space Gray', hex: '#5e5e60' },
      { name: 'Silver', hex: '#e3e4e5' }
    ],
    specs: [
      { label: 'Processor', value: 'Apple M2 chip 8-core CPU' },
      { label: 'Display', value: 'Liquid Retina display or Liquid Retina XDR' },
      { label: 'Front Camera', value: '12MP Ultra Wide with Center Stage' },
      { label: 'Wireless', value: 'Wi-Fi 6E and superfast 5G cellular' }
    ],
    highlights: [
      'The M2 chip is the next generation of Apple silicon, with an 8-core CPU and 10-core GPU',
      'Liquid Retina XDR display delivers true-to-life detail with a 1,000,000:1 contrast ratio',
      'iPadOS lets you run desktop-class apps, multi-task with Stage Manager, and write with Apple Pencil',
      'Pro cameras and LiDAR Scanner for depth mapping, immersive AR, and pristine video captures'
    ]
  },
  {
    id: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    tagline: 'Adventure awaits.',
    description: 'The ultimate sports and adventure watch is now even more capable. Featuring the double tap gesture. The brightest screen ever.',
    price: 799,
    img: '/src/assets/images/apple_watch_ultra_1781115588677.png',
    category: 'watch',
    colors: [
      { name: 'Natural Titanium', hex: '#d1d5db' },
      { name: 'Indigo Alpine Loop', hex: '#374151' },
      { name: 'Orange Alpine Loop', hex: '#ea580c' }
    ],
    specs: [
      { label: 'Case Size', value: '49mm titanium case' },
      { label: 'Brightness', value: 'Always-On Retina display, up to 3000 nits' },
      { label: 'Water Resistance', value: 'Water resistant 100m, swimproof & recreational dive' },
      { label: 'Battery Life', value: 'Up to 36 hours of normal use' }
    ],
    highlights: [
      'Thick, corrosion-resistant titanium case with dynamic raised edges to protect the sapphire crystal face',
      'S9 SiP enables a super-bright display, dynamic double tap gesture, and on-device Siri requests',
      'Dual-frequency GPS provides high accuracy for distance, pace and route mapping',
      'Dedicated ocean, trail, and alpine straps configured perfectly for extreme environments'
    ]
  }
];

export const footerLinks = {
  shopLearn: [
    { label: 'Store', href: '#' },
    { label: 'Mac', href: '#' },
    { label: 'iPad', href: '#' },
    { label: 'iPhone', href: '#' },
    { label: 'Watch', href: '#' },
    { label: 'AirPods', href: '#' },
    { label: 'TV & Home', href: '#' },
    { label: 'Accessories', href: '#' }
  ],
  services: [
    { label: 'Apple Music', href: '#' },
    { label: 'Apple TV+', href: '#' },
    { label: 'Apple Fitness+', href: '#' },
    { label: 'Apple Arcade', href: '#' },
    { label: 'iCloud', href: '#' },
    { label: 'Apple One', href: '#' },
    { label: 'Apple Pay', href: '#' },
    { label: 'Apple Card', href: '#' }
  ],
  appleStore: [
    { label: 'Find a Store', href: '#' },
    { label: 'Genius Bar', href: '#' },
    { label: 'Today at Apple', href: '#' },
    { label: 'Apple Camp', href: '#' },
    { label: 'Apple Store App', href: '#' },
    { label: 'Certified Refurbished', href: '#' },
    { label: 'Financing', href: '#' },
    { label: 'Apple Trade In', href: '#' }
  ],
  aboutApple: [
    { label: 'Newsroom', href: '#' },
    { label: 'Apple Leadership', href: '#' },
    { label: 'Career Opportunities', href: '#' },
    { label: 'Investors', href: '#' },
    { label: 'Ethics & Compliance', href: '#' },
    { label: 'Events', href: '#' },
    { label: 'Contact Apple', href: '#' }
  ]
};
