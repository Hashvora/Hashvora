const JEWELLERY_PRODUCTS = [
  // ================= EARRINGS =================
  {
    id: "EAR-101",
    name: "Royal Padmavati Kundan & Pearl Jhumkas",
    category: "Earrings",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Emerald Green",
    colorsAvailable: ["Emerald Green", "Ruby Red", "Pearl White", "Pastel Pink"],
    price: 1299,
    mrp: 2999,
    discount: 57,
    rating: 4.9,
    reviewsCount: 142,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Opulent handcrafted Kundan Jhumkas embedded with faux emerald stones, high-sheen pearls, and intricate meenakari enameling on the back.",
    specs: {
      baseMetal: "High-Grade Brass Alloy",
      plating: "18K Micro Gold Plated",
      stoneType: "Handset Kundan Glass & Faux Pearls",
      finish: "Skin-Friendly (Lead & Nickel Free)",
      closure: "Push Back with Secure Support Ear Lock"
    },
    sizes: ["Standard"]
  },
  {
    id: "EAR-102",
    name: "Lumière American Diamond Solitaire Drop Danglers",
    category: "Earrings",
    craft: "American Diamond",
    plating: "Rhodium Silver",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Ruby Red", "Royal Blue"],
    price: 999,
    mrp: 2499,
    discount: 60,
    rating: 4.8,
    reviewsCount: 98,
    isBestseller: true,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Dazzling AAA+ Cubic Zirconia drop earrings finished with high-polish rhodium for a breathtaking real diamond radiance.",
    specs: {
      baseMetal: "Sterling Copper Alloy",
      plating: "High Polish Rhodium Plating",
      stoneType: "AAA+ Austrian Cubic Zirconia (CZ)",
      finish: "Anti-Tarnish & Hypoallergenic",
      closure: "Comfort Push Pin"
    },
    sizes: ["Standard"]
  },
  {
    id: "EAR-103",
    name: "Peacock Antique Temple Chandbalis",
    category: "Earrings",
    craft: "Temple",
    plating: "Antique Gold",
    stoneColor: "Ruby Red",
    colorsAvailable: ["Ruby Red", "Emerald Green"],
    price: 1499,
    mrp: 3299,
    discount: 55,
    rating: 4.7,
    reviewsCount: 84,
    isBestseller: false,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80"
    ],
    description: "South Indian temple-style peacock motif Chandbalis with matte antique gold finish and clustered pearl drops.",
    specs: {
      baseMetal: "Jeweller's Brass Alloy",
      plating: "Matte Antique Temple Gold Finish",
      stoneType: "Kemp Stones & Faux Basra Pearls",
      finish: "100% Skin Safe",
      closure: "Screw-back mechanism"
    },
    sizes: ["Standard"]
  },
  {
    id: "EAR-104",
    name: "18K Anti-Tarnish Chunky Oval Hoops",
    category: "Earrings",
    craft: "Anti-Tarnish",
    plating: "Yellow Gold",
    stoneColor: "Champagne",
    colorsAvailable: ["Champagne", "Pearl White"],
    price: 649,
    mrp: 1499,
    discount: 57,
    rating: 4.9,
    reviewsCount: 215,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Waterproof, sweatproof, and perfume-safe 18K micro gold plated chunky hollow oval hoops for chic everyday styling.",
    specs: {
      baseMetal: "316L Surgical Stainless Steel",
      plating: "18K PVD Micro Gold Plated",
      stoneType: "Plain Polished Metal",
      finish: "Waterproof & Sweatproof (Anti-Tarnish)",
      closure: "Snap-Lock Clasp"
    },
    sizes: ["Standard"]
  },

  // ================= BANGLES & KADAS =================
  {
    id: "BAN-201",
    name: "Heritage Openable Kundan & Meena Kada (Pair of 2)",
    category: "Bangles",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Emerald Green",
    colorsAvailable: ["Emerald Green", "Ruby Red", "Pearl White"],
    price: 1899,
    mrp: 4499,
    discount: 58,
    rating: 4.9,
    reviewsCount: 168,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1611591475168-98444e2bfa7c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Royal handcrafted pair of openable kadas with side screw lock, featuring uncut Kundan stones and floral Meenakari work.",
    specs: {
      baseMetal: "Premium Brass Alloy",
      plating: "18K Micro Gold Plated",
      stoneType: "Handcrafted Kundan & Pearl beads",
      finish: "Skin-Friendly (Lead & Nickel Free)",
      closure: "Side Screw Lock (Fits 2.4 to 2.8 sizes easily)"
    },
    sizes: ["2-4", "2-6", "2-8"]
  },
  {
    id: "BAN-202",
    name: "Luxe American Diamond Solitaire Tennis Bracelet",
    category: "Bangles",
    craft: "American Diamond",
    plating: "Rose Gold",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Pastel Pink"],
    price: 1199,
    mrp: 2999,
    discount: 60,
    rating: 4.9,
    reviewsCount: 230,
    isBestseller: true,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611591475168-98444e2bfa7c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Shimmering continuous prong-set AAA+ American Diamond tennis bracelet with double safety foldover lock in rose gold sheen.",
    specs: {
      baseMetal: "High-Grade Copper Alloy",
      plating: "Rose Gold Micron Plated",
      stoneType: "AAA+ Round Cut Cubic Zirconia",
      finish: "Anti-Tarnish & Hypoallergenic",
      closure: "Foldover Box Clasp with Double Safety"
    },
    sizes: ["Adjustable / Standard"]
  },
  {
    id: "BAN-203",
    name: "South Indian Antique Temple Laxmi Kada",
    category: "Bangles",
    craft: "Temple",
    plating: "Antique Gold",
    stoneColor: "Ruby Red",
    colorsAvailable: ["Ruby Red", "Emerald Green"],
    price: 1399,
    mrp: 2999,
    discount: 53,
    rating: 4.8,
    reviewsCount: 74,
    isBestseller: false,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611591475168-98444e2bfa7c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Intricately carved Goddess Laxmi temple motif kada with kemp ruby embellishments and antique matte gold polish.",
    specs: {
      baseMetal: "Jewellery Brass",
      plating: "Matte Antique Temple Polish",
      stoneType: "Synthetic Kemp & Spinel Stones",
      finish: "Skin-Friendly",
      closure: "Openable Spring Clasp"
    },
    sizes: ["2-4", "2-6", "2-8"]
  },
  {
    id: "BAN-204",
    name: "Royal Kundan & Pearl Hathphool (Hand Harness)",
    category: "Bangles",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Pastel Pink", "Mint Green"],
    price: 1099,
    mrp: 2499,
    discount: 56,
    rating: 4.7,
    reviewsCount: 65,
    isBestseller: false,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611591475168-98444e2bfa7c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Bridal hand harness featuring multi-strand seed pearls connected to a Kundan centerpiece and an adjustable ring.",
    specs: {
      baseMetal: "Alloy Brass",
      plating: "18K Micro Gold Finish",
      stoneType: "Kundan & Cluster Pearls",
      finish: "Skin-Safe",
      closure: "Adjustable Extension Chain & Free-size Ring"
    },
    sizes: ["Free Size / Adjustable"]
  },

  // ================= RINGS & SOLITAIRES =================
  {
    id: "RNG-301",
    name: "Marquise Crown American Diamond Solitaire Ring",
    category: "Rings",
    craft: "American Diamond",
    plating: "Rhodium Silver",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Rose Gold", "Royal Blue"],
    price: 699,
    mrp: 1799,
    discount: 61,
    rating: 4.9,
    reviewsCount: 312,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Breathtaking 2.5 Carat look Marquise cut CZ centerpiece surrounded by a halo of micro-pave stones. Comes with an open adjustable band.",
    specs: {
      baseMetal: "Pure 92.5 Silver Tone Brass Alloy",
      plating: "Triple Layer Rhodium Polish",
      stoneType: "Hearts & Arrows AAA+ CZ Stone",
      finish: "Anti-Tarnish & Hypoallergenic",
      closure: "Comfort Fit Adjustable Band (Fits all sizes)"
    },
    sizes: ["Free Size (Adjustable)"]
  },
  {
    id: "RNG-302",
    name: "Grand Floral Meenakari Kundan Cocktail Ring",
    category: "Rings",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Pastel Pink",
    colorsAvailable: ["Pastel Pink", "Emerald Green", "Ruby Red"],
    price: 799,
    mrp: 1999,
    discount: 60,
    rating: 4.8,
    reviewsCount: 154,
    isBestseller: false,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Statement cocktail ring with hand-painted lotus meenakari, uncut Kundan work, and pearl boundary. Free size adjustable.",
    specs: {
      baseMetal: "Artisan Brass",
      plating: "18K Micro Gold Polish",
      stoneType: "Handcrafted Kundan Glass & Faux Pearls",
      finish: "100% Skin Safe",
      closure: "Adjustable Ring Shank"
    },
    sizes: ["Free Size (Adjustable)"]
  },
  {
    id: "RNG-303",
    name: "18K Waterproof Croissant Dome Band Ring",
    category: "Rings",
    craft: "Anti-Tarnish",
    plating: "Yellow Gold",
    stoneColor: "Champagne",
    colorsAvailable: ["Champagne", "Rose Gold"],
    price: 499,
    mrp: 1199,
    discount: 58,
    rating: 4.9,
    reviewsCount: 189,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80"
    ],
    description: "French croissant design dome band in 18K PVD gold plating. 100% waterproof and sweatproof for daily handwashing.",
    specs: {
      baseMetal: "Stainless Steel",
      plating: "18K PVD Micro Gold",
      stoneType: "High Polish Metal",
      finish: "Waterproof (Zero Tarnishing)",
      closure: "Solid Band"
    },
    sizes: ["Size 12", "Size 14", "Size 16"]
  },

  // ================= NOSE RINGS & NATHS =================
  {
    id: "NOS-401",
    name: "Royal Heritage Kundan Bridal Nath with Pearl Chain",
    category: "Nose Rings",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Emerald Green",
    colorsAvailable: ["Emerald Green", "Ruby Red", "Pearl White"],
    price: 649,
    mrp: 1499,
    discount: 57,
    rating: 4.9,
    reviewsCount: 198,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Magnificent bridal nath with Kundan stone cluster, emerald drops, and a delicate multi-pearl chain that hooks into the hair. Clip-on / Non-piercing option available.",
    specs: {
      baseMetal: "Jeweller's Brass Alloy",
      plating: "18K Micro Gold Polish",
      stoneType: "Kundan Glass & Basra Pearl Drops",
      finish: "Skin-Friendly & Smooth Rounded Edges",
      closure: "Clip-on (No Piercing Needed) / Piercing Pin"
    },
    sizes: ["Free Size with Extension Chain"]
  },
  {
    id: "NOS-402",
    name: "Traditional Maharashtrian Brahmani Pearl Nath (Clip-on)",
    category: "Nose Rings",
    craft: "Temple",
    plating: "Antique Gold",
    stoneColor: "Ruby Red",
    colorsAvailable: ["Ruby Red", "Emerald Green"],
    price: 499,
    mrp: 1199,
    discount: 58,
    rating: 4.8,
    reviewsCount: 140,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentic paisley-shaped Maharashtrian Brahmani nath with natural white pearls, ruby stone, and green bead drop. Easy clip-on press fit.",
    specs: {
      baseMetal: "Soft Brass Alloy",
      plating: "Micro Gold Polish",
      stoneType: "Synthetic Ruby & Natural Faux Pearls",
      finish: "Comfort Press Clip",
      closure: "Non-Piercing Clip-On"
    },
    sizes: ["Standard"]
  },
  {
    id: "NOS-403",
    name: "Minimalist 18K Gold CZ Solitaire Nose Pin",
    category: "Nose Rings",
    craft: "American Diamond",
    plating: "Yellow Gold",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Ruby Red"],
    price: 349,
    mrp: 799,
    discount: 56,
    rating: 4.9,
    reviewsCount: 265,
    isBestseller: true,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Tiny and radiant 2mm solitaire CZ nose pin with screw-back and clip-on variants. 100% skin-safe and everyday comfortable.",
    specs: {
      baseMetal: "Surgical Grade Alloy",
      plating: "18K Micro Gold Plated",
      stoneType: "AAA+ Cubic Zirconia",
      finish: "Anti-Allergic & Nickel Free",
      closure: "Available in Piercing Screw / Clip-on"
    },
    sizes: ["Standard (2mm / 3mm)"]
  },

  // ================= NECKLACES & CHOKERS =================
  {
    id: "NEC-501",
    name: "Padmavati Royal Kundan Choker with Jhumka Earrings Set",
    category: "Necklaces",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Emerald Green",
    colorsAvailable: ["Emerald Green", "Ruby Red", "Mint Green", "Pearl White"],
    price: 2499,
    mrp: 5999,
    discount: 58,
    rating: 4.9,
    reviewsCount: 289,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Masterpiece bridal choker set with multi-layer uncut Kundan stones, emerald beads, and matching royal Jhumkas & Maang Tikka. Comes in a luxury velvet box.",
    specs: {
      baseMetal: "High-Purity Copper & Brass Alloy",
      plating: "18K Micro Gold Micron Plated",
      stoneType: "Handcrafted Kundan, Meenakari & Emerald Beads",
      finish: "Skin-Friendly Hypoallergenic",
      closure: "Adjustable Silk Thread Dori (Fits all neck sizes)"
    },
    sizes: ["Free Size (Adjustable Dori)"]
  },
  {
    id: "NEC-502",
    name: "Lumière American Diamond Solitaire Tennis Choker & Studs",
    category: "Necklaces",
    craft: "American Diamond",
    plating: "Rhodium Silver",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Ruby Red", "Royal Blue"],
    price: 1999,
    mrp: 4999,
    discount: 60,
    rating: 4.9,
    reviewsCount: 178,
    isBestseller: true,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Red carpet celebrity style tennis necklace crafted with round and emerald-cut AAA+ cubic zirconia stones in radiant rhodium silver polish.",
    specs: {
      baseMetal: "Sterling Copper Alloy",
      plating: "Triple Layer High Polish Rhodium",
      stoneType: "AAA+ Grade Austrian Cubic Zirconia",
      finish: "Anti-Tarnish & Diamond Radiance",
      closure: "Double Safety Box Clasp"
    },
    sizes: ["16-Inch with 2-inch extension"]
  },
  {
    id: "NEC-503",
    name: "Antique Temple Laxmi Kasu Haram (Long Necklace)",
    category: "Necklaces",
    craft: "Temple",
    plating: "Antique Gold",
    stoneColor: "Ruby Red",
    colorsAvailable: ["Ruby Red", "Emerald Green"],
    price: 2199,
    mrp: 4899,
    discount: 55,
    rating: 4.8,
    reviewsCount: 112,
    isBestseller: false,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "South Indian traditional long Coin (Kasu) Haram necklace adorned with Goddess Laxmi engravings, ruby stones, and matching jhumkas.",
    specs: {
      baseMetal: "Jeweller's Brass",
      plating: "Matte Antique South Indian Gold Polish",
      stoneType: "Kemp Stones & Pearls",
      finish: "100% Skin Safe",
      closure: "Adjustable Gold Polish Chain / Dori"
    },
    sizes: ["24-Inch Long Haram"]
  },

  // ================= MAANG TIKKA & PASSA =================
  {
    id: "TIK-601",
    name: "Chandrika Kundan & Pearl Maang Tikka",
    category: "Maang Tikka",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Pastel Pink", "Mint Green"],
    price: 549,
    mrp: 1299,
    discount: 58,
    rating: 4.8,
    reviewsCount: 126,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Crescent moon Chand motif Kundan Tikka with dangling pearl drops and pearl chain hook for bridal hair styling.",
    specs: {
      baseMetal: "Brass Alloy",
      plating: "18K Micro Gold Polish",
      stoneType: "Handcrafted Kundan Glass & Beads",
      finish: "Skin-Friendly",
      closure: "Hair Pin Hook"
    },
    sizes: ["Standard"]
  },
  {
    id: "TIK-602",
    name: "Mughal Nizami Pearl & Kundan Side Passa (Jhoomar)",
    category: "Maang Tikka",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Emerald Green",
    colorsAvailable: ["Emerald Green", "Ruby Red", "Pearl White"],
    price: 899,
    mrp: 1999,
    discount: 55,
    rating: 4.9,
    reviewsCount: 88,
    isBestseller: false,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Royal Mughal heritage side passa (jhoomar) with cascading pearls, green gemstone drops, and intricate Kundan work.",
    specs: {
      baseMetal: "High Quality Brass",
      plating: "18K Gold Plated",
      stoneType: "Kundan & Cluster Pearls",
      finish: "Skin-Friendly",
      closure: "Hair Clip Hook"
    },
    sizes: ["Standard"]
  },

  // ================= ANKLETS & PAYALS =================
  {
    id: "ANK-701",
    name: "18K Anti-Tarnish Dual Layer CZ Charm Payal (Pair)",
    category: "Anklets",
    craft: "Anti-Tarnish",
    plating: "Rose Gold",
    stoneColor: "Pearl White",
    colorsAvailable: ["Pearl White", "Rose Gold"],
    price: 699,
    mrp: 1599,
    discount: 56,
    rating: 4.9,
    reviewsCount: 164,
    isBestseller: true,
    isNew: false,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Waterproof and sweatproof dual-layered sleek chain payal with sparkling CZ bezel charms in rose gold sheen. Pair of 2.",
    specs: {
      baseMetal: "Stainless Steel",
      plating: "18K PVD Rose Gold Micro Plated",
      stoneType: "Bezel Set Cubic Zirconia",
      finish: "Waterproof & Sweatproof (Anti-Tarnish)",
      closure: "Lobster Clasp with 2-inch extension chain"
    },
    sizes: ["Free Size (Adjustable 9.5 to 11.5 inches)"]
  },
  {
    id: "ANK-702",
    name: "Traditional Kundan & Ghungroo Bridal Payal (Pair)",
    category: "Anklets",
    craft: "Kundan",
    plating: "Yellow Gold",
    stoneColor: "Ruby Red",
    colorsAvailable: ["Ruby Red", "Emerald Green", "Pearl White"],
    price: 999,
    mrp: 2299,
    discount: 57,
    rating: 4.8,
    reviewsCount: 92,
    isBestseller: false,
    isNew: true,
    isCodAvailable: true,
    isFreeShipping: true,
    images: [
      "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted bridal payal with Kundan florals, sweet-sounding musical ghungroos, and 18K micro gold polish. Pair of 2.",
    specs: {
      baseMetal: "Alloy Brass",
      plating: "Micro Gold Polish",
      stoneType: "Kundan & Ghungroo Bells",
      finish: "Skin-Friendly",
      closure: "S-Hook Clasp"
    },
    sizes: ["Standard 10.5 Inches"]
  }
];
