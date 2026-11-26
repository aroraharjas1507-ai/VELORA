export const products = [
  // ==================== FASHION (7 products) ====================
  {
    id: 'fsh-01',
    name: 'Washed French Linen Camp Collar Shirt',
    slug: 'washed-french-linen-camp-collar-shirt',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Shirts',
    description: 'Crafted from 100% Normandy flax linen with a vintage garment wash. Features a relaxed camp collar, genuine mother-of-pearl buttons, and breathable airy drape suited for balmy afternoons.',
    details: [
      '100% Certified French Normandy flax linen',
      'Pre-washed for immediate softness and minimal shrinkage',
      'Relaxed boxy silhouette with side vents',
      'Carved mother-of-pearl buttons'
    ],
    price: 2899,
    originalPrice: 3899,
    rating: 4.8,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 14,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Material': '100% French Linen (160 GSM)',
      'Fit': 'Relaxed Fit',
      'Collar': 'Camp / Cuban Collar',
      'Care': 'Machine wash cold delicate, hang dry in shade'
    },
    tags: ['Linen', 'Summer', 'Relaxed', 'Bestseller']
  },
  {
    id: 'fsh-02',
    name: 'Heavyweight Supima Cotton Minimal Tee',
    slug: 'heavyweight-supima-cotton-minimal-tee',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'T-Shirts',
    description: 'An architectural everyday t-shirt knitted from extra-long staple Supima cotton. Cut with clean drop shoulders, a dense ribbed collar that will never bacon, and a substantial 240 GSM weight.',
    details: [
      '100% American Supima long-staple cotton',
      'Dense 240 GSM single jersey knit',
      'Reinforced double-needle topstitched collar',
      'Pre-shrunk fabric for lasting shape'
    ],
    price: 1499,
    originalPrice: 1999,
    rating: 4.9,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 28,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Material': '100% Supima Cotton (240 GSM)',
      'Fit': 'Structured Boxy Fit',
      'Neckline': 'Crewneck with 1.25" rib',
      'Origin': 'Ethically spun in Coimbatore'
    },
    tags: ['Cotton', 'Basics', 'Heavyweight', 'Everyday']
  },
  {
    id: 'fsh-03',
    name: 'Tiered Linen Midi Wrap Dress',
    slug: 'tiered-linen-midi-wrap-dress',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Dresses',
    description: 'Effortless femininity meets organic texture. This tiered midi dress features an adjustable inner wrap tie, flattering V-neckline, gentle gathered tiers, and functional hidden inseam pockets.',
    details: [
      '100% pure organic yarn-dyed linen',
      'Deep functional side-seam pockets',
      'Adjustable internal waist ties for customized fit',
      'French seamed throughout for longevity'
    ],
    price: 3899,
    originalPrice: 5299,
    rating: 4.7,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 8,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Material': '100% Linen',
      'Length': 'Midi (46 inches from shoulder)',
      'Sleeves': 'Elbow-length puff with elastic cuff',
      'Lining': 'Unlined, opaque weave'
    },
    tags: ['Linen', 'Dresses', 'Summer', 'New']
  },
  {
    id: 'fsh-04',
    name: 'Japanese Selvedge Denim Straight Jeans',
    slug: 'japanese-selvedge-denim-straight-jeans',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Jeans',
    description: 'Woven on vintage shuttle looms using 13.5 oz ring-spun cotton. Cut in a classic straight leg with a mid-rise, red selvedge ID at the outseam, and custom antiqued copper shanks.',
    details: [
      '13.5 oz Kurabo Japanese raw-rinse selvedge denim',
      'Classic red ticker selvedge line',
      'Button fly with solid brass shanks',
      'Vegetable-tanned natural leather back patch'
    ],
    price: 4499,
    originalPrice: 5999,
    rating: 4.8,
    reviewCount: 76,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 12,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Denim Weight': '13.5 oz',
      'Rise': 'Mid Rise (11.25")',
      'Leg Opening': '16.5" Straight',
      'Hardware': 'Antique brass rivets'
    },
    tags: ['Denim', 'Selvedge', 'Jeans']
  },
  {
    id: 'fsh-05',
    name: 'Brushed Wool Chore Overshirt Jacket',
    slug: 'brushed-wool-chore-overshirt-jacket',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Jackets',
    description: 'An heirloom outerwear layer made from recycled wool blend with a soft brushed texture. Features three utility patch pockets, interior chest pocket, and horn-effect buttons.',
    details: [
      '65% Recycled Wool, 30% Polyamide, 5% Cashmere',
      'Dense 380 GSM thermal warmth',
      'Three exterior utilitarian patch pockets',
      'Lined sleeves for smooth layering'
    ],
    price: 5299,
    originalPrice: 6999,
    rating: 4.9,
    reviewCount: 94,
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 6,
    featured: true,
    bestseller: false,
    isNew: true,
    specifications: {
      'Material': 'Brushed Wool Blend',
      'Fit': 'Oversized Boxy Chore',
      'Pockets': '4 Pockets total',
      'Care': 'Dry clean only'
    },
    tags: ['Wool', 'Outerwear', 'Layering', 'Warm']
  },
  {
    id: 'fsh-06',
    name: 'Minimalist Low-Top Suede Leather Sneakers',
    slug: 'minimalist-low-top-suede-leather-sneakers',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Sneakers',
    description: 'Clean-lined sneakers handcrafted from Italian calf suede and smooth nappa leather. Built with a stitched Margom rubber cupsole and cushioned memory foam insole for cloud-like comfort.',
    details: [
      'Full grain Italian suede upper',
      'Calfskin leather lining for breathability',
      'Natural vulcanized rubber sole, stitched 360 degrees',
      'Includes waxed cotton tonal laces'
    ],
    price: 4999,
    originalPrice: 6499,
    rating: 4.8,
    reviewCount: 168,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 10,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Upper': 'Italian Calf Suede',
      'Sole': 'Margom Rubber Cupsole',
      'Insole': 'Removable leather-lined OrthoLite',
      'Handmade': 'Handcrafted in Portugal'
    },
    tags: ['Footwear', 'Sneakers', 'Leather', 'Minimal']
  },
  {
    id: 'fsh-07',
    name: 'Organic Cotton Oxford Cloth Button-Down',
    slug: 'organic-cotton-oxford-cloth-button-down',
    category: 'fashion',
    categoryName: 'Fashion',
    subcategory: 'Shirts',
    description: 'The quintessential OCBD shirt woven from 100% GOTS-certified organic cotton. Cut with an unlined button-down collar with a generous roll and a classic box pleat for mobility.',
    details: [
      'Heavyweight 200 GSM organic Oxford weave',
      'Soft 3-inch collar points with natural s-curve roll',
      'Single rounded chest pocket',
      'Single needle tailored construction'
    ],
    price: 2499,
    originalPrice: 3299,
    rating: 4.6,
    reviewCount: 65,
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 18,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Material': '100% Organic Cotton',
      'Weave': 'Traditional Royal Oxford',
      'Fit': 'Tailored Regular',
      'Collar': '3" Button Down Roll'
    },
    tags: ['Oxford', 'Workwear', 'Organic', 'Basics']
  },

  // ==================== BEAUTY (7 products) ====================
  {
    id: 'bty-01',
    name: 'Botanical Barrier Restoration Facial Oil',
    slug: 'botanical-barrier-restoration-facial-oil',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Skincare',
    description: 'A lipid-replenishing elixir blending cold-pressed prickly pear seed, squalane, and blue tansy. Calms redness, strengthens delicate moisture barriers, and leaves a velvet luminous glow without stickiness.',
    details: [
      'Pure cold-pressed squalane & Moroccan prickly pear seed',
      'Soothing blue tansy & chamomile essential oil',
      '100% plant-derived, non-comedogenic formula',
      'Housed in UV-protective frosted amber glass'
    ],
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviewCount: 220,
    images: [
      'https://images.unsplash.com/photo-1608248597359-58d042655074?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 22,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Volume': '30ml / 1.0 fl oz',
      'Skin Type': 'Dry, Sensitive, Compromised',
      'Aroma': 'Subtle herbaceous chamomile & wild honey',
      'Formulation': '100% Waterless Cold-Pressed Oil'
    },
    tags: ['Skincare', 'Clean Beauty', 'Glow', 'Bestseller']
  },
  {
    id: 'bty-02',
    name: 'Santal & Hinoki Artisanal Eau de Parfum',
    slug: 'santal-hinoki-artisanal-eau-de-parfum',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Perfumes',
    description: 'An evocative olfactory portrait of mist-shrouded temple groves. Opening with cardamon and crisp cedar needles, melting into smoky Japanese hinoki wood, creamy Mysore sandalwood, and warm amber resin.',
    details: [
      '22% fragrance concentration (Eau de Parfum)',
      'Natural sandalwood, cardamon, and cypress oils',
      'Unisex, meditative woodsy profile',
      'Custom heavy glass bottle with magnetic zamak cap'
    ],
    price: 3499,
    originalPrice: 4499,
    rating: 4.8,
    reviewCount: 145,
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 11,
    featured: true,
    bestseller: false,
    isNew: true,
    specifications: {
      'Size': '50ml / 1.7 fl oz',
      'Concentration': 'Eau de Parfum (22%)',
      'Top Notes': 'Green Cardamom, Bergamot Peel',
      'Heart Notes': 'Hinoki Cypress, Papyrus',
      'Base Notes': 'Mysore Sandalwood, Cashmere Wood, Golden Amber'
    },
    tags: ['Fragrance', 'Sandalwood', 'Artisanal', 'Luxury']
  },
  {
    id: 'bty-03',
    name: 'Silk Peptide Overnight Moisture Mask',
    slug: 'silk-peptide-overnight-moisture-mask',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Skincare',
    description: 'A deeply quenching gel-cream mask infused with bio-fermented silk peptides, triple molecular hyaluronic acid, and niacinamide. Awaken with plump, rested, and deeply hydrated skin.',
    details: [
      'Triple molecular weight hyaluronic acid',
      'Bio-identical hydrolyzed silk peptides',
      'Formulated without synthetic silicones or parabens',
      'Dermatologically tested for hyper-sensitive skin'
    ],
    price: 1599,
    originalPrice: 2199,
    rating: 4.7,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 19,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Volume': '75ml / 2.5 fl oz',
      'Texture': 'Cushiony sleeping gel',
      'Hero Actives': '5% Niacinamide + 2% Peptides',
      'Packaging': 'Recyclable aluminum tube'
    },
    tags: ['Moisturizer', 'Peptides', 'Hydration']
  },
  {
    id: 'bty-04',
    name: 'Rose Quartz Sculpting Gua Sha & Roller Set',
    slug: 'rose-quartz-sculpting-gua-sha-roller-set',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Beauty Tools',
    description: 'Hand-carved from grade-A natural Madagascar rose quartz stone. Designed according to traditional lymphatic drainage principles to depuff the eye contour, release jaw tension, and enhance facial radiance.',
    details: [
      '100% Authentic solid rose quartz gemstone',
      'Reinforced zinc alloy frame with squeak-free bearings',
      'Includes ergonomic scalloped gua sha stone',
      'Comes with vegan suede protective pouch'
    ],
    price: 1299,
    originalPrice: 1899,
    rating: 4.8,
    reviewCount: 187,
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 35,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Stone': 'Natural Madagascar Rose Quartz',
      'Includes': 'Dual-ended Roller + Comb-edge Gua Sha',
      'Packaging': 'Keepsake embossed linen box',
      'Maintenance': 'Rinse with mild soap & cool water'
    },
    tags: ['Gua Sha', 'Self-Care', 'Tools']
  },
  {
    id: 'bty-05',
    name: 'Amla & Rosemary Scalp Revitalizing Oil',
    slug: 'amla-rosemary-scalp-revitalizing-oil',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Haircare',
    description: 'A nutrient-dense Ayurvedic hair therapy powered by cold-pressed amla fruit extract, wild rosemary leaf oil, and golden bhringraj. Stimulates hair follicles and leaves locks lustrous and nourished.',
    details: [
      'Traditional Ayurvedic slow herb-infusion method',
      'Wild rosemary essential oil for follicular micro-circulation',
      'Lightweight sesame and jojoba carrier oil base',
      'Precision dropper cap for easy scalp application'
    ],
    price: 999,
    originalPrice: 1399,
    rating: 4.9,
    reviewCount: 260,
    images: [
      'https://images.unsplash.com/photo-1608248597359-58d042655074?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 40,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Volume': '100ml / 3.4 fl oz',
      'Key Herbs': 'Amla, Rosemary, Bhringraj, Brahmi',
      'Suitability': 'All hair textures & colored hair',
      'Free from': 'Mineral oil, silicones, synthetic fragrance'
    },
    tags: ['Hair Oil', 'Ayurveda', 'Natural', 'Under 999']
  },
  {
    id: 'bty-06',
    name: 'Mineral Tinted Daily Serum SPF 50',
    slug: 'mineral-tinted-daily-serum-spf-50',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Makeup',
    description: 'A revolutionary featherlight sunscreen serum combining 12% non-nano zinc oxide with sheer adaptive mineral pigment. Shields against UVA/UVB, blue light, and environmental oxidants.',
    details: [
      'Broad spectrum SPF 50 PA++++ protection',
      '100% Non-nano zinc oxide mineral shield',
      'Infused with antioxidant green tea and ectoin',
      'Dewy velvet finish with zero white cast'
    ],
    price: 1499,
    originalPrice: 1999,
    rating: 4.6,
    reviewCount: 110,
    images: [
      'https://images.unsplash.com/photo-1556228722-d0b71f98bc9c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 16,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Volume': '40ml / 1.35 fl oz',
      'SPF Rating': 'SPF 50 PA++++',
      'Finish': 'Hydrating velvet dewy',
      'Reef Safe': 'Yes, 100% reef-friendly'
    },
    tags: ['Sunscreen', 'Makeup', 'SPF 50']
  },
  {
    id: 'bty-07',
    name: 'Handcrafted Sandalwood Wide-Tooth Detangler Comb',
    slug: 'handcrafted-sandalwood-wide-tooth-detangler-comb',
    category: 'beauty',
    categoryName: 'Beauty',
    subcategory: 'Beauty Tools',
    description: 'Carved from fragrant green sandalwood heartwood. Hand-polished seamless teeth glide effortlessly through wet or dry hair without snagging, static, or damaging delicate cuticles.',
    details: [
      'Single-piece solid natural green sandalwood',
      'Naturally scented with relaxing sandalwood essential oils',
      'Anti-static and gentler on wet strands than plastic',
      'Develops a deep emerald patina over time'
    ],
    price: 599,
    originalPrice: 899,
    rating: 4.9,
    reviewCount: 78,
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 25,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Material': '100% Green Sandalwood',
      'Dimensions': '18cm x 5.2cm x 1cm',
      'Tooth Spacing': '5mm Wide Detangling Gap',
      'Included': 'Organic linen pouch'
    },
    tags: ['Haircare', 'Comb', 'Eco-friendly', 'Under 999']
  },

  // ==================== ELECTRONICS (7 products) ====================
  {
    id: 'elec-01',
    name: 'Studio Master Wireless ANC Headphones',
    slug: 'studio-master-wireless-anc-headphones',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Headphones',
    description: 'Engineered for discerning listeners who value acoustic fidelity and serene design. Featuring custom 40mm bio-cellulose dynamic drivers, hybrid active noise cancellation, and supple lambskin memory foam ear cushions.',
    details: [
      'Custom 40mm tuned bio-cellulose diaphragms',
      'Hybrid active noise cancellation with transparency mode',
      'Up to 45 hours playtime on single charge (USB-C quick charge)',
      'Constructed with anodized brushed aluminum and memory foam'
    ],
    price: 11999,
    originalPrice: 15999,
    rating: 4.9,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 9,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Bluetooth': '5.3 with LDAC, AAC, aptX HD',
      'Battery Life': '45h (ANC on) / 60h (ANC off)',
      'Weight': '265g',
      'Warranty': '2 Years Replacement Guarantee'
    },
    tags: ['Audio', 'Headphones', 'ANC', 'Bestseller']
  },
  {
    id: 'elec-02',
    name: 'Walnut & Linen Acoustic Bluetooth Speaker',
    slug: 'walnut-linen-acoustic-bluetooth-speaker',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Speakers',
    description: 'A bespoke home speaker combining mid-century warmth with room-filling spatial acoustic engineering. Enclosed in real American walnut veneer with an acoustic wool-blend grill cloth.',
    details: [
      'Dual 2.5-inch neodymium drivers + passive downward bass radiator',
      'Solid CNC-machined brass rotary volume dial with analog feel',
      'Bluetooth 5.2 + 3.5mm auxiliary & optical input',
      'Built-in 20-hour rechargeable lithium-ion battery'
    ],
    price: 6499,
    originalPrice: 8499,
    rating: 4.8,
    reviewCount: 122,
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 15,
    featured: true,
    bestseller: false,
    isNew: true,
    specifications: {
      'Output Power': '35W RMS Peak 50W',
      'Frequency Response': '45 Hz – 20,000 Hz',
      'Dimensions': '22 x 13 x 9 cm',
      'Cabinet': 'Acoustic-grade MDF with Walnut veneer'
    },
    tags: ['Speaker', 'Wood', 'Home Audio', 'New']
  },
  {
    id: 'elec-03',
    name: 'Horizon Minimal Amoled Smart Watch',
    slug: 'horizon-minimal-amoled-smart-watch',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Smart Watches',
    description: 'Designed for people who want wellness tracking without the distraction of a smartphone on the wrist. Ultra-slim 8.9mm stainless steel case, vibrant 1.4" AMOLED always-on display, and 10-day battery life.',
    details: [
      'Curved 1.4" sapphire crystal AMOLED display (450 PPI)',
      'Continuous heart rate, SpO2, sleep stages & stress monitoring',
      '5 ATM water resistance (safe for open swimming)',
      'Includes interchangeable Italian leather and Milanese mesh straps'
    ],
    price: 8999,
    originalPrice: 12499,
    rating: 4.7,
    reviewCount: 194,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 7,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Case Material': '316L Surgical Stainless Steel',
      'Display': '1.43" AMOLED (466x466 px)',
      'Battery Life': '10-12 Days Normal Usage',
      'Compatibility': 'iOS & Android companion app'
    },
    tags: ['Smartwatch', 'Fitness', 'Minimal', 'Wearable']
  },
  {
    id: 'elec-04',
    name: 'Sandstone MagSafe 3-in-1 Fast Wireless Stand',
    slug: 'sandstone-magsafe-3-in-1-fast-wireless-stand',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Phone Accessories',
    description: 'A sculptural bedside charging sculpture coated in tactile stone-composite resin. Fast-charges your iPhone (15W MagSafe), Apple Watch, and AirPods simultaneously with a single braided cable.',
    details: [
      'Official 15W MagSafe magnetic alignment for iPhones',
      'Dedicated Apple Watch fast charging puck',
      'Weighted 420g anti-slip base with hidden cable channel',
      'Includes 30W GaN wall adapter and braided 1.5m cable'
    ],
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1622445262464-84b1456045b6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 20,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Output': '15W Phone + 5W Watch + 5W Earbuds',
      'Finish': 'Textured Mineral Sandstone',
      'Input': 'USB-C Power Delivery 3.0',
      'Safety': 'FOD (Foreign Object Detection) & Temp control'
    },
    tags: ['Wireless Charger', 'MagSafe', 'Desk']
  },
  {
    id: 'elec-05',
    name: 'Minimal Mechanical Numpad & Volume Knob',
    slug: 'minimal-mechanical-numpad-volume-knob',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Gadgets',
    description: 'Hot-swappable tactile numpad crafted with a solid CNC anodized aluminum block, lubed linear switches, PBT dye-sub keycaps, and a programmable rotary encoder for media or brush size.',
    details: [
      'Gasket mounted construction with PORON dampening foam',
      'Factory-lubed Gateron Pro Yellow smooth linear switches',
      'Customizable aluminum rotary knob with tactile detents',
      'Tri-mode connectivity: Bluetooth 5.0, 2.4Ghz dongle, and USB-C'
    ],
    price: 2999,
    originalPrice: 3999,
    rating: 4.9,
    reviewCount: 72,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 14,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Switches': 'Gateron Pro Yellow (Hot-swappable 5-pin)',
      'Connectivity': 'Bluetooth / 2.4GHz / Wired',
      'Chassis': 'CNC 6063 Aluminum',
      'Battery': '2000 mAh rechargeable'
    },
    tags: ['Keyboard', 'Tech', 'Desk Setup']
  },
  {
    id: 'elec-06',
    name: 'Acoustic Wool Cable Management Pouch',
    slug: 'acoustic-wool-cable-management-pouch',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Phone Accessories',
    description: 'An origami-style tech organizer made from water-repellent felted merino wool and recycled ripstop nylon. Keeps chargers, adapters, SD cards, and pens tangle-free on the go.',
    details: [
      '100% Biodegradable German merino wool felt',
      'Weatherproof YKK AquaGuard zipper with paracord pull',
      'Accordion expansion folds with 8 elastic organizer loops',
      'Self-standing desk organizer design when unzipped'
    ],
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviewCount: 104,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622445262464-84b1456045b6?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 26,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Dimensions': '21 x 12 x 6 cm',
      'Exterior': 'Merino Wool Felt + Recycled Cordura',
      'Capacity': '1.8 Liters',
      'Pockets': '6 Stretch Mesh + 2 Zip Pockets'
    },
    tags: ['Organizer', 'Accessories', 'Travel']
  },
  {
    id: 'elec-07',
    name: 'True Wireless Noise-Cancelling Earbuds',
    slug: 'true-wireless-noise-cancelling-earbuds',
    category: 'electronics',
    categoryName: 'Electronics',
    subcategory: 'Headphones',
    description: 'Featherlight in-ear buds with custom balanced armature drivers for crystal high-frequency clarity and deep musical sub-bass. Features IPX5 sweat resistance and an organic pebble case.',
    details: [
      'Dual hybrid driver architecture (dynamic + balanced armature)',
      'Active Noise Cancellation up to 38dB depth',
      '6 built-in beamforming microphones with wind suppression',
      'Total 32 hours battery with USB-C and wireless charging'
    ],
    price: 5499,
    originalPrice: 7999,
    rating: 4.8,
    reviewCount: 245,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 18,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Waterproof': 'IPX5 Sweat & Rain resistant',
      'Battery': '8h buds + 24h case',
      'Latency': 'Ultra-low 50ms gaming mode',
      'Weight': '4.2g per earbud'
    },
    tags: ['Earbuds', 'TWS', 'ANC', 'Bestseller']
  },

  // ==================== HOME & LIVING (7 products) ====================
  {
    id: 'hom-01',
    name: 'Wabi-Sabi Hand-Thrown Ceramic Table Lamp',
    slug: 'wabi-sabi-hand-thrown-ceramic-table-lamp',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Lighting',
    description: 'A sculptural table luminaire thrown on the potter’s wheel from coarse volcanic stoneware and left unglazed to reveal the raw tactile clay. Paired with a tailored oatmeal linen drum shade.',
    details: [
      'Wheel-thrown volcanic terracotta clay body',
      '100% Belgian natural flax linen shade',
      'Solid brushed brass hardware with dimmer switch',
      'Warm 2700K vintage LED bulb included'
    ],
    price: 3699,
    originalPrice: 4899,
    rating: 4.9,
    reviewCount: 82,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 8,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Dimensions': 'Height 42cm x Diameter 28cm',
      'Base Material': 'Raw Textured Terracotta Clay',
      'Socket': 'Standard E27 with inline turn switch',
      'Cord': '2m Woven houndstooth textile cord'
    },
    tags: ['Lighting', 'Ceramics', 'Handmade', 'Warm Living']
  },
  {
    id: 'hom-02',
    name: 'Wild Amber & Cedarwood Botanical Soy Candle',
    slug: 'wild-amber-cedarwood-botanical-soy-candle',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Candles',
    description: 'Hand-poured in small batches using 100% natural Midwestern soy wax and an untreated crackling FSC-certified wood wick. Features rich top notes of golden amber, smoked cedarwood, and dried sage.',
    details: [
      '100% Natural soy wax free from paraffin and phthalates',
      'FSC-certified crackling hardwood wick',
      'Approximate 65-hour clean soot-free burn time',
      'Reusable matte terracotta ceramic vessel'
    ],
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviewCount: 280,
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 45,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Net Weight': '280g / 9.8 oz',
      'Burn Time': '65+ Hours',
      'Vessel': 'Matte Clay Tumbler (Dishwasher safe post-use)',
      'Fragrance Notes': 'Amber, Cedarwood, Vetiver, Smoked Fig'
    },
    tags: ['Candle', 'Soy Wax', 'Home Decor', 'Under 999']
  },
  {
    id: 'hom-03',
    name: 'Stonewashed Waffle Linen Throw Blanket',
    slug: 'stonewashed-waffle-linen-throw-blanket',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Home Decor',
    description: 'An exceptionally soft honeycombed waffle weave crafted from 100% pre-washed French flax. Breathable in the summer and cozy in winter, adding deep tactile texture across your sofa or bed.',
    details: [
      '100% Pure certified linen in dimensional waffle weave',
      'Stonewashed for lived-in comfort and velvety drape',
      'OEKO-TEX Standard 100 certified non-toxic dyes',
      'Generous 150cm x 200cm coverage'
    ],
    price: 3299,
    originalPrice: 4499,
    rating: 4.9,
    reviewCount: 114,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 16,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Size': '150 x 200 cm (59" x 79")',
      'Weight': '320 GSM Heavy Waffle',
      'Care': 'Machine wash cold gentle, tumble dry low',
      'Color': 'Oatmeal Natural Flax'
    },
    tags: ['Blanket', 'Linen', 'Living Room', 'Cozy']
  },
  {
    id: 'hom-04',
    name: 'Fluted Ceramic Pour-Over Coffee Dripper Set',
    slug: 'fluted-ceramic-pour-over-coffee-dripper-set',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Kitchen Accessories',
    description: 'For deliberate morning brewing rituals. This matching set includes a 60-degree spiral fluted ceramic dripper cone and a heat-resistant borosilicate glass carafe with olive wood lid collar.',
    details: [
      'High-fired dense stoneware dripper with heat retention',
      'Interior spiral ribs for optimal water flow rate',
      '600ml hand-blown borosilicate glass serving jug',
      'Includes pack of 40 unbleached cone filters'
    ],
    price: 1899,
    originalPrice: 2699,
    rating: 4.8,
    reviewCount: 95,
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 22,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Capacity': '600ml / 2-4 Cups',
      'Material': 'High-fired stoneware + Borosilicate glass',
      'Filter Compatibility': 'V60 02 Standard Cone Filters',
      'Dishwasher Safe': 'Yes (except wooden collar)'
    },
    tags: ['Coffee', 'Kitchen', 'Ceramics']
  },
  {
    id: 'hom-05',
    name: 'Embroidered Linen Cushion Cover Set of 2',
    slug: 'embroidered-linen-cushion-cover-set-of-2',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Cushions',
    description: 'Elevate your reading nook with these textural pure linen pillow covers. Feature tonal geometric chain-stitch embroidery on raw oatmeal slub cloth and concealed YKK zipper closure.',
    details: [
      'Set of 2 covers (45cm x 45cm each)',
      '100% heavyweight slubbed European linen',
      'Hand-guided tonal wool yarn embroidery',
      'Concealed zipper closure with reinforced corners'
    ],
    price: 1499,
    originalPrice: 2199,
    rating: 4.7,
    reviewCount: 84,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 18,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Dimensions': '45 x 45 cm (18" x 18")',
      'Quantity': 'Pair of 2 Covers (Inserts sold separately)',
      'Closure': 'Invisible bottom zipper',
      'Material': '100% Slub Linen'
    },
    tags: ['Cushions', 'Home Decor', 'Linen']
  },
  {
    id: 'hom-06',
    name: 'Minimal Brass Incense Burner & Sandalwood Cones',
    slug: 'minimal-brass-incense-burner-sandalwood-cones',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Candles',
    description: 'A weighty circular disc lathed from solid unlacquered brass. Accommodates both Japanese coreless incense sticks and cone incense, catching ash cleanly on its brushed perimeter.',
    details: [
      'Turned from 100% solid unlacquered architectural brass',
      'Includes box of 30 hand-rolled sandalwood cones',
      'Subtle brass patina deepens beautifully with usage',
      'Felt-lined base to protect delicate tabletops'
    ],
    price: 799,
    originalPrice: 1199,
    rating: 4.9,
    reviewCount: 167,
    images: [
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 30,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Weight': '340g solid brass',
      'Diameter': '10 cm x 1.5 cm thick',
      'Incense Included': '30 Natural Sandalwood Cones',
      'Care': 'Polish with brass cleaner or let age naturally'
    },
    tags: ['Incense', 'Brass', 'Home Decor', 'Under 999']
  },
  {
    id: 'hom-07',
    name: 'Cast Iron Dutch Oven with Brass Knob',
    slug: 'cast-iron-dutch-oven-with-brass-knob',
    category: 'home-living',
    categoryName: 'Home & Living',
    subcategory: 'Kitchen Accessories',
    description: 'Enameled heavy cast iron cocotte in satin sage green. Engineered with self-basting spikes on the lid interior to continuously shower braises and sourdough boules with moisture.',
    details: [
      'Heavy cast iron for uniform heat retention and distribution',
      'Smooth non-reactive cream porcelain enamel interior',
      'Solid heat-safe brass lid handle (oven safe to 260°C)',
      'Compatible with induction, gas, and electric cooktops'
    ],
    price: 4999,
    originalPrice: 6999,
    rating: 4.9,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1584990347449-399a9a3f2a87?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 5,
    featured: true,
    bestseller: false,
    isNew: true,
    specifications: {
      'Capacity': '4.5 Liters / 4.75 Quarts',
      'Weight': '4.8 kg',
      'Max Temp': '260°C / 500°F',
      'Finish': 'Satin Sage Green vitreous enamel'
    },
    tags: ['Kitchen', 'Cookware', 'Cast Iron']
  },

  // ==================== ACCESSORIES (7 products) ====================
  {
    id: 'acc-01',
    name: 'Heritage Full-Grain Leather Weekend Tote',
    slug: 'heritage-full-grain-leather-weekend-tote',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Bags',
    description: 'An unstructured everyday carry crafted from vegetable-tanned Italian pull-up leather. Features sturdy double-layer handles with copper saddler rivets and a padded 15-inch laptop pocket.',
    details: [
      'Full-grain vegetable tanned leather that burnishes with wear',
      'Solid copper saddler rivets at all stress points',
      'Heavyweight 12 oz organic cotton duck lining',
      'Internal zippered security pocket + key lanyard'
    ],
    price: 6899,
    originalPrice: 8999,
    rating: 4.9,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 9,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Dimensions': '40cm W x 34cm H x 14cm D',
      'Handle Drop': '25cm (comfortable over coat)',
      'Capacity': '20 Liters',
      'Fits': 'Up to 15-inch MacBook Pro'
    },
    tags: ['Bag', 'Leather', 'Travel', 'Bestseller']
  },
  {
    id: 'acc-02',
    name: 'Solid Brass Minimalist Field Watch',
    slug: 'solid-brass-minimalist-field-watch',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Watches',
    description: 'A timeless 38mm field timepiece with a matte warm bronze case, high-contrast cream dial, Japanese Miyota quartz movement, and an interchangeable Horween Chromexcel leather strap.',
    details: [
      '38mm brushed brass-finished stainless steel case',
      'Scratch-resistant domed sapphire crystal with anti-reflective coat',
      'Precision Japanese Miyota 2035 quartz movement',
      '50m / 5 ATM water resistance'
    ],
    price: 4599,
    originalPrice: 6299,
    rating: 4.8,
    reviewCount: 118,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 14,
    featured: true,
    bestseller: false,
    isNew: false,
    specifications: {
      'Case Diameter': '38mm (Unisex size)',
      'Case Thickness': '8.5mm Ultra-slim',
      'Strap Width': '20mm Quick-release Horween leather',
      'Movement': 'Japanese Miyota Quartz (3-year battery)'
    },
    tags: ['Watch', 'Accessories', 'Minimalist']
  },
  {
    id: 'acc-03',
    name: 'Hand-Hammered 18K Gold Vermeil Cuff',
    slug: 'hand-hammered-18k-gold-vermeil-cuff',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Jewelry',
    description: 'Sculpted by master silversmiths with delicate light-catching hammered facets. Plated with a thick 2.5-micron layer of 18-karat yellow gold over solid 925 sterling silver.',
    details: [
      'Solid 925 Sterling Silver core',
      'Heavy 2.5 micron 18K Gold Vermeil plating',
      'Hand-hammered ripple surface reflects candlelight',
      'Gently malleable to comfortably adjust to any wrist'
    ],
    price: 2699,
    originalPrice: 3599,
    rating: 4.9,
    reviewCount: 89,
    images: [
      'https://images.unsplash.com/photo-1611591475878-838634a539eb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 12,
    featured: false,
    bestseller: true,
    isNew: true,
    specifications: {
      'Width': '6mm Sculptural Cuff',
      'Size': 'Adjustable open cuff (fits 6" to 7.5" wrists)',
      'Hallmark': '925 stamped',
      'Packaging': 'Velvet jewelry box with anti-tarnish pouch'
    },
    tags: ['Jewelry', 'Gold Vermeil', 'Gift']
  },
  {
    id: 'acc-04',
    name: 'Handcrafted Acetate Polarized Sunglasses',
    slug: 'handcrafted-acetate-polarized-sunglasses',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Sunglasses',
    description: 'Curated from custom Italian bio-cellulose acetate with wire-core temple arms. Outfitted with Category 3 polarized lenses providing 100% UVA/UVB protection and crisp color contrast.',
    details: [
      'Mazzucchelli Italian bio-acetate frame',
      '5-barrel riveted stainless steel hinges',
      'Polarized amber green lenses with anti-reflective back-coating',
      'Includes recycled leather protective case & microfiber cloth'
    ],
    price: 3299,
    originalPrice: 4499,
    rating: 4.7,
    reviewCount: 96,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 17,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Frame Width': '142mm',
      'Bridge': '21mm Keyhole bridge',
      'Lens': 'Category 3 Polarized UV400',
      'Colorway': 'Warm Tortoiseshell & Olive'
    },
    tags: ['Eyewear', 'Sunglasses', 'Polarized']
  },
  {
    id: 'acc-05',
    name: 'Slim Vegetable-Tanned Bifold Card Wallet',
    slug: 'slim-vegetable-tanned-bifold-card-wallet',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Wallets',
    description: 'Precision laser-cut and saddle-stitched by hand with waxed thread. Holds 8 cards and folded banknotes while remaining a razor-thin 7mm profile in your front pocket.',
    details: [
      'Pueblo vegetable-tanned cowhide leather from Badalassi Carlo',
      'Hand-burnished beeswax edges',
      'RFID blocking internal shield in center compartment',
      'Quick-access exterior thumb-slide card slot'
    ],
    price: 1399,
    originalPrice: 1999,
    rating: 4.8,
    reviewCount: 172,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 24,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Capacity': '6-10 Cards + Folded cash',
      'Dimensions': '10.2cm x 7.4cm x 0.7cm',
      'Leather': 'Pueblo Badalassi Carlo (Italy)',
      'Security': 'Built-in RFID blocker'
    },
    tags: ['Wallet', 'Leather', 'EDC', 'Accessories']
  },
  {
    id: 'acc-06',
    name: 'Cashmere-Modal Oversized Lightweight Scarf',
    slug: 'cashmere-modal-oversized-lightweight-scarf',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Bags',
    description: 'An airy gauze weave blending 30% Mongolian cashmere with 70% breathable Lenzing Modal. Finished with delicate hand-frayed eyelash fringes in a versatile stone heather shade.',
    details: [
      '30% Grade-A Mongolian Cashmere, 70% Lenzing Modal',
      'Cloud-soft weightless warmth for travel and transitioning seasons',
      'Hand-frayed eyelash fringe borders',
      'Generous 200cm x 90cm wrap size'
    ],
    price: 2199,
    originalPrice: 2999,
    rating: 4.8,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 15,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Dimensions': '200 x 90 cm',
      'Material': '30% Cashmere, 70% Modal',
      'Weight': '110g gossamer light',
      'Care': 'Gentle hand wash cold or dry clean'
    },
    tags: ['Scarf', 'Cashmere', 'Warmth']
  },
  {
    id: 'acc-07',
    name: 'Minimal Solid Silver Chain Necklace',
    slug: 'minimal-solid-silver-chain-necklace',
    category: 'accessories',
    categoryName: 'Accessories',
    subcategory: 'Jewelry',
    description: 'A discreet 1.8mm curb link chain diamond-cut in Arezzo, Italy from recycled 925 sterling silver with a lobster clasp closure. Subtle and timeless when worn solo or layered.',
    details: [
      '100% Recycled 925 Sterling Silver',
      'Rhodium plated for tarnish resistance and bright white luster',
      'Custom low-profile engraved lobster clasp',
      'Hypoallergenic and nickel-safe'
    ],
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviewCount: 103,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 20,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Chain Width': '1.8mm Diamond Cut Curb',
      'Chain Length': '50cm (20 inches) with 5cm extender',
      'Metal': 'Solid 925 Sterling Silver',
      'Origin': 'Arezzo, Italy'
    },
    tags: ['Jewelry', 'Silver', 'Minimal']
  },

  // ==================== STATIONERY (7 products) ====================
  {
    id: 'stn-01',
    name: 'Heirloom Linen Hardcover Daily Planner',
    slug: 'heirloom-linen-hardcover-daily-planner',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Planners',
    description: 'An undated intentional planner bound in Japanese book cloth linen with gold foil typography. Features lay-flat smyth-sewn binding and 120 GSM fountain pen-friendly bamboo paper.',
    details: [
      'Japanese natural book-cloth linen hard cover with ribbon marker',
      '120 GSM unbleached bamboo wood-free paper (zero bleed)',
      'Undated format: 52 weekly spreads + 12 monthly overviews',
      'Includes expandable back pocket and elastic closure band'
    ],
    price: 1499,
    originalPrice: 1999,
    rating: 4.9,
    reviewCount: 215,
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 22,
    featured: true,
    bestseller: true,
    isNew: false,
    specifications: {
      'Size': 'A5 (148 x 210 mm)',
      'Pages': '224 Smyth-sewn lay-flat pages',
      'Paper': '120 GSM Acid-Free Bamboo Paper',
      'Cover': 'Natural Japanese Linen Cloth'
    },
    tags: ['Planner', 'Stationery', 'Journal', 'Bestseller']
  },
  {
    id: 'stn-02',
    name: 'Solid Brass Hexagonal Rollerball Pen',
    slug: 'solid-brass-hexagonal-rollerball-pen',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Pens',
    description: 'Machined from a single hex bar of raw unlacquered brass. Perfectly weighted in the hand with a satisfying screw cap, accepting universal Schmidt ceramic rollerball refills.',
    details: [
      '100% Solid machined unlacquered brass',
      'Hexagonal anti-roll barrel design',
      'Includes pre-installed German Schmidt 0.6mm black refill',
      'Develops an exquisite organic patina unique to your touch'
    ],
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviewCount: 140,
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1585336261026-7f5dd1c8a167?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 16,
    featured: true,
    bestseller: false,
    isNew: true,
    specifications: {
      'Weight': '48g Balanced weight',
      'Refill': 'Standard Schmidt Safety Ceramic 888 Rollerball',
      'Dimensions': '138mm length x 10mm hex diameter',
      'Packaging': 'Recycled Kraft gift cylinder'
    },
    tags: ['Pen', 'Brass', 'Stationery', 'Gift']
  },
  {
    id: 'stn-03',
    name: 'Layflat Dot Grid Notebook Set of 3',
    slug: 'layflat-dot-grid-notebook-set-of-3',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Notebooks',
    description: 'A companion trio of softcover notebooks bound with visible copper thread saddle stitching. Ideal for sketches, notes, wireframes, and bullet journaling.',
    details: [
      'Pack of 3 notebooks in Warm Cream, Sage, and Terracotta',
      '100 GSM Swedish Munken cream paper with 5mm subtle dot grid',
      'FSC certified paper stock resistant to ink feathering',
      '64 pages per notebook'
    ],
    price: 799,
    originalPrice: 1099,
    rating: 4.7,
    reviewCount: 189,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 35,
    featured: false,
    bestseller: true,
    isNew: false,
    specifications: {
      'Size': 'B6 Slim (12.5 x 18 cm)',
      'Page Count': '64 pages each (192 pages total)',
      'Grid': 'Subtle 5mm warm gray dots',
      'Binding': 'Copper thread stitch'
    },
    tags: ['Notebook', 'Dot Grid', 'Under 999', 'Bestseller']
  },
  {
    id: 'stn-04',
    name: 'Cast Aluminum Desk Organizer Catchall',
    slug: 'cast-aluminum-desk-organizer-catchall',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Desk Accessories',
    description: 'An architectural desk sculpture sand-cast from recycled aluminum with a sandblasted matte bead finish. Features divided channels for pens, paperclips, earphones, and keys.',
    details: [
      'Sand-cast recycled solid aluminum with tactile pebbled grain',
      '4 carved geometric wells for desk essentials',
      'Cork-padded bottom to protect wooden desktop finishes',
      'Substantial 460g anchor weight'
    ],
    price: 1699,
    originalPrice: 2299,
    rating: 4.8,
    reviewCount: 56,
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 11,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Dimensions': '24cm L x 10cm W x 2.2cm H',
      'Material': '100% Sand-Cast Recycled Aluminum',
      'Finish': 'Matte Bead-blasted natural silver',
      'Weight': '460g'
    },
    tags: ['Desk', 'Organizer', 'Minimalist']
  },
  {
    id: 'stn-05',
    name: 'Artisan Artist Watercolor Palette & Brush Set',
    slug: 'artisan-artist-watercolor-palette-brush-set',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Art Supplies',
    description: 'A curated 18-pan watercolor tin featuring rich honey-bound pigments ground from natural earth minerals, alongside two Kolinsky-grade synthetic round travel brushes.',
    details: [
      '18 Hand-poured half pans made with gum arabic & wildflower honey',
      'Exceptional lightfastness and radiant transparency',
      'Compact enamel tin with integrated fold-out mixing wells',
      'Includes Size 4 and Size 8 travel pocket round brushes'
    ],
    price: 2499,
    originalPrice: 3499,
    rating: 4.9,
    reviewCount: 74,
    images: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 8,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Colors': '18 Mineral Earth & Botanical Pigments',
      'Binder': 'Natural Kordofan Gum Arabic + Raw Honey',
      'Tin Size': '22 x 7 x 2 cm',
      'Brushes': '2 Precision travel synthetic rounds'
    },
    tags: ['Art', 'Watercolor', 'Craft']
  },
  {
    id: 'stn-06',
    name: 'Machined Brass Ruler & Paperweight',
    slug: 'machined-brass-ruler-paperweight',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Desk Accessories',
    description: 'A substantial 15cm drafting ruler milled from solid brass with laser-etched metric and imperial increments. Chamfered along both edges for ink-free ruling.',
    details: [
      'Milled from 3.5mm thick solid brass bar stock',
      'Laser-engraved high-precision metric and imperial markings',
      'Chamfered pen edge prevents ink bleeding onto paper',
      'Doubles as an elegant heavy paperweight'
    ],
    price: 699,
    originalPrice: 999,
    rating: 4.8,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 28,
    featured: false,
    bestseller: false,
    isNew: false,
    specifications: {
      'Length': '15 cm / 6 inches',
      'Thickness': '3.5 mm Heavy gauge',
      'Material': 'Solid Architectural Brass',
      'Weight': '165g'
    },
    tags: ['Brass', 'Desk', 'Ruler', 'Under 999']
  },
  {
    id: 'stn-07',
    name: 'Woven Cotton Desk Mat & Mouse Pad (XL)',
    slug: 'woven-cotton-desk-mat-mouse-pad-xl',
    category: 'stationery',
    categoryName: 'Stationery',
    subcategory: 'Desk Accessories',
    description: 'An oversized desk pad woven with organic cotton canvas top and bonded to a textured natural tree rubber base. Softens keyboard acoustics and cushions wrists through long work sessions.',
    details: [
      'High-density water-resistant organic cotton twill surface',
      'Anti-slip natural rubber base made from sustainable latex',
      'Precision stitched anti-fray border',
      'Wipes clean easily with damp cloth'
    ],
    price: 1599,
    originalPrice: 2199,
    rating: 4.8,
    reviewCount: 130,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 20,
    featured: false,
    bestseller: false,
    isNew: true,
    specifications: {
      'Dimensions': '90cm x 40cm x 0.4cm (XL Size)',
      'Surface': 'Water-repellent woven cotton twill',
      'Base': 'Natural tree rubber',
      'Color': 'Warm Oatmeal Heather'
    },
    tags: ['Desk Mat', 'Workspace', 'Minimal']
  }
];

export default products;
