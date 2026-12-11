export interface Article {
  slug: string;
  title: string;
  category:
    | 'Fundamentals'
    | 'Products & Sizing'
    | 'Crop Guides'
    | 'Management & Systems';
  metaDescription: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedSlugs: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'what-is-horticultural-rockwool',
    title: 'What Is Horticultural Rockwool?',
    category: 'Fundamentals',
    metaDescription:
      'Learn what horticultural Rockwool (mineral stone wool) is, how it differs from construction insulation, and why commercial growers use it in soilless agriculture.',
    readingTime: '5 min read',
    image: '/images/products/rockwool-fibre-macro.webp',
    imageAlt: 'Macro photograph of horticultural Rockwool spun mineral stone wool fibres',
    excerpt:
      'An objective introduction to horticultural-grade mineral stone wool, its physical structure, and how it differs completely from building insulation.',
    sections: [
      {
        heading: 'Origin and Mineral Composition',
        paragraphs: [
          'Horticultural Rockwool (also referred to as stone wool or mineral wool growing media) is an engineered soilless substrate produced by melting basaltic rock and chalk at high temperatures and spinning the molten stream into fine mineral fibres. A small amount of binder and a hydrophilic wetting agent are applied during production so the finished blocks and slabs absorb water readily.',
          'Unlike organic substrates such as peat moss or cocopeat, horticultural Rockwool is inorganic and inert. It does not break down biologically during a crop cycle and contains no native fertilizer or plant nutrients.',
        ],
      },
      {
        heading: 'Horticultural Grade vs. Construction Insulation',
        paragraphs: [
          'A frequent misconception among new growers is assuming all mineral wool products are interchangeable. Construction insulation Rockwool is manufactured with hydrophobic oils or water-repellent additives designed to shed moisture inside walls and roofs.',
          'Horticultural-grade Rockwool is formulated specifically to hold nutrient solution within its capillary pore network while retaining interconnected air spaces for root respiration. Never substitute building insulation for plant propagation.',
        ],
      },
      {
        heading: 'Key Agronomic Characteristics',
        paragraphs: [
          'Commercial greenhouses and propagation nurseries value horticultural Rockwool for structural uniformity and predictable irrigation behavior:',
        ],
        bullets: [
          'Consistent block and slab dimensions across automated seeding and gutter layouts',
          'Balanced water retention alongside open air-filled porosity',
          'Inert mineral matrix allowing growers to steer EC and pH via fertigation',
          'Clean handling without soilborne weed seeds or native soil compaction',
          'Non-biodegradable mineral structure requiring responsible end-of-cycle disposal or recycling',
        ],
      },
    ],
    relatedSlugs: ['how-is-rockwool-used-in-hydroponics', 'how-to-prepare-rockwool-before-planting', 'rockwool-vs-cocopeat'],
  },
  {
    slug: 'how-is-rockwool-used-in-hydroponics',
    title: 'How Is Rockwool Used in Hydroponics?',
    category: 'Fundamentals',
    metaDescription:
      'Understand how horticultural Rockwool plugs, cubes, blocks, and slabs fit into NFT, DWC, drip irrigation, Dutch bucket, and greenhouse systems.',
    readingTime: '5 min read',
    image: '/images/systems/rockwool-roots-closeup.webp',
    imageAlt: 'Plant roots emerging from a Rockwool grow block onto a drip-irrigated slab',
    excerpt:
      'How hydroponic farms use different Rockwool formats from seed germination through to full commercial harvest.',
    sections: [
      {
        heading: 'Matching Format to System Architecture',
        paragraphs: [
          'Horticultural Rockwool is not a single one-size-fits-all block. Commercial hydroponics divides production into propagation and finishing stages, matching each system with a suitable substrate volume.',
          'Leafy-green systems such as Nutrient Film Technique (NFT) and Deep Water Culture (DWC) use compact Starter Plugs or Starter Cubes seated inside net pots. Vining greenhouse crops such as tomato, cucumber, and capsicum transition from Starter Plugs/Cubes into wrapped Grow Blocks and finally onto drip-irrigated Grow Slabs.',
        ],
      },
      {
        heading: 'Role as Physical Anchor and Moisture Buffer',
        paragraphs: [
          'In hydroponics, plants still need mechanical support at the stem base and a steady transition zone between air and nutrient solution. Rockwool fibres grip germinating seeds and young roots gently while wicking nutrient solution from drip emitters, ebb-and-flow benches, or shallow NFT films.',
        ],
        bullets: [
          'Starter Plugs & Cubes: germination, seedling trays, net pots, and vertical towers',
          'Grow Blocks: intermediate nursery raising, Dutch buckets, and slab placement',
          'Grow Slabs: full-season fruiting crops and greenhouse cut flowers on drainage gutters',
        ],
      },
    ],
    relatedSlugs: ['what-is-horticultural-rockwool', 'rockwool-in-nft-hydroponic-systems', 'rockwool-in-drip-irrigation-systems'],
  },
  {
    slug: 'rockwool-cubes-for-seed-germination',
    title: 'Rockwool Cubes for Seed Germination',
    category: 'Products & Sizing',
    metaDescription:
      'Step-by-step best practices for germinating vegetable, herb, and flower seeds in horticultural Rockwool starter cubes.',
    readingTime: '4 min read',
    image: '/images/products/product-starter-cubes.webp',
    imageAlt: 'Horticultural Rockwool starter cubes with sprouting seedlings and pre-punched planting holes',
    excerpt:
      'Practical guidelines for pre-wetting, sowing depth, humidity control, and early root emergence in Rockwool starter cubes.',
    sections: [
      {
        heading: 'Preparing Cubes Before Sowing',
        paragraphs: [
          'Dry Rockwool cubes should be conditioned before seeds are dropped into the planting hole. Follow your supplier’s pH conditioning recommendation so the starting root zone is comfortable for germinating radicles.',
          'After soaking, allow excess gravitational water to drain freely. Never squeeze or compress wet Rockwool cubes, as crushing the fibres collapses air pockets needed by emerging roots.',
        ],
      },
      {
        heading: 'Sowing and Early Moisture Management',
        paragraphs: [
          'Place one seed (or cluster for multi-stem herbs) into the central planting hole. Larger seeds such as cucumber or tomato may be lightly covered with coarse horticultural vermiculite to maintain steady surface moisture without blocking oxygen.',
          'Keep trays warm and evenly humid until cotyledons unfold, then gradually increase airflow and light while preventing the cube from drying out completely.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-starter-cubes-and-their-applications', 'how-to-prepare-rockwool-before-planting', 'how-to-select-the-correct-rockwool-size'],
  },
  {
    slug: 'rockwool-starter-cubes-and-their-applications',
    title: 'Rockwool Starter Cubes and Their Applications',
    category: 'Products & Sizing',
    metaDescription:
      'Explore common Rockwool starter cube formats and where each size fits across vegetables, leafy greens, herbs, and commercial nurseries.',
    readingTime: '4 min read',
    image: '/images/products/hero-rockwool-seedlings.webp',
    imageAlt: 'Greenhouse propagation tray filled with Rockwool starter cubes and healthy vegetable seedlings',
    excerpt:
      'How pre-cut Rockwool starter cubes support nurseries, NFT leafy greens, and two-stage greenhouse vegetable propagation.',
    sections: [
      {
        heading: 'Why Growers Choose Pre-Cut Starter Cubes',
        paragraphs: [
          'Pre-cut Rockwool starter cubes combine uniform square dimensions with centered dibble holes. Whether supplied in connected propagation sheets or separated units, consistent geometry speeds up tray loading, misting, and transplanting.',
        ],
      },
      {
        heading: 'Typical Applications by Cube Footprint',
        paragraphs: [
          'Commercial growers commonly categorize starter cubes into three functional tiers depending on nursery bench layout and net-pot size:',
        ],
        bullets: [
          'Compact cubes (e.g., 25 × 25 mm range): high-density lettuce, spinach, mustard greens, and micro-herbs in NFT and vertical towers',
          'Medium propagation cubes (e.g., 36 × 36 mm range): general leafy greens, basil, mint cuttings, and tomato/pepper starter plugs',
          'Large starter cubes (e.g., 50 × 50 mm range): vigorous cucurbits, rooted ornamental cuttings, and direct net-pot or ebb-and-flow placement',
        ],
      },
    ],
    relatedSlugs: ['rockwool-cubes-for-seed-germination', 'rockwool-grow-blocks-explained', 'how-to-select-the-correct-rockwool-size'],
  },
  {
    slug: 'rockwool-grow-blocks-explained',
    title: 'Rockwool Grow Blocks Explained',
    category: 'Products & Sizing',
    metaDescription:
      'How horticultural Rockwool grow blocks bridge nursery propagation and commercial greenhouse slab or Dutch bucket production.',
    readingTime: '5 min read',
    image: '/images/products/product-grow-blocks.webp',
    imageAlt: 'Wrapped horticultural Rockwool grow blocks with a centered transplant hole and established tomato plant',
    excerpt:
      'Understanding transplant holes, side wrapping, air-root pruning, and sizing considerations for Rockwool grow blocks.',
    sections: [
      {
        heading: 'The Role of the Intermediate Grow Block',
        paragraphs: [
          'In commercial fruiting-vegetable greenhouses, moving a tiny 25 mm plug straight onto a large 1000 mm slab wastes heated greenhouse bench space and makes early moisture control difficult. Rockwool Grow Blocks solve this by letting nurseries raise sturdy young plants in compact bench layouts for several weeks.',
          'Each block includes a recessed top cavity sized to match a starter plug or cube so roots knit seamlessly across the interface.',
        ],
      },
      {
        heading: 'Why Side Wrapping Matters',
        paragraphs: [
          'Many commercial grow blocks are wrapped around their four vertical sides with white-over-black polyethylene film. The film limits side evaporation, reflects light away from the root zone, reduces surface algae on the sides, and keeps blocks clean during nursery transport.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-starter-cubes-and-their-applications', 'rockwool-slabs-for-tomato-cultivation', 'how-to-select-the-correct-rockwool-size'],
  },
  {
    slug: 'rockwool-slabs-for-tomato-cultivation',
    title: 'Rockwool Slabs for Tomato Cultivation',
    category: 'Crop Guides',
    metaDescription:
      'Commercial guide to using horticultural Rockwool grow blocks and wrapped slabs for greenhouse tomato and cherry tomato cultivation.',
    readingTime: '6 min read',
    image: '/images/crops/crop-tomato-greenhouse.webp',
    imageAlt: 'Greenhouse tomato plants growing on wrapped Rockwool grow slabs in elevated gutters',
    excerpt:
      'Key workflow steps from slab saturation and drainage slit cutting to block placement and EC steering in tomato greenhouses.',
    sections: [
      {
        heading: 'Two-Stage Propagation to Slab Setup',
        paragraphs: [
          'Commercial tomato and cherry tomato operations typically propagate seedlings in starter plugs or cubes, transfer them into 100 mm grow blocks, and place the blocks onto pre-conditioned white-wrapped Rockwool slabs once strong white roots cover the block base.',
        ],
      },
      {
        heading: 'Slab Saturation and Drainage Slits',
        paragraphs: [
          'Before setting blocks onto slabs, fill the wrapped slab sleeves with conditioned starter nutrient solution through top planting cuts, allow time for uniform wetting per supplier guidance, and cut clean drainage slits at the lowest points along the bottom edge so excess solution drains freely into gutters.',
        ],
        bullets: [
          'Match emitter flow rate uniformly across every block in a greenhouse zone',
          'Monitor daily drain percentage and drain EC vs. feed EC',
          'Keep the slab bottom well drained to protect root oxygenation',
        ],
      },
    ],
    relatedSlugs: ['rockwool-grow-blocks-explained', 'ph-and-ec-management-in-rockwool', 'rockwool-in-drip-irrigation-systems'],
  },
  {
    slug: 'rockwool-for-cucumber-greenhouse-farming',
    title: 'Rockwool for Cucumber Greenhouse Farming',
    category: 'Crop Guides',
    metaDescription:
      'Best practices for propagating and irrigating greenhouse cucumbers using Rockwool starter cubes, grow blocks, and grow slabs.',
    readingTime: '5 min read',
    image: '/images/crops/crop-cucumber-greenhouse.webp',
    imageAlt: 'Commercial greenhouse cucumber vines in horticultural Rockwool blocks and slabs',
    excerpt:
      'Managing rapid root growth, high transpiration demand, and collar dryness in greenhouse cucumber Rockwool setups.',
    sections: [
      {
        heading: 'Fast Nursery Turnover',
        paragraphs: [
          'Greenhouse cucumbers grow much faster than tomatoes or capsicums during early propagation. Transfer starter plugs/cubes promptly into grow blocks and onto slabs before root circling or stem stretching occurs.',
        ],
      },
      {
        heading: 'Protecting Root Oxygenation and Stem Collars',
        paragraphs: [
          'Because cucumbers transpire heavily under warm greenhouse conditions, drip irrigation schedules must supply frequent pulses without leaving the stem base constantly wet. Position drip stakes slightly away from the main stem collar and ensure slab drainage slits remain unobstructed.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-slabs-for-tomato-cultivation', 'rockwool-in-drip-irrigation-systems', 'rockwool-for-capsicum'],
  },
  {
    slug: 'rockwool-for-capsicum',
    title: 'Rockwool for Capsicum',
    category: 'Crop Guides',
    metaDescription:
      'How commercial growers use Rockwool cubes, grow blocks, and slabs for greenhouse capsicum and sweet bell pepper cultivation.',
    readingTime: '5 min read',
    image: '/images/crops/crop-capsicum-greenhouse.webp',
    imageAlt: 'Red and yellow bell peppers growing in greenhouse Rockwool blocks and wrapped slabs',
    excerpt:
      'Practical root-zone, drainage, and spacing considerations for long-season sweet pepper and capsicum production.',
    sections: [
      {
        heading: 'Steady Root Establishment',
        paragraphs: [
          'Capsicum (sweet bell pepper) establishes more slowly than cucumber and demands stable root-zone moisture and temperature during the nursery block phase. Uniform 100 mm grow blocks give multi-stem pepper plants a sturdy foundation before slab placement.',
        ],
      },
      {
        heading: 'Irrigation Discipline',
        paragraphs: [
          'Capsicum roots are sensitive to prolonged waterlogging. Wait for clean root penetration into the slab before shifting to full high-light drip schedules, and monitor drain EC regularly to prevent salt stress that can contribute to blossom-end disorders.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-slabs-for-tomato-cultivation', 'ph-and-ec-management-in-rockwool', 'rockwool-for-commercial-greenhouses'],
  },
  {
    slug: 'rockwool-for-lettuce-hydroponics',
    title: 'Rockwool for Lettuce Hydroponics',
    category: 'Crop Guides',
    metaDescription:
      'Using Rockwool starter plugs and small starter cubes cleanly in NFT, DWC, and vertical farming lettuce production.',
    readingTime: '4 min read',
    image: '/images/crops/crop-lettuce-nft.webp',
    imageAlt: 'Hydroponic butterhead lettuce lifted from an NFT channel showing a Rockwool starter cube and white roots',
    excerpt:
      'Why compact starter plugs and 25–36 mm cubes fit leafy-green hydroponics—and why larger blocks or slabs should be avoided.',
    sections: [
      {
        heading: 'Selecting Compact Formats Only',
        paragraphs: [
          'Unlike trellised tomatoes, hydroponic lettuce has a short 28–40 day crop cycle and grows directly in flowing NFT channels, floating DWC boards, or vertical tower pockets. Small Starter Plugs or compact Starter Cubes (such as 25 × 25 mm or 36 × 36 mm ranges) are the right fit.',
        ],
      },
      {
        heading: 'Preventing Crown Saturation and Algae',
        paragraphs: [
          'Seat the cube inside a net pot or channel slot so the lower cube touches the shallow nutrient flow while the upper stem collar stays drier. Shielding unused channel openings from direct light also reduces surface algae.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-in-nft-hydroponic-systems', 'rockwool-cubes-for-seed-germination', 'how-to-select-the-correct-rockwool-size'],
  },
  {
    slug: 'rockwool-for-strawberry',
    title: 'Rockwool for Strawberry',
    category: 'Crop Guides',
    metaDescription:
      'Overview of elevated tabletop greenhouse strawberry cultivation using horticultural Rockwool starter plugs and grow slabs.',
    readingTime: '5 min read',
    image: '/images/crops/crop-strawberry-substrate.webp',
    imageAlt: 'Elevated greenhouse strawberry gutters with white-wrapped Rockwool grow slabs and ripe red fruit',
    excerpt:
      'Crown positioning, salinity sensitivity, and clean drainage practices for elevated substrate strawberry crops.',
    sections: [
      {
        heading: 'Tabletop Gutter Cultivation',
        paragraphs: [
          'Commercial greenhouse strawberry growers increasingly use elevated gutters holding white-wrapped Rockwool slabs or substrate troughs. Raising plants off the ground improves harvest ergonomics, airflow around berries, and fruit cleanliness.',
        ],
      },
      {
        heading: 'Protecting Strawberry Crowns and Low-EC Sensitivity',
        paragraphs: [
          'Strawberries are sensitive to excess electrical conductivity (EC) and buried crowns. Position runner plugs or tray plants so the growing crown sits cleanly above the moist slab surface, and maintain reliable slab drainage to prevent salt build-up.',
        ],
      },
    ],
    relatedSlugs: ['ph-and-ec-management-in-rockwool', 'rockwool-in-drip-irrigation-systems', 'rockwool-for-commercial-greenhouses'],
  },
  {
    slug: 'how-to-prepare-rockwool-before-planting',
    title: 'How to Prepare Rockwool Before Planting',
    category: 'Management & Systems',
    metaDescription:
      'Learn how to safely handle, condition, wet, and drain horticultural Rockwool plugs, cubes, blocks, and slabs prior to sowing or transplanting.',
    readingTime: '5 min read',
    image: '/images/products/product-starter-plugs.webp',
    imageAlt: 'Conditioned horticultural Rockwool starter plugs ready for seed sowing',
    excerpt:
      'A practical pre-planting preparation checklist covering PPE, supplier pH conditioning, thorough wetting, and free drainage.',
    sections: [
      {
        heading: '1. Safe Handling and PPE',
        paragraphs: [
          'Before opening dry cartons or cutting sleeves, equip workers with protective gloves, long sleeves, eye protection, and a dust mask where cutting or dry handling occurs.',
        ],
      },
      {
        heading: '2. Follow Supplier Conditioning Guidance',
        paragraphs: [
          'Fresh mineral wool naturally exhibits a slightly alkaline reaction when first wetted. Always check the product’s Technical Data Sheet or supplier guidance for exact soaking pH and duration before inserting seeds or roots.',
        ],
      },
      {
        heading: '3. Soak Thoroughly, Drain Naturally',
        paragraphs: [
          'Submerge starter plugs or cubes smoothly without squeezing. Once bubbles stop rising, lift the tray onto a wire mesh or drainage rack so excess gravitational water exits, leaving optimal air pockets inside the fibrous matrix.',
        ],
      },
    ],
    relatedSlugs: ['ph-and-ec-management-in-rockwool', 'rockwool-cubes-for-seed-germination', 'what-is-horticultural-rockwool'],
  },
  {
    slug: 'ph-and-ec-management-in-rockwool',
    title: 'pH and EC Management in Rockwool',
    category: 'Management & Systems',
    metaDescription:
      'Understand why inert Rockwool relies on accurate nutrient solution pH and electrical conductivity (EC) monitoring throughout the crop cycle.',
    readingTime: '5 min read',
    image: '/images/systems/rockwool-roots-closeup.webp',
    imageAlt: 'Healthy white roots growing through horticultural Rockwool under drip fertigation',
    excerpt:
      'Managing root-zone pH, feed EC vs. drain EC, and leaching fractions in an inert mineral growing medium.',
    sections: [
      {
        heading: 'Inert Media Means Total Nutrient Control',
        paragraphs: [
          'Because horticultural Rockwool has negligible cation-exchange capacity (CEC) and supplies zero nutrients on its own, root-zone chemistry reflects the water and fertilizer solution delivered by the grower.',
        ],
      },
      {
        heading: 'Monitoring Feed vs. Drain (Leachate)',
        paragraphs: [
          'In drip-irrigated block and slab crops, measuring both the incoming dripper solution and the outgoing slab drain provides an immediate diagnostic window:',
        ],
        bullets: [
          'If drain EC rises significantly above feed EC, plants are taking up more water than salts; increase irrigation volume or lower feed EC slightly.',
          'Check slab pH directly by extracting small core samples with a syringe or testing leachate alongside source water alkalinity.',
          'Calibrate EC and pH meters regularly so adjustments stay accurate.',
        ],
      },
    ],
    relatedSlugs: ['how-to-prepare-rockwool-before-planting', 'rockwool-vs-cocopeat', 'rockwool-in-drip-irrigation-systems'],
  },
  {
    slug: 'rockwool-vs-cocopeat',
    title: 'Rockwool vs Cocopeat',
    category: 'Fundamentals',
    metaDescription:
      'An objective, balanced comparison of horticultural Rockwool and cocopeat across structure, water retention, pH, EC, reuse, and disposal.',
    readingTime: '6 min read',
    image: '/images/products/product-grow-slabs.webp',
    imageAlt: 'Commercial greenhouse Rockwool grow slabs arranged on elevated drainage gutters',
    excerpt:
      'Comparing mineral stone wool and organic coconut coir fairly—highlighting strengths, trade-offs, and system-dependent suitability.',
    sections: [
      {
        heading: 'Two Different Material Origins',
        paragraphs: [
          'Horticultural Rockwool is a manufactured mineral wool spun from melted stone, whereas cocopeat (coir) is an organic by-product processed from coconut husks. Because their physical and chemical properties differ, neither medium is universally superior across all farms.',
        ],
      },
      {
        heading: 'Choosing Based on Farm Conditions',
        paragraphs: [
          'Rockwool offers tight dimensional uniformity, negligible cation exchange, and rapid EC responsiveness—qualities favored by automated nurseries, NFT channels, and precision drip greenhouses. Well-buffered low-EC cocopeat offers higher organic cation buffering, local availability in tropical regions, and agricultural composting pathways after use.',
          'Water quality, climate, fertigation automation level, crop type, and local disposal rules should guide the final decision.',
        ],
      },
    ],
    relatedSlugs: ['what-is-horticultural-rockwool', 'ph-and-ec-management-in-rockwool', 'rockwool-for-commercial-greenhouses'],
  },
  {
    slug: 'rockwool-in-nft-hydroponic-systems',
    title: 'Rockwool in NFT Hydroponic Systems',
    category: 'Management & Systems',
    metaDescription:
      'How to integrate Rockwool starter plugs and cubes cleanly into Nutrient Film Technique (NFT) hydroponic channels.',
    readingTime: '4 min read',
    image: '/images/crops/crop-lettuce-nft.webp',
    imageAlt: 'Lettuce growing in an NFT channel with a Rockwool starter cube held inside a net pot',
    excerpt:
      'Practical tips on channel contact height, net-pot sizing, algae prevention, and oxygen balance in NFT.',
    sections: [
      {
        heading: 'Why Small Starter Cubes Suit NFT',
        paragraphs: [
          'NFT gullies carry a shallow stream of recirculating nutrient solution just a few millimetres deep. Small starter plugs or compact starter cubes hold seedlings upright in net cups or punched channel lids without damming the flow.',
        ],
      },
      {
        heading: 'Avoiding Over-Wet Cube Tops',
        paragraphs: [
          'Wait until white roots visibly emerge from the base of the cube before transplanting into channels, and keep the cube top dry so algae and fungus gnats are minimized.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-for-lettuce-hydroponics', 'how-is-rockwool-used-in-hydroponics', 'how-to-select-the-correct-rockwool-size'],
  },
  {
    slug: 'rockwool-in-drip-irrigation-systems',
    title: 'Rockwool in Drip Irrigation Systems',
    category: 'Management & Systems',
    metaDescription:
      'Designing drip emitter schedules, drainage slits, and pulse frequency for horticultural Rockwool grow blocks and slabs.',
    readingTime: '5 min read',
    image: '/images/systems/rockwool-roots-closeup.webp',
    imageAlt: 'Micro-drip stake inserted into a Rockwool grow block resting on a slab',
    excerpt:
      'Using pulse irrigation, drain gutters, and block-to-slab root transition in drip-irrigated greenhouses.',
    sections: [
      {
        heading: 'Pulse Irrigation Over Long Soaks',
        paragraphs: [
          'Because horticultural Rockwool drains freely by gravity once saturated, short frequent drip pulses synchronize better with crop transpiration than single heavy daily waterings.',
        ],
      },
      {
        heading: 'Uniformity and Drain Slit Placement',
        paragraphs: [
          'Use pressure-compensated emitters so every slab receives equal volume regardless of row length, and cut drainage slits cleanly at the bottom edge of wrapped slabs to prevent stagnant perched water.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-slabs-for-tomato-cultivation', 'ph-and-ec-management-in-rockwool', 'rockwool-for-commercial-greenhouses'],
  },
  {
    slug: 'how-to-select-the-correct-rockwool-size',
    title: 'How to Select the Correct Rockwool Size',
    category: 'Products & Sizing',
    metaDescription:
      'A practical decision framework for matching Rockwool plugs, starter cubes, grow blocks, and slabs to your crop and hydroponic system.',
    readingTime: '5 min read',
    image: '/images/products/product-custom-cutting.webp',
    imageAlt: 'Multiple sizes of horticultural Rockwool sheets, blocks, and cubes with pre-punched planting holes',
    excerpt:
      'Avoid oversizing or undersizing your substrate by matching cube and slab volume to root architecture, cycle length, and irrigation method.',
    sections: [
      {
        heading: 'Start with Crop Cycle and System Type',
        paragraphs: [
          'Short-cycle leafy greens (lettuce, pak choi, basil) in NFT or DWC need only small Starter Plugs or 25–36 mm Starter Cubes. Long-season vining crops (tomato, cucumber, capsicum) require stepping up from plugs/cubes into 75–100 mm Grow Blocks and full-length Grow Slabs.',
        ],
      },
      {
        heading: 'Questions to Confirm Before Ordering',
        paragraphs: [
          'When specifying standard or custom formats with Grorock, confirm tray cell dimensions, net-pot inner diameter, gutter width, target plant density per slab, and whether wrapped or unwrapped sides are needed.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-starter-cubes-and-their-applications', 'rockwool-grow-blocks-explained', 'how-is-rockwool-used-in-hydroponics'],
  },
  {
    slug: 'rockwool-for-commercial-greenhouses',
    title: 'Rockwool for Commercial Greenhouses',
    category: 'Management & Systems',
    metaDescription:
      'Why commercial protected-cultivation greenhouses use uniform Rockwool blocks and wrapped slabs for predictable crop steering.',
    readingTime: '5 min read',
    image: '/images/crops/crop-floriculture-greenhouse.webp',
    imageAlt: 'Modern sunlit commercial greenhouse growing floriculture crops on elevated Rockwool slabs',
    excerpt:
      'Logistics, gutter hygiene, fertigation automation, and procurement planning for large greenhouse installations.',
    sections: [
      {
        heading: 'Predictability at Commercial Scale',
        paragraphs: [
          'Large greenhouse projects require consistent physical dimensions across tens of thousands of plants so automated drip lines, gutters, and nursery benches operate smoothly without manual rework.',
        ],
      },
      {
        heading: 'Planning B2B Supply and Storage',
        paragraphs: [
          'Always verify cube and slab pallet volumes, covered dry storage space, drainage gutter compatibility, and lead times well before crop planting dates. Contact info.grorock@gmail.com early to align product specifications and custom cutting schedules.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-slabs-for-tomato-cultivation', 'rockwool-vs-cocopeat', 'rockwool-for-nursery-and-plant-propagation'],
  },
  {
    slug: 'rockwool-for-nursery-and-plant-propagation',
    title: 'Rockwool for Nursery and Plant Propagation',
    category: 'Products & Sizing',
    metaDescription:
      'How commercial propagation nurseries use horticultural Rockwool starter plugs, cubes, and blocks for uniform seedlings and cuttings.',
    readingTime: '5 min read',
    image: '/images/products/hero-rockwool-seedlings.webp',
    imageAlt: 'Commercial nursery propagation trays filled with horticultural Rockwool starter cubes and uniform seedlings',
    excerpt:
      'Supporting clean seed germination, vegetative cutting rooting, and grafted seedling production in modern nurseries.',
    sections: [
      {
        heading: 'Clean Propagation Starts Before Dispatch',
        paragraphs: [
          'Propagation nurseries supply young plants to commercial greenhouses and hydroponic farms that demand clean, soil-free root balls. Inert horticultural Rockwool plugs and cubes help prevent native soil contamination and keep root geometry uniform for automated or manual transplanting.',
        ],
      },
      {
        heading: 'Tray and Block Compatibility',
        paragraphs: [
          'From multi-cell starter plug sheets to air-pruned grow blocks on wire-mesh benches, matching the plug hole to the receiving block cavity eliminates transplant shock and speeds up nursery turnaround.',
        ],
      },
    ],
    relatedSlugs: ['rockwool-cubes-for-seed-germination', 'rockwool-grow-blocks-explained', 'how-to-select-the-correct-rockwool-size'],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
