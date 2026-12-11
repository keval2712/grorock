export interface SpecRow {
  parameter: string;
  value: string;
  status: 'verified' | 'standard' | 'on-request';
  note?: string;
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  gallery: { src: string; alt: string; caption: string }[];
  shortDescription: string;
  fullDescription: string;
  applications: string[];
  visualHighlights: string[];
  suggestedSizes: {
    size: string;
    typicalUse: string;
    status: string;
  }[];
  specs: SpecRow[];
  isCustom?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'rockwool-starter-plugs',
    code: 'GR-SP',
    name: 'Rockwool Starter Plugs',
    shortName: 'Starter Plugs',
    categoryLabel: 'Product A • Seed Sowing & Propagation',
    heroImage: '/images/products/product-starter-plugs.webp',
    heroAlt:
      'Cylindrical horticultural Rockwool starter plugs with central seed-sowing holes alongside a multi-cell nursery plug tray',
    heroCaption:
      'Horticultural-grade spun mineral stone wool starter plugs arranged individually and inside a commercial nursery propagation tray.',
    gallery: [
      {
        src: '/images/products/product-starter-plugs.webp',
        alt: 'Horticultural Rockwool starter plugs with germinating seedlings in central dibble holes',
        caption: 'Individual starter plugs with uniform seed holes and tray configuration.',
      },
      {
        src: '/images/products/rockwool-fibre-macro.webp',
        alt: 'Macro view of spun horticultural mineral stone wool fibres showing open pore structure',
        caption: 'Engineered mineral fibre matrix providing root-zone aeration and moisture holding.',
      },
      {
        src: '/images/products/hero-rockwool-seedlings.webp',
        alt: 'Young greenhouse vegetable seedlings propagating in horticultural Rockwool trays',
        caption: 'Uniform nursery establishment under controlled greenhouse conditions.',
      },
    ],
    shortDescription:
      'Small horticultural Rockwool growing-media formats for seed sowing, propagation and early-stage plant establishment.',
    fullDescription:
      'Grorock Rockwool Starter Plugs are compact, horticultural-grade mineral stone wool propagation units designed to hold seeds or vegetative cuttings securely during germination and initial root initiation. Their fibrous structure supports balanced water-to-air availability in nursery plug trays before seedlings are transferred to larger starter cubes, grow blocks, or hydroponic channels.',
    applications: [
      'Seed germination for commercial nurseries',
      'High-density nursery tray production',
      'Vegetable seedlings (tomato, cucumber, capsicum, brassicas)',
      'Leafy green & culinary herb propagation',
      'Vegetative cutting propagation for floriculture and ornamentals',
      'Clean transplant preparation into Rockwool cubes or blocks',
    ],
    visualHighlights: [
      'Individual cylindrical or tapered plugs',
      'Compatible with standard multi-cell nursery plug trays',
      'Pre-formed central seed-sowing dibble holes',
      'Clean early root emergence for transplant inspection',
    ],
    suggestedSizes: [
      {
        size: 'Cylindrical & Tapered Plugs (Tray-Matched)',
        typicalUse: 'High-density vegetable and herb seed germination in multi-cell trays',
        status: 'Confirmed on Quotation',
      },
      {
        size: 'Multi-Cell Tray Sheet Configurations',
        typicalUse: 'Commercial nursery propagation and automated or manual seeding',
        status: 'Available on Enquiry',
      },
    ],
    specs: [
      { parameter: 'Product Name', value: 'Grorock Rockwool Starter Plugs', status: 'verified' },
      { parameter: 'Product Code', value: 'GR-SP Series', status: 'verified' },
      { parameter: 'Format', value: 'Pre-formed cylindrical / tapered starter plugs (individual or tray sheet)', status: 'verified' },
      { parameter: 'Dimensions', value: 'Tray-matched diameters & heights supplied per order specification', status: 'on-request' },
      { parameter: 'Dry Density (kg/m³)', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'Dry Weight', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'pH', value: 'Batch pH & pre-planting conditioning instructions supplied with shipment', status: 'on-request' },
      { parameter: 'Electrical Conductivity (EC)', value: 'Low-salt inert mineral wool (batch values provided on TDS)', status: 'on-request' },
      { parameter: 'Water Absorption & Retention', value: 'Batch hydraulic test metrics supplied on Technical Data Sheet', status: 'on-request' },
      { parameter: 'Air-Filled Porosity & Drainage', value: 'High open-pore structure; batch porosity data supplied on request', status: 'on-request' },
      { parameter: 'Fibre Structure', value: 'Horticultural-grade spun mineral stone wool fibres', status: 'verified' },
      { parameter: 'Binder / Additive Information', value: 'Horticultural wetting-agent formulation (grade sheet on request)', status: 'on-request' },
      { parameter: 'Wet Strength & Dimensional Stability', value: 'Maintains plug geometry during tray handling and watering', status: 'verified' },
      { parameter: 'Planting Hole Details', value: 'Centered top seed-sowing dibble hole', status: 'verified' },
      { parameter: 'Packaging Quantity & Storage', value: 'Carton / tray-sheet counts confirmed on quote; store dry and covered', status: 'on-request' },
    ],
  },
  {
    slug: 'rockwool-starter-cubes',
    code: 'GR-SC',
    name: 'Rockwool Starter Cubes',
    shortName: 'Starter Cubes',
    categoryLabel: 'Product B • Germination & Hydroponic Propagation',
    heroImage: '/images/products/product-starter-cubes.webp',
    heroAlt:
      'Square horticultural Rockwool starter cubes with centered planting holes, connected cube sheet, and sprouting green seedlings',
    heroCaption:
      'Pre-cut horticultural Rockwool starter cubes showing uniform planting holes and early root development.',
    gallery: [
      {
        src: '/images/products/product-starter-cubes.webp',
        alt: 'Horticultural Rockwool starter cubes in individual and sheet formats with seedlings',
        caption: 'Square propagation cubes with pre-punched planting holes.',
      },
      {
        src: '/images/crops/crop-lettuce-nft.webp',
        alt: 'Hydroponic lettuce growing out of a Rockwool starter cube inside an NFT net pot',
        caption: 'Starter cube integrated directly into an NFT hydroponic net pot.',
      },
      {
        src: '/images/products/hero-rockwool-seedlings.webp',
        alt: 'Tray of horticultural Rockwool starter cubes supporting uniform seedlings',
        caption: 'Batch propagation of vegetable seedlings in starter cubes.',
      },
    ],
    shortDescription:
      'Pre-cut horticultural Rockwool cubes designed for seed germination, young plants and hydroponic propagation.',
    fullDescription:
      'Grorock Rockwool Starter Cubes provide a stable, uniform square root-zone environment for seed germination, seedling development, and direct placement into NFT channels, DWC rafts, net pots, or larger Rockwool grow blocks. Pre-cut grooves and centered planting holes simplify nursery handling and batch transplanting.',
    applications: [
      'Tomato propagation prior to block transplanting',
      'Cucumber & capsicum seedling establishment',
      'Lettuce & leafy greens for NFT and DWC systems',
      'Culinary herbs (basil, mint, parsley, coriander)',
      'Commercial nursery seedling trays',
      'Direct hydroponic propagation & net-pot seating',
    ],
    visualHighlights: [
      'Uniform square cube geometry with clean cut edges',
      'Pre-punched centered planting holes for seed or plug insertion',
      'Vigorous young seedling growth and visible root tips',
      'Available in connected sheets/trays or separated cubes',
    ],
    suggestedSizes: [
      {
        size: '25 × 25 mm',
        typicalUse: 'High-density leafy greens, lettuce, and herb germination for NFT/DWC',
        status: 'Standard Commercial Format',
      },
      {
        size: '36 × 36 mm',
        typicalUse: 'General vegetable, herb, and floriculture propagation',
        status: 'Standard Commercial Format',
      },
      {
        size: '50 × 50 mm',
        typicalUse: 'Larger seedlings, cuttings, and direct net-pot or ebb-and-flow use',
        status: 'Standard Commercial Format',
      },
      {
        size: 'Custom cube sizes',
        typicalUse: 'Project-specific tray or net-pot dimensions (subject to MOQ & cutting)',
        status: 'Available on Enquiry',
      },
    ],
    specs: [
      { parameter: 'Product Name', value: 'Grorock Rockwool Starter Cubes', status: 'verified' },
      { parameter: 'Product Code', value: 'GR-SC Series', status: 'verified' },
      { parameter: 'Format', value: 'Pre-cut square horticultural Rockwool propagation cubes', status: 'verified' },
      {
        parameter: 'Dimensions',
        value: '25 × 25 mm, 36 × 36 mm, 50 × 50 mm, or custom dimensions upon enquiry',
        status: 'standard',
      },
      { parameter: 'Dry Density (kg/m³)', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'Dry Weight', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'pH', value: 'Batch pH & pre-planting conditioning instructions supplied with shipment', status: 'on-request' },
      { parameter: 'Electrical Conductivity (EC)', value: 'Low-salt inert mineral wool (batch values provided on TDS)', status: 'on-request' },
      { parameter: 'Water Absorption & Retention', value: 'Batch hydraulic test metrics supplied on Technical Data Sheet', status: 'on-request' },
      { parameter: 'Air-Filled Porosity & Drainage', value: 'Open fibrous structure; batch porosity data supplied on request', status: 'on-request' },
      { parameter: 'Fibre Structure', value: 'Horticultural-grade spun mineral stone wool fibres', status: 'verified' },
      { parameter: 'Binder / Additive Information', value: 'Horticultural wetting-agent formulation (grade sheet on request)', status: 'on-request' },
      { parameter: 'Wet Strength & Compression Recovery', value: 'Retains cube form during nursery irrigation and net-pot seating', status: 'verified' },
      { parameter: 'Planting Hole Details', value: 'Centered circular planting hole (custom diameters on request)', status: 'verified' },
      { parameter: 'Packaging Quantity & Storage', value: 'Carton / sheet counts confirmed on quotation; store dry', status: 'on-request' },
    ],
  },
  {
    slug: 'rockwool-grow-blocks',
    code: 'GR-GB',
    name: 'Rockwool Grow Blocks',
    shortName: 'Grow Blocks',
    categoryLabel: 'Product C • Transplanting & Vegetative Support',
    heroImage: '/images/products/product-grow-blocks.webp',
    heroAlt:
      'Wrapped horticultural Rockwool grow blocks showing a pre-punched transplant recess hole and an established tomato seedling',
    heroCaption:
      'Side-wrapped horticultural Rockwool grow blocks designed to receive starter plugs or cubes for greenhouse transplanting.',
    gallery: [
      {
        src: '/images/products/product-grow-blocks.webp',
        alt: 'Two Rockwool grow blocks showing transplant hole and young tomato plant with roots',
        caption: 'Pre-punched top recess accepts starter plugs/cubes cleanly for two-stage propagation.',
      },
      {
        src: '/images/systems/rockwool-roots-closeup.webp',
        alt: 'Healthy white roots growing from the base of a Rockwool grow block onto a grow slab',
        caption: 'Root colonization from grow block base into the underlying grow slab.',
      },
      {
        src: '/images/products/product-custom-cutting.webp',
        alt: 'Comparison of multiple Rockwool cube and block dimensions with different planting holes',
        caption: 'Multiple block dimensions and recess options available.',
      },
    ],
    shortDescription:
      'Larger Rockwool growing blocks for transplanting and supporting the development of established young plants.',
    fullDescription:
      'Grorock Rockwool Grow Blocks are engineered for the intermediate propagation and vegetative stage of fruiting greenhouse vegetables and ornamental crops. Each block features a pre-punched top recess sized to seat a starter plug or cube snugly, encouraging rapid downward and lateral root branching before placement onto grow slabs, Dutch buckets, or drip-irrigated channels.',
    applications: [
      'Tomato greenhouse propagation and slab placement',
      'Cucumber & sweet pepper (capsicum) transplanting',
      'Eggplant / aubergine commercial nursery development',
      'Dutch bucket and ebb-and-flow bench cultivation',
      'Commercial greenhouse propagation stations',
    ],
    visualHighlights: [
      'Multiple block footprints for short- and long-cycle crops',
      'Pre-punched round or square transplant holes',
      'Horticultural film side-wrapping option to reduce algae & evaporation',
      'Clear root emergence at block base prior to slab transplanting',
    ],
    suggestedSizes: [
      {
        size: '75 × 75 mm',
        typicalUse: 'Standard greenhouse transplanting for cucumber, herbs, and shorter-cycle crops',
        status: 'Standard Commercial Format',
      },
      {
        size: '100 × 100 mm',
        typicalUse: 'Commercial tomato, capsicum, and eggplant propagation before slab placement',
        status: 'Standard Commercial Format',
      },
      {
        size: '150 × 150 mm',
        typicalUse: 'Extended nursery holding, large specimen plants, or standalone bucket production',
        status: 'Standard Commercial Format',
      },
    ],
    specs: [
      { parameter: 'Product Name', value: 'Grorock Rockwool Grow Blocks', status: 'verified' },
      { parameter: 'Product Code', value: 'GR-GB Series', status: 'verified' },
      { parameter: 'Format', value: 'Transplant grow blocks (side-wrapped or unwrapped configurations)', status: 'verified' },
      {
        parameter: 'Dimensions',
        value: '75 × 75 mm, 100 × 100 mm, 150 × 150 mm, or custom sizes upon enquiry',
        status: 'standard',
      },
      { parameter: 'Dry Density (kg/m³)', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'Dry Weight', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'pH', value: 'Batch pH & conditioning guidance supplied with shipment', status: 'on-request' },
      { parameter: 'Electrical Conductivity (EC)', value: 'Low-salt inert mineral wool (batch values provided on TDS)', status: 'on-request' },
      { parameter: 'Water Absorption & Retention', value: 'Batch hydraulic test metrics supplied on Technical Data Sheet', status: 'on-request' },
      { parameter: 'Air-Filled Porosity & Drainage', value: 'High root-zone aeration; batch porosity data supplied on request', status: 'on-request' },
      { parameter: 'Fibre Structure', value: 'Horticultural-grade spun mineral stone wool fibres', status: 'verified' },
      { parameter: 'Binder / Additive Information', value: 'Horticultural wetting-agent formulation (grade sheet on request)', status: 'on-request' },
      { parameter: 'Wet Strength & Dimensional Stability', value: 'Rigid block stability during nursery transport and trellising', status: 'verified' },
      { parameter: 'Planting Hole Details', value: 'Recessed cavity matched to standard starter plug or cube size', status: 'verified' },
      { parameter: 'Packaging Quantity & Storage', value: 'Carton / pallet counts confirmed on quote; store dry away from UV', status: 'on-request' },
    ],
  },
  {
    slug: 'rockwool-grow-slabs',
    code: 'GR-GS',
    name: 'Rockwool Grow Slabs',
    shortName: 'Grow Slabs',
    categoryLabel: 'Product D • Commercial Greenhouse Substrate Cultivation',
    heroImage: '/images/products/product-grow-slabs.webp',
    heroAlt:
      'White-wrapped horticultural Rockwool grow slabs in elevated greenhouse gutters supporting tomato vines with drip irrigation',
    heroCaption:
      'Wrapped horticultural Rockwool grow slabs in commercial elevated greenhouse gutters with grow blocks and drip stakes.',
    gallery: [
      {
        src: '/images/products/product-grow-slabs.webp',
        alt: 'Tomato plants in Rockwool grow slabs with drip emitters inside a sunlit greenhouse',
        caption: 'Commercial tomato cultivation using wrapped Rockwool slabs on drainage gutters.',
      },
      {
        src: '/images/crops/crop-cucumber-greenhouse.webp',
        alt: 'Greenhouse cucumber vines growing in Rockwool blocks positioned on grow slabs',
        caption: 'Cucumber production in elevated greenhouse drip-irrigated Rockwool slabs.',
      },
      {
        src: '/images/systems/rockwool-roots-closeup.webp',
        alt: 'White root system rooting down from a grow block into an unwrapped Rockwool slab',
        caption: 'Active root development into the slab after block placement.',
      },
    ],
    shortDescription:
      'Horticultural Rockwool slabs for commercial soilless cultivation and controlled irrigation systems.',
    fullDescription:
      'Grorock Rockwool Grow Slabs serve as the primary fruiting-stage root substrate in commercial hydroponic greenhouses. Paired with drip irrigation and drain gutters, slabs allow growers to manage moisture content, electrical conductivity (EC), and root-zone oxygenation independently of native soil conditions.',
    applications: [
      'Commercial greenhouse tomato & cherry tomato',
      'Greenhouse cucumber cultivation',
      'Sweet pepper & capsicum production',
      'Elevated tabletop strawberry cultivation',
      'Greenhouse melon & specialty fruiting crops',
      'Commercial cut-flower production (rose, gerbera)',
    ],
    visualHighlights: [
      'Full-length substrate slabs for multi-plant greenhouse rows',
      'UV-stabilized white-wrapped sleeve or unwrapped slab options',
      'Supports direct block placement and micro-drip emitter irrigation',
      'Designed for controlled leachate drainage and EC monitoring',
    ],
    suggestedSizes: [
      {
        size: '1000 × 150 × 75 mm',
        typicalUse: 'Standard commercial slab for cucumber, strawberry, or high-density greenhouse rows',
        status: 'Standard Commercial Format',
      },
      {
        size: '1000 × 200 × 75 mm',
        typicalUse: 'Wider root-volume slab for long-season tomato, capsicum, and eggplant crops',
        status: 'Standard Commercial Format',
      },
      {
        size: 'Custom slab dimensions',
        typicalUse: 'Custom lengths, widths, heights, or pre-cut planting/drainage slits',
        status: 'Available on Enquiry',
      },
    ],
    specs: [
      { parameter: 'Product Name', value: 'Grorock Rockwool Grow Slabs', status: 'verified' },
      { parameter: 'Product Code', value: 'GR-GS Series', status: 'verified' },
      { parameter: 'Format', value: 'Rectangular horticultural Rockwool slabs (wrapped or unwrapped)', status: 'verified' },
      {
        parameter: 'Dimensions',
        value: '1000 mm × 150 mm or 200 mm × 75 mm, plus custom dimensions upon enquiry',
        status: 'standard',
      },
      { parameter: 'Dry Density (kg/m³)', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'Dry Weight', value: 'Provided on batch Technical Data Sheet upon enquiry', status: 'on-request' },
      { parameter: 'pH', value: 'Batch pH & saturation conditioning instructions supplied with shipment', status: 'on-request' },
      { parameter: 'Electrical Conductivity (EC)', value: 'Low-salt inert mineral wool (batch values provided on TDS)', status: 'on-request' },
      { parameter: 'Water Absorption & Retention', value: 'Batch hydraulic test metrics supplied on Technical Data Sheet', status: 'on-request' },
      { parameter: 'Air-Filled Porosity & Drainage', value: 'Engineered for gutter leachate drainage; batch data on request', status: 'on-request' },
      { parameter: 'Fibre Structure', value: 'Horticultural-grade spun mineral stone wool fibres', status: 'verified' },
      { parameter: 'Binder / Additive Information', value: 'Horticultural wetting-agent formulation (grade sheet on request)', status: 'on-request' },
      { parameter: 'Wet Strength & Compression Recovery', value: 'Resists collapse across full commercial greenhouse crop cycles', status: 'verified' },
      { parameter: 'Planting Hole / Sleeve Details', value: 'White UV-stabilized film sleeve; pre-cut holes/slits on request', status: 'verified' },
      { parameter: 'Packaging Quantity & Storage', value: 'Pallet / bale quantities confirmed on quotation; store flat and dry', status: 'on-request' },
    ],
  },
  {
    slug: 'custom-rockwool-products',
    code: 'GR-CS',
    name: 'Custom Rockwool Products',
    shortName: 'Custom Products',
    categoryLabel: 'Product E • Custom Conversion & B2B Packaging',
    heroImage: '/images/products/product-custom-cutting.webp',
    heroAlt:
      'Precision-cut horticultural Rockwool sheets, blocks, cubes, and varied planting-hole formats arranged for custom specification',
    heroCaption:
      'Custom-converted horticultural Rockwool formats including sheets, multi-hole blocks, and tailored cube dimensions.',
    gallery: [
      {
        src: '/images/products/product-custom-cutting.webp',
        alt: 'Precision-cut horticultural Rockwool sheets, blocks, and cubes with varied hole sizes',
        caption: 'Custom cutting, slitting, and planting-hole configurations tailored to buyer drawings.',
      },
      {
        src: '/images/products/product-packaging-export.webp',
        alt: 'Stacked export-ready cartons and poly-wrapped Rockwool bundles on a shipping pallet',
        caption: 'Bulk palletized and carton packaging options for wholesale & agricultural distributors.',
      },
    ],
    shortDescription:
      'Custom cutting, sizing, planting-hole punching, and B2B packaging configurations tailored to commercial greenhouse and distributor requirements.',
    fullDescription:
      'As an India-based processor, converter, and supplier of horticultural-grade Rockwool, Grorock works with commercial greenhouses, propagation nurseries, and agricultural distributors to supply custom-converted dimensions, hole layouts, and bulk packaging specifications. Every custom request is reviewed for technical feasibility, raw-material grade availability, and minimum order quantity (MOQ).',
    applications: [
      'Custom cube cutting for proprietary propagation trays or automated transplanters',
      'Custom block cutting for specialty greenhouse gutters or Dutch buckets',
      'Custom sheet cutting & scoring for vertical farming racks',
      'Precision planting-hole punching (single or multi-hole layouts)',
      'Custom bulk carton / sleeve packing',
      'OEM & private-label packaging discussions (subject to commercial MOQ)',
    ],
    visualHighlights: [
      'Custom cube and block cutting',
      'Custom dimensions & sheet formats',
      'Custom planting-hole diameter and spacing',
      'Wholesale carton & export-pallet packaging',
    ],
    suggestedSizes: [
      {
        size: 'Custom Cubes, Blocks, Sheets & Slabs',
        typicalUse: 'Specified by Length × Width × Height (mm), hole diameter (mm), and wrapping requirement',
        status: 'Evaluated per Enquiry & MOQ',
      },
    ],
    specs: [
      { parameter: 'Product Name', value: 'Grorock Custom-Converted Horticultural Rockwool', status: 'verified' },
      { parameter: 'Product Code', value: 'GR-CS (Assigned per custom specification)', status: 'verified' },
      { parameter: 'Capabilities', value: 'Custom cube/block/sheet cutting, hole punching, custom packing, OEM/private-label review', status: 'standard' },
      { parameter: 'Dimensions & Tolerances', value: 'Defined per customer drawing / enquiry', status: 'on-request' },
      { parameter: 'Minimum Order Quantity (MOQ)', value: 'Confirmed per custom format, cutting tooling & packaging spec', status: 'on-request' },
      { parameter: 'Base Rockwool Grade', value: 'Batch Technical Data Sheet supplied with quotation', status: 'on-request' },
      { parameter: 'Private-Label / OEM Packaging', value: 'Available subject to artwork approval, lead time & MOQ', status: 'on-request' },
    ],
    isCustom: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
