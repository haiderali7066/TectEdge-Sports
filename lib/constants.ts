// Company Information
export const COMPANY = {
  name: 'Tectedge Sports',
  tagline: 'Premium Sports Gloves & Apparel Manufacturing',
  location: 'Sialkot, Pakistan',
  phone: '+92 325 6036838',
  whatsapp: '+923256036838',
  email: 'sports@devntomsolutions.com',
  description: 'Pakistan-based manufacturer specializing in premium fitness gloves, boxing gloves, work gloves, and custom sportswear.',
}

// Navigation
export const NAVIGATION = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Manufacturing', href: '/manufacturing-process' },
  { label: 'Capacity', href: '/production-capacity' },
  { label: 'Clients', href: '/clients' },
  { label: 'Contact', href: '/contact' },
]

// Products
export const PRODUCTS = [
  {
    id: 'fitness-gloves',
    slug: 'fitness-gloves',
    name: 'Fitness Gloves',
    category: 'gloves' as const,
    image: '/images/products/fitness-gloves.jpg',
    shortDescription: 'Premium weightlifting and gym gloves designed for maximum grip and comfort.',
    description: 'Our fitness gloves are engineered for serious gym enthusiasts and weightlifters. Featuring advanced grip technology, breathable materials, and ergonomic padding, they provide superior comfort during extended training sessions.',
    features: [
      'Advanced grip technology for maximum control',
      'Breathable neoprene construction',
      'Ergonomic padding on palm',
      'Adjustable wrist support',
      'Durable stitching for longevity',
      'Available in multiple sizes and colors',
    ],
    materials: ['Premium Neoprene', 'Cotton blend', 'Silicone grip patches', 'Elastic straps'],
    moq: '500 pairs per color/size',
    customization: ['Custom branding', 'Color variations', 'Padding customization', 'Strap design'],
    productionCapacity: '700,000 pairs annually',
  },
  {
    id: 'boxing-gloves',
    slug: 'boxing-gloves',
    name: 'Boxing Gloves',
    category: 'gloves' as const,
    image: '/images/products/boxing-gloves.jpg',
    shortDescription: 'Professional-grade boxing gloves for training and competition.',
    description: 'Built for fighters who demand precision and protection. Our boxing gloves meet international standards with superior shock absorption, balanced weight distribution, and professional-grade leather construction.',
    features: [
      'Professional-grade leather',
      'Superior shock absorption',
      'Balanced weight distribution',
      'Thumb protection system',
      'Adjustable wrist closure',
      'Multi-layer foam padding',
    ],
    materials: ['Premium leather', 'Multi-layer foam', 'Mesh lining', 'Reinforced stitching'],
    moq: '300 pairs per color/size',
    customization: ['Custom colors', 'Logo embroidery', 'Weight specifications', 'Lining options'],
    productionCapacity: '450,000 pairs annually',
  },
  {
    id: 'work-gloves',
    slug: 'work-gloves',
    name: 'Work & Safety Gloves',
    category: 'gloves' as const,
    image: '/images/products/work-gloves.jpg',
    shortDescription: 'Durable industrial work gloves for construction and manufacturing.',
    description: 'Engineered for heavy-duty applications in construction, manufacturing, and industrial settings. Our work gloves combine durability with comfort, providing excellent grip in both dry and wet conditions.',
    features: [
      'Cut-resistant material',
      'Oil and water resistant',
      'Reinforced palm design',
      'Extended wrist coverage',
      'Flexible knuckle protection',
      'Anti-slip grip technology',
    ],
    materials: ['Reinforced leather', 'Cut-resistant fabric', 'Synthetic rubber', 'Cotton backing'],
    moq: '1000 pairs per color/size',
    customization: ['Color options', 'Safety standard certifications', 'Branding options', 'Size range'],
    productionCapacity: '600,000 pairs annually',
  },
  {
    id: 'sports-gloves',
    slug: 'sports-gloves',
    name: 'Sports Gloves',
    category: 'gloves' as const,
    image: '/images/products/sports-gloves.jpg',
    shortDescription: 'Versatile sports gloves for training and athletic performance.',
    description: 'Designed for multiple sports applications including handball, climbing, cycling, and general athletic training. These versatile gloves offer excellent grip and protection without compromising dexterity.',
    features: [
      'Multi-sport design',
      'Lightweight construction',
      'Moisture-wicking materials',
      'Flexible finger design',
      'Reinforced seams',
      'Breathable mesh panels',
    ],
    materials: ['Synthetic leather', 'Mesh fabric', 'Elastic material', 'Silicone accents'],
    moq: '400 pairs per color/size',
    customization: ['Team logos', 'Custom colors', 'Size specifications', 'Material blends'],
    productionCapacity: '500,000 pairs annually',
  },
  {
    id: 'gym-wear',
    slug: 'gym-wear',
    name: 'Gym Wear',
    category: 'apparel' as const,
    image: '/images/products/gym-wear.jpg',
    shortDescription: 'Premium fitness apparel designed for comfort and performance.',
    description: 'Our gym wear collection features moisture-wicking fabrics, ergonomic cuts, and premium finishes. Perfect for gym enthusiasts and fitness professionals.',
    features: [
      'Moisture-wicking technology',
      'Ergonomic fit design',
      'Breathable fabric',
      'Durable stitching',
      'Fade-resistant colors',
      'Comfortable stretch material',
    ],
    materials: ['Polyester blend', 'Spandex', 'Cotton mix', 'Technical fabrics'],
    moq: '500 pieces per size/color',
    customization: ['Custom designs', 'Logo embroidery', 'Color variations', 'Label options'],
    productionCapacity: '3,000,000 pieces annually',
  },
  {
    id: 'hoodies',
    slug: 'hoodies',
    name: 'Hoodies & Tracksuits',
    category: 'apparel' as const,
    image: '/images/products/hoodies.jpg',
    shortDescription: 'Comfortable hoodies and tracksuits for casual and training wear.',
    description: 'Stylish and comfortable hoodies and tracksuits ideal for training, casual wear, and brand merchandise. Available in various weights and styles.',
    features: [
      'Premium fabric quality',
      'Comfortable fit',
      'Durable zippers',
      'Kangaroo pocket option',
      'Adjustable drawstring',
      'Quality seam construction',
    ],
    materials: ['100% cotton', 'Cotton-polyester blend', 'Fleece lining', 'Nylon accents'],
    moq: '300 pieces per size/color',
    customization: ['Custom designs', 'Embroidery', 'Print options', 'Size ranges'],
    productionCapacity: '900,000 pieces annually',
  },
  {
    id: 'tshirts',
    slug: 'tshirts',
    name: 'T-Shirts',
    category: 'apparel' as const,
    image: '/images/products/tshirts.jpg',
    shortDescription: 'High-quality t-shirts for branding and merchandise.',
    description: 'Premium quality t-shirts perfect for brand merchandise, team uniforms, and casual apparel. Available in multiple sizes, colors, and customization options.',
    features: [
      'Premium cotton quality',
      'Pre-shrunk fabric',
      'Double-stitched seams',
      'Comfortable fit',
      'Vibrant colors',
      'Various size range',
    ],
    materials: ['100% cotton', 'Cotton blend', 'Sustainable cotton'],
    moq: '500 pieces per size/color',
    customization: ['Custom printing', 'Embroidery', 'Logo placement', 'Color options'],
    productionCapacity: '3,000,000 pieces annually',
  },
]

// Capabilities
export const CAPABILITIES = [
  {
    id: 'sampling',
    title: 'Prototyping & Sampling',
    description: 'Rapid sample development for design validation and testing before full production.',
    icon: 'Zap',
  },
  {
    id: 'rd',
    title: 'Research & Development',
    description: 'Custom product design and material innovation to meet market demands.',
    icon: 'Lightbulb',
  },
  {
    id: 'production',
    title: 'Mass Production',
    description: 'High-volume manufacturing with strict quality control and on-time delivery.',
    icon: 'Factory',
  },
  {
    id: 'custom',
    title: 'Custom Product Development',
    description: 'No MOQ required for custom designs tailored to your brand specifications.',
    icon: 'Palette',
  },
]

// Manufacturing Process Steps
export const MANUFACTURING_STEPS = [
  {
    step: 1,
    title: 'Inquiry Received',
    description: 'Your request is logged and assigned to our dedicated account manager.',
  },
  {
    step: 2,
    title: 'Requirement Discussion',
    description: 'Detailed consultation to understand specifications, timeline, and requirements.',
  },
  {
    step: 3,
    title: 'Design & Sampling',
    description: 'Our team creates prototypes and samples for your approval and feedback.',
  },
  {
    step: 4,
    title: 'Sample Approval',
    description: 'Revisions and final approval of samples before mass production begins.',
  },
  {
    step: 5,
    title: 'Mass Production',
    description: 'Full-scale manufacturing with real-time quality monitoring and updates.',
  },
  {
    step: 6,
    title: 'Quality Control',
    description: 'Rigorous testing and inspection to meet international quality standards.',
  },
  {
    step: 7,
    title: 'Worldwide Shipping',
    description: 'Fast, reliable shipping via DHL, FedEx, or your preferred carrier.',
  },
]

// Production Capacity
export const PRODUCTION_CAPACITY = {
  gloves: [
    { name: 'Boxing Gloves', capacity: '450,000 pairs' },
    { name: 'Fitness Gloves', capacity: '700,000 pairs' },
    { name: 'Work Gloves', capacity: '600,000 pairs' },
    { name: 'Sports Gloves', capacity: '500,000 pairs' },
  ],
  apparel: [
    { name: 'Sportswear', capacity: '3,000,000 pieces' },
    { name: 'Hoodies & Tracksuits', capacity: '900,000 pieces' },
  ],
}

// Client Logos (placeholder paths)
export const CLIENT_LOGOS = [
  { id: 1, name: 'Brand 1', logo: '/images/clients/client-1.png' },
  { id: 2, name: 'Brand 2', logo: '/images/clients/client-2.png' },
  { id: 3, name: 'Brand 3', logo: '/images/clients/client-3.png' },
  { id: 4, name: 'Brand 4', logo: '/images/clients/client-4.png' },
  { id: 5, name: 'Brand 5', logo: '/images/clients/client-5.png' },
  { id: 6, name: 'Brand 6', logo: '/images/clients/client-6.png' },
]

// Why Choose Us
export const WHY_CHOOSE_US = [
  {
    title: 'Specialized Expertise',
    description: 'Decades of experience in glove manufacturing and sports apparel production.',
  },
  {
    title: 'Quality Assurance',
    description: 'Strict quality control at every stage of production using international standards.',
  },
  {
    title: 'Flexible MOQs',
    description: 'Custom production available with no MOQ for startups and growing brands.',
  },
  {
    title: 'Competitive Pricing',
    description: 'Direct factory pricing without middlemen ensures best value for your investment.',
  },
  {
    title: 'Fast Communication',
    description: 'Dedicated support team providing regular updates and quick response times.',
  },
]
