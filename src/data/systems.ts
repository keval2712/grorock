export interface HydroponicSystem {
  id: string;
  name: string;
  shortName: string;
  summary: string;
  suitableFormats: string[];
  unsuitableOrCaution: string;
  rootZoneDynamics: string;
  irrigationNotes: string;
  typicalCrops: string[];
  diagramType: 'nft' | 'dwc' | 'drip' | 'dutch-bucket' | 'ebb-flow' | 'vertical' | 'slab-greenhouse' | 'nursery';
}

export const HYDROPONIC_SYSTEMS: HydroponicSystem[] = [
  {
    id: 'nft',
    name: 'NFT – Nutrient Film Technique',
    shortName: 'NFT Channels',
    summary:
      'A shallow stream of recirculating nutrient solution flows continuously along sloped channels past bare roots anchored in net pots or small starter cubes.',
    suitableFormats: ['Starter Plugs (inserted into net pots / collars)', '25 × 25 mm or 36 × 36 mm Starter Cubes (suggested sizes)'],
    unsuitableOrCaution:
      'Large grow blocks (100–150 mm) and grow slabs are unsuitable for narrow NFT gullies because they restrict channel flow and retain excessive water.',
    rootZoneDynamics:
      'Roots grow through the base of the starter cube into the thin nutrient film while upper roots absorb oxygen from the humid air space inside the channel.',
    irrigationNotes:
      'Avoid submerging the entire starter cube constantly; keep only the bottom 2–4 mm touching the flowing film to prevent stem-collar saturation.',
    typicalCrops: ['Lettuce', 'Spinach', 'Pak Choi', 'Basil', 'Mint', 'Strawberry (specialized NFT channels)'],
    diagramType: 'nft',
  },
  {
    id: 'dwc',
    name: 'DWC – Deep Water Culture',
    shortName: 'Deep Water Culture',
    summary:
      'Plants sit in floating rafts or perforated lids suspended above an aerated reservoir of nutrient solution.',
    suitableFormats: ['Starter Plugs in net cups', '25 × 25 mm to 50 × 50 mm Starter Cubes (suggested sizes)'],
    unsuitableOrCaution:
      'Grow slabs are not used in DWC rafts; large saturated blocks may sit too low in water and encourage crown/stem rot if water level is not adjusted.',
    rootZoneDynamics:
      'Roots emerge from the Rockwool cube through a net pot into heavily oxygenated nutrient water supplied via air stones or venturi injectors.',
    irrigationNotes:
      'Maintain a 10–20 mm air gap between the water surface and the bottom of the Rockwool cube once roots reach the reservoir.',
    typicalCrops: ['Lettuce', 'Basil', 'Kale', 'Swiss Chard', 'Mustard Greens'],
    diagramType: 'dwc',
  },
  {
    id: 'drip-irrigation',
    name: 'Drip Irrigation (Run-to-Waste or Recirculating)',
    shortName: 'Drip Irrigation',
    summary:
      'Pressure-compensated micro-emitters deliver metered pulses of nutrient solution directly onto Rockwool grow blocks resting on grow slabs or containers.',
    suitableFormats: ['Starter Plugs / Cubes (nursery stage)', 'Grow Blocks (75–150 mm)', 'Grow Slabs (wrapped or unwrapped)'],
    unsuitableOrCaution:
      'Unwrapped starter plugs alone dry too quickly under open greenhouse drip emitters without protective trays or larger blocks.',
    rootZoneDynamics:
      'Capillary and gravitational movement distributes nutrient solution across the block and slab while drainage slits flush excess salts and pull fresh air into pores.',
    irrigationNotes:
      'Schedule frequent, small irrigation pulses during peak sunlight and target controlled leachate drainage (often measured by EC and volume) to prevent salt accumulation.',
    typicalCrops: ['Tomato', 'Cucumber', 'Capsicum', 'Eggplant', 'Strawberry', 'Rose', 'Gerbera'],
    diagramType: 'drip',
  },
  {
    id: 'dutch-bucket',
    name: 'Dutch Bucket (Bato Bucket) Systems',
    shortName: 'Dutch Bucket',
    summary:
      'Individual buckets fitted with a bottom siphon elbow and drainage manifold support tall vining crops under top drip irrigation.',
    suitableFormats: ['Starter Plugs / Cubes for propagation', '100 × 100 mm or 150 × 150 mm Grow Blocks (seated into perlite, clay pebbles, or Rockwool chunks)'],
    unsuitableOrCaution:
      'Full 1000 mm grow slabs do not fit standard Dutch buckets; blocks can be placed directly onto inert aggregate inside the bucket.',
    rootZoneDynamics:
      'A shallow reserve at the bottom of the bucket buffers irrigation intervals while the Rockwool block anchors the main stem collar cleanly.',
    irrigationNotes:
      'Ensure the drip emitter sits directly on the grow block during early establishment until roots extend deep into the bucket medium.',
    typicalCrops: ['Tomato', 'Cherry Tomato', 'Cucumber', 'Capsicum', 'Eggplant', 'Melon', 'Squash'],
    diagramType: 'dutch-bucket',
  },
  {
    id: 'ebb-and-flow',
    name: 'Ebb and Flow (Flood and Drain) Systems',
    shortName: 'Ebb & Flow',
    summary:
      'Watertight propagation benches periodically flood with nutrient solution to wet the base of Rockwool cubes or blocks, then drain completely back to a reservoir.',
    suitableFormats: ['Starter Plugs in open-bottom trays', 'Starter Cubes', '75 × 75 mm and 100 × 100 mm Grow Blocks'],
    unsuitableOrCaution:
      'Full-length grow slabs are rarely used on ebb-and-flow tables because top drip offers better salt flushing for long-season slab crops.',
    rootZoneDynamics:
      'Each flood cycle pushes stale air out of the Rockwool pores and draws fresh oxygen into the root zone as the bench drains.',
    irrigationNotes:
      'Flood only 10–25% of cube/block height for a short duration (typically a few minutes) so capillary wicking hydrates the cube without waterlogging the stem.',
    typicalCrops: ['Vegetable seedlings', 'Potted herbs', 'Ornamental cuttings', 'Anthurium', 'Hydrangea', 'Nursery plants'],
    diagramType: 'ebb-flow',
  },
  {
    id: 'vertical-farming',
    name: 'Vertical Farming Systems',
    shortName: 'Vertical Farming',
    summary:
      'Multi-tier indoor racks under LED lighting combine compact NFT channels, shallow flood trays, or aeroponic/drip towers for high-density production.',
    suitableFormats: ['Starter Plugs', '25 × 25 mm and 36 × 36 mm Starter Cubes (suggested sizes)', 'Custom cut strips/sheets (upon enquiry)'],
    unsuitableOrCaution:
      'Heavy 150 mm blocks and full 1000 mm slabs exceed weight and height tolerances of most multi-tier leafy-green vertical racks.',
    rootZoneDynamics:
      'Uniform cube dimensions ensure consistent seating inside automated seeding lines, LED shelf trays, and vertical tower pockets.',
    irrigationNotes:
      'Monitor airflow and relative humidity closely so cube tops do not stay overly wet under indoor LED conditions, minimizing algae growth.',
    typicalCrops: ['Lettuce', 'Basil', 'Mustard Greens', 'Pak Choi', 'Mint', 'Parsley'],
    diagramType: 'vertical',
  },
  {
    id: 'commercial-greenhouse-substrate',
    name: 'Commercial Greenhouse Substrate Cultivation',
    shortName: 'Greenhouse Slabs',
    summary:
      'High-wire or trellised commercial greenhouses cultivate fruiting and cut-flower crops on white-wrapped Rockwool slabs positioned inside elevated steel or PVC drainage gutters.',
    suitableFormats: ['Two-stage Starter Plug/Cube → Grow Block (75–150 mm) → Grow Slab (1000 × 150/200 × 75 mm suggested)'],
    unsuitableOrCaution:
      'Direct seeding into full grow slabs without starter cubes/blocks reduces uniformity and wastes greenhouse space during early propagation.',
    rootZoneDynamics:
      'Plants spend weeks in nursery grow blocks until strong roots fill the block base, then are placed onto pre-saturated slabs with precision drainage slits.',
    irrigationNotes:
      'Requires automated fertigation (EC, pH, solar radiation triggers) and drain-water collection/monitoring for consistent commercial output.',
    typicalCrops: ['Tomato', 'Cucumber', 'Capsicum', 'Strawberry', 'Rose', 'Gerbera'],
    diagramType: 'slab-greenhouse',
  },
  {
    id: 'nursery-propagation',
    name: 'Nursery Propagation Systems',
    shortName: 'Nursery Propagation',
    summary:
      'Dedicated propagation greenhouses raise uniform, clean seedlings and rooted cuttings on heated or misted benches for internal transplanting or external sale.',
    suitableFormats: ['Starter Plugs in multi-cell trays', 'Starter Cubes (25–50 mm suggested)', 'Grow Blocks (75–100 mm suggested)'],
    unsuitableOrCaution:
      'Grow slabs are not used for plug-tray nursery dispatch due to weight and root entanglement.',
    rootZoneDynamics:
      'Consistent pore structure across every plug or cube reduces uneven moisture pockets across large nursery benches.',
    irrigationNotes:
      'Use gentle misting or sub-irrigation booms during germination so seeds are not washed out of dibble holes.',
    typicalCrops: ['Vegetable seedlings', 'Flower seedlings', 'Plant cuttings', 'Ornamentals', 'Grafted rootstock'],
    diagramType: 'nursery',
  },
];
