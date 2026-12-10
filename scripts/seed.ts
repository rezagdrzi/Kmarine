import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const J = (v: unknown) => JSON.stringify(v);

async function main() {
  console.log('Seeding ABC Marine Spare Part...');

  // Settings
  await db.settings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      siteName: 'ABC Marine Spare Part',
      tagline: 'Your Trusted Marine Spare Parts Partner Worldwide',
      email: 'sales@abcmarine.com',
      phone: '+971 4 555 0199',
      phone2: '+971 4 555 0200',
      address: 'Office 2103, Dubai Maritime City',
      city: 'Dubai',
      country: 'United Arab Emirates',
      hours: 'Sat - Thu: 8:30 - 18:00 (GST)',
      whatsapp: '+971555550199',
      linkedin: 'https://www.linkedin.com/company/abc-marine',
      facebook: 'https://www.facebook.com/abcmarine',
      instagram: 'https://www.instagram.com/abcmarine',
      youtube: 'https://www.youtube.com/@abcmarine',
    },
  });

  // Brands
  const brands = [
    { name: 'MAN Energy Solutions', slug: 'man-energy', country: 'Germany' },
    { name: 'Wärtsilä', slug: 'wartsila', country: 'Finland' },
    { name: 'Caterpillar Marine', slug: 'caterpillar-marine', country: 'USA' },
    { name: 'Alfa Laval', slug: 'alfa-laval', country: 'Sweden' },
    { name: 'Parker Hannifin', slug: 'parker', country: 'USA' },
    { name: 'Johnson Controls', slug: 'johnson-controls', country: 'USA' },
    { name: 'Hamworthy', slug: 'hamworthy', country: 'UK' },
    { name: 'Sulzer', slug: 'sulzer', country: 'Switzerland' },
    { name: 'Bosch Rexroth', slug: 'bosch-rexroth', country: 'Germany' },
    { name: 'ABB Marine', slug: 'abb-marine', country: 'Switzerland' },
  ];
  for (const b of brands) {
    await db.brand.upsert({
      where: { slug: b.slug },
      update: {},
      create: { ...b },
    });
  }
  const brandMap: Record<string, string> = {};
  for (const b of await db.brand.findMany()) brandMap[b.slug] = b.id;

  // Categories
  const cats = [
    { name: 'Main Engine Parts', slug: 'engine-parts', icon: 'Cog', image: '/images/categories/engine-parts.jpg',
      description: 'Genuine and OEM-equivalent spare parts for two-stroke and four-stroke marine main propulsion engines — pistons, liners, bearings, fuel injection, turbochargers and overhaul kits.',
      order: 1, featured: true },
    { name: 'Auxiliary Engine Parts', slug: 'auxiliary-engine', icon: 'Wrench', image: '/images/categories/engine-parts.jpg',
      description: 'Comprehensive spare parts for marine auxiliary / genset engines including filters, injectors, gaskets, cylinder heads and overhaul kits for popular makes.',
      order: 2, featured: true },
    { name: 'Pumps & Valves', slug: 'pumps-valves', icon: 'Gauge', image: '/images/categories/pumps-valves.jpg',
      description: 'Centrifugal, gear, screw and positive displacement pumps plus bronze and steel sea water valves, gauges and strainers for all shipboard systems.',
      order: 3, featured: true },
    { name: 'Filters & Separators', slug: 'filters-separators', icon: 'Filter', image: '/images/categories/filters.jpg',
      description: 'Lube, fuel and air filters, oily water separators, plate heat exchangers and fresh water generators for compliant, efficient operation.',
      order: 4, featured: true },
    { name: 'Electrical & Power', slug: 'electrical-power', icon: 'Zap', image: '/images/categories/electrical.jpg',
      description: 'Alternators, switchboard components, circuit breakers, motors, batteries and cable for reliable shipboard power generation and distribution.',
      order: 5, featured: true },
    { name: 'Navigation & Communication', slug: 'navigation-comms', icon: 'Radar', image: '/images/categories/navigation.jpg',
      description: 'Radar scanners, GPS plotters, AIS transponders, VHF radios, echo sounders and GMDSS equipment from leading maritime electronics brands.',
      order: 6, featured: true },
    { name: 'Safety & Lifesaving', slug: 'safety-lifesaving', icon: 'ShieldCheck', image: '/images/categories/safety.jpg',
      description: 'Life rafts, lifejackets, immersion suits, fire detection, extinguishers, breathing apparatus and pyrotechnics to meet SOLAS requirements.',
      order: 7, featured: true },
    { name: 'Deck & Mooring', slug: 'deck-mooring', icon: 'Anchor', image: '/images/categories/anchors.jpg',
      description: 'Anchors, chains, windlasses, winches, mooring ropes, hawsers and deck hardware for safe anchoring and berthing operations.',
      order: 8, featured: true },
    { name: 'Compressors & Air', slug: 'compressors-air', icon: 'Wind', image: '/images/categories/pumps-valves.jpg',
      description: 'Main and starting air compressors, air receivers, air dryers, filters and control valves for compressed air systems on board.',
      order: 9, featured: false },
    { name: 'HVAC & Refrigeration', slug: 'hvac-refrigeration', icon: 'ThermometerSnowflake', image: '/images/categories/electrical.jpg',
      description: 'Refrigeration compressors, condensers, AC handlers, chillers and climate control spares for provision and cargo systems.',
      order: 10, featured: false },
  ];
  for (const c of cats) {
    await db.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: { ...c },
    });
  }
  const catMap: Record<string, string> = {};
  for (const c of await db.category.findMany()) catMap[c.slug] = c.id;

  // Services
  const services = [
    { title: 'Global Procurement', slug: 'global-procurement', icon: 'Globe', order: 1,
      description: 'A single point of contact to source any marine spare part worldwide. Our procurement team negotiates pricing, manages OEM and aftermarket suppliers, and secures hard-to-find items within tight deadlines.',
      features: ['OEM & aftermarket sourcing','24/7 RFQ response','Competitive pricing','Hard-to-find specialist parts'] },
    { title: 'Worldwide Delivery', slug: 'worldwide-delivery', icon: 'Ship', order: 2,
      description: 'Express air freight, sea freight and bonded warehouse dispatch to any port or vessel worldwide. We handle export documentation, dangerous goods packing and on-board delivery.',
      features: ['Air & sea freight','Bonded warehousing','DG packing & labeling','On-board courier service'] },
    { title: 'Quality Inspection', slug: 'quality-inspection', icon: 'ShieldCheck', order: 3,
      description: 'Every shipment passes through a multi-stage QC process: visual, dimensional, material and function checks. Certificates of conformity and origin are supplied on request.',
      features: ['Dimensional verification','Material test reports','Conformity certificates','Pre-shipment photos'] },
    { title: 'Technical Support', slug: 'technical-support', icon: 'Headphones', order: 4,
      description: 'Certified marine engineers provide remote and on-site technical support for installation, troubleshooting and commissioning of spare parts and systems.',
      features: ['Remote troubleshooting','On-site supervision','Commissioning assistance','Repair & retrofit advice'] },
    { title: 'Inventory Management', slug: 'inventory-management', icon: 'Boxes', order: 5,
      description: 'Consignment stock and vendor-managed inventory programs to keep your vessels sailing. We hold critical spares at our warehouses ready for immediate dispatch.',
      features: ['Consignment stock','VMI programs','Critical spares pooling','Real-time stock visibility'] },
    { title: 'Aftermarket Solutions', slug: 'aftermarket-solutions', icon: 'Settings', order: 6,
      description: 'Cost-effective OEM-equivalent and reconditioned alternatives for budget-sensitive operators, backed by warranty and performance guarantees.',
      features: ['OEM-equivalent parts','Factory reconditioned','Performance warranty','Cost reduction analysis'] },
  ];
  for (const s of services) {
    await db.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...s, features: J(s.features) },
    });
  }

  // Testimonials
  const testimonials = [
    { name: 'Capt. Ragnar Sigurdsson', role: 'Fleet Manager', company: 'Nordic Bulk Shipping',
      content: 'ABC Marine delivered a complete main engine overhaul kit to our vessel in Rotterdam within 48 hours. Their documentation and packing quality are second to none.', rating: 5, order: 1 },
    { name: 'Aisha Al-Mansouri', role: 'Procurement Director', company: 'Gulf Container Lines',
      content: 'Their VMI program reduced our critical spares stockouts to zero and cut procurement overhead by 30%. A genuinely reliable partner.', rating: 5, order: 2 },
    { name: 'Mikhail Volkov', role: 'Chief Engineer', company: 'Pacific Tankers Ltd',
      content: 'We had a turbocharger failure mid-ocean. ABC Marine air-freighted a reconditioned unit to the next port of call. Saved us a week of downtime.', rating: 5, order: 3 },
    { name: 'Priya Nair', role: 'Technical Superintendent', company: 'EcoShip Management',
      content: 'Excellent technical advice on selecting aftermarket alternatives. They understood our budget constraints without compromising on quality.', rating: 4, order: 4 },
  ];
  for (const t of testimonials) {
    await db.testimonial.upsert({
      where: { id: t.name },
      update: {},
      create: { ...t, id: t.name },
    });
  }

  // Products
  const products = [
    {
      name: 'Marine Two-Stroke Engine Piston Crown', slug: 'piston-crown-2s', sku: 'ABC-ENG-PC-2001',
      categorySlug: 'engine-parts', brandSlug: 'man-energy', image: '/images/products/piston.jpg',
      shortDescription: 'Forged steel piston crown for large two-stroke marine diesel engines, precision-machined to OEM tolerances.',
      description: 'A premium forged-steel piston crown engineered for large two-stroke marine diesel propulsion engines. Manufactured from high-grade heat-resistant alloy steel and precision-machined to OEM dimensional tolerances, this piston crown delivers excellent resistance to thermal fatigue, creep and abrasive wear under continuous heavy-fuel operation. Each unit is supplied crack-tested, with material certification and full traceability documentation.',
      partNumber: 'MAN-PC-5080', origin: 'Germany', weight: '48 kg', dimensions: 'Ø600 × 420 mm', leadTime: '5-7 days ex-works',
      inStock: true, stockQty: 14, featured: true, price: 'On Request', rating: 4.8, reviewCount: 23, order: 1,
      specs: [{ key: 'Engine type', value: 'Two-stroke low speed' }, { key: 'Material', value: 'Forged heat-resistant alloy steel' }, { key: 'Bore', value: '600 mm' }, { key: 'Certification', value: 'DNV, ABS, LR' }, { key: 'Crack test', value: 'Ultrasonic + dye penetrant' }],
      applications: ['Container vessels','Bulk carriers','Tankers'], certifications: ['DNV','ABS','LR','BV'],
      tags: ['piston','engine','overhaul','two-stroke'],
    },
    {
      name: 'Marine Fuel Injector Nozzle', slug: 'fuel-injector-nozzle', sku: 'ABC-ENG-FI-1102',
      categorySlug: 'engine-parts', brandSlug: 'wartsila', image: '/images/products/fuel-injector.jpg',
      shortDescription: 'Precision fuel injector nozzle for medium-speed four-stroke marine diesel engines.',
      description: 'High-precision fuel injector nozzle manufactured to OEM specifications for medium-speed four-stroke marine diesel engines. The nozzle tip is ground and lapped to micron tolerances to ensure optimal spray pattern, fuel atomization and combustion efficiency. Compatible with heavy fuel oil and marine gas oil operation. Supplied flow-tested with calibration report.',
      partNumber: 'WTS-FI-2290', origin: 'Finland', weight: '0.6 kg', dimensions: 'Ø28 × 95 mm', leadTime: '3-5 days',
      inStock: true, stockQty: 80, featured: true, price: 'On Request', rating: 4.7, reviewCount: 41, order: 2,
      specs: [{ key: 'Engine type', value: 'Four-stroke medium speed' }, { key: 'Tip', value: 'Lapped multi-hole' }, { key: 'Opening pressure', value: '320 bar' }, { key: 'Fuel', value: 'HFO / MGO' }],
      applications: ['Auxiliary engines','Gensets','Main propulsion'], certifications: ['CCS','DNV'],
      tags: ['injector','fuel','nozzle'],
    },
    {
      name: 'Centrifugal Sea Water Cooling Pump', slug: 'centrifugal-sea-water-pump', sku: 'ABC-PMP-CP-3301',
      categorySlug: 'pumps-valves', brandSlug: 'parker', image: '/images/products/centrifugal-pump.jpg',
      shortDescription: 'Vertical in-line centrifugal pump for sea water cooling service, bronze impeller, mechanical seal.',
      description: 'A robust vertical in-line centrifugal pump designed for sea water cooling service on board merchant vessels. Features a cast-bronze impeller, stainless steel shaft, mechanical seal and epoxy-coated cast iron casing for corrosion resistance in marine environments. Rated for continuous duty with easy maintenance and readily available spares.',
      partNumber: 'PKR-CP-7710', origin: 'USA', weight: '62 kg', dimensions: 'Ø220 × 480 mm', leadTime: '7-10 days',
      inStock: true, stockQty: 9, featured: true, price: 'On Request', rating: 4.6, reviewCount: 18, order: 3,
      specs: [{ key: 'Flow rate', value: '120 m³/h' }, { key: 'Head', value: '35 m' }, { key: 'Impeller', value: 'Cast bronze Cu3' }, { key: 'Seal', value: 'Silicon carbide mechanical' }, { key: 'Motor', value: '15 kW, 440V, 60Hz' }],
      applications: ['Sea water cooling','Ballast','Fire main'], certifications: ['DNV','ABS'],
      tags: ['pump','cooling','sea water','centrifugal'],
    },
    {
      name: 'Bronze Sea Water Globe Valve', slug: 'bronze-sea-water-globe-valve', sku: 'ABC-VLV-GV-4101',
      categorySlug: 'pumps-valves', brandSlug: 'parker', image: '/images/products/sea-water-valve.jpg',
      shortDescription: 'DN50 bronze globe valve with flanged ends, rated for sea water service.',
      description: 'A marine-grade bronze globe valve engineered for sea water and general shipboard fluid service. Flanged ends to JIS/ANSI standards, renewable seat and disc, and a rugged handwheel for manual operation. Corrosion-resistant bronze construction ensures long service life in the harshest marine environments.',
      partNumber: 'PKR-GV-5050', origin: 'USA', weight: '8.2 kg', dimensions: 'DN50, PN16', leadTime: '2-4 days',
      inStock: true, stockQty: 120, featured: true, price: 'On Request', rating: 4.5, reviewCount: 32, order: 4,
      specs: [{ key: 'Size', value: 'DN50 (2")' }, { key: 'Rating', value: 'PN16' }, { key: 'Body', value: 'Naval bronze' }, { key: 'Ends', value: 'Flanged JIS 10K' }, { key: 'Operation', value: 'Manual handwheel' }],
      applications: ['Sea water lines','Cooling','Bilge'], certifications: ['LR','DNV','ABS'],
      tags: ['valve','globe','sea water','bronze'],
    },
    {
      name: 'Marine Engine Lube Oil Filter', slug: 'lube-oil-filter', sku: 'ABC-FLT-LO-5201',
      categorySlug: 'filters-separators', brandSlug: 'alfa-laval', image: '/images/products/oil-filter.jpg',
      shortDescription: 'Spin-on lube oil filter cartridge for medium-speed marine engines, high dirt-holding capacity.',
      description: 'A high-performance spin-on lube oil filter cartridge designed for medium-speed marine diesel engines. Features a multi-layer synthetic media with high dirt-holding capacity, burst-resistant steel shell and reliable anti-drainback valve. Direct OEM-equivalent fitment for scheduled filter changes. Sold individually or in economical overhaul packs.',
      partNumber: 'AL-LO-5510', origin: 'Sweden', weight: '1.8 kg', dimensions: 'Ø96 × 210 mm', leadTime: '1-3 days',
      inStock: true, stockQty: 240, featured: true, price: 'On Request', rating: 4.7, reviewCount: 56, order: 5,
      specs: [{ key: 'Type', value: 'Spin-on cartridge' }, { key: 'Media', value: 'Synthetic multi-layer' }, { key: 'Micron rating', value: '10 µm' }, { key: 'Bypass', value: '2.5 bar' }],
      applications: ['Auxiliary engines','Main engine lube'], certifications: ['CCS','DNV'],
      tags: ['filter','lube','maintenance'],
    },
    {
      name: 'Marine Alternator 250 kVA', slug: 'marine-alternator-250kva', sku: 'ABC-ELE-AL-6201',
      categorySlug: 'electrical-power', brandSlug: 'abb-marine', image: '/images/products/alternator.jpg',
      shortDescription: 'Self-excited marine alternator, 250 kVA, 440V, 60Hz, IP23 marine construction.',
      description: 'A self-excited brushless marine alternator rated 250 kVA, 440V, 60Hz, designed for marine genset duty. Features an IP23 drip-proof marine construction, class H insulation, AVR for stable voltage regulation, and heavy-duty bearings for prolonged operation in roll/pitch conditions. Supplied with terminal box and marine-type cable glands.',
      partNumber: 'ABB-AL-2510', origin: 'Switzerland', weight: '780 kg', dimensions: '1100 × 700 × 750 mm', leadTime: '10-15 days',
      inStock: true, stockQty: 3, featured: true, price: 'On Request', rating: 4.6, reviewCount: 12, order: 6,
      specs: [{ key: 'Power', value: '250 kVA' }, { key: 'Voltage', value: '440V' }, { key: 'Frequency', value: '60 Hz' }, { key: 'Protection', value: 'IP23' }, { key: 'Insulation', value: 'Class H' }],
      applications: ['Gensets','Power generation'], certifications: ['DNV','LR','ABS'],
      tags: ['alternator','power','generator'],
    },
    {
      name: 'SOLAS Lifebuoy with Light', slug: 'solas-lifebuoy-light', sku: 'ABC-SAF-LB-7101',
      categorySlug: 'safety-lifesaving', brandSlug: 'hamworthy', image: '/images/products/lifebuoy.jpg',
      shortDescription: 'SOLAS-approved lifebuoy with retro-reflective tape and self-igniting light.',
      description: 'A SOLAS-compliant lifebuoy manufactured from rugged polyethylene with internal closed-cell foam, fitted with SOLAS-grade retro-reflective tape and a self-igniting, water-activated light. Designed for immediate deployment in man-overboard emergencies and certified to international lifesaving equipment regulations.',
      partNumber: 'HW-LB-9001', origin: 'UK', weight: '2.5 kg', dimensions: 'Ø760 mm', leadTime: '1-3 days',
      inStock: true, stockQty: 60, featured: true, price: 'On Request', rating: 4.9, reviewCount: 28, order: 7,
      specs: [{ key: 'Standard', value: 'SOLAS Chapter III' }, { key: 'Diameter', value: '760 mm' }, { key: 'Light', value: 'Self-igniting, >2 cd, 6 h' }, { key: 'Tape', value: 'SOLAS retro-reflective' }],
      applications: ['Man overboard','Emergency'], certifications: ['SOLAS','MED','USCG'],
      tags: ['safety','lifebuoy','solas'],
    },
    {
      name: 'Stockless Anchor 3000 kg', slug: 'stockless-anchor-3000kg', sku: 'ABC-DEC-AN-8101',
      categorySlug: 'deck-mooring', brandSlug: 'sulzer', image: '/images/products/anchor.jpg',
      shortDescription: 'Class-approved stockless bower anchor, 3000 kg, forged steel, ready to stow in hawse pipe.',
      description: 'A class-approved stockless bower anchor weighing 3000 kg, manufactured from forged steel and machined for smooth stowage in the hawse pipe. Supplied with certificate of approval from major classification societies. Ideal for large commercial vessels requiring reliable holding power and easy handling.',
      partNumber: 'SLZ-AN-3010', origin: 'Switzerland', weight: '3000 kg', dimensions: 'L 2800 mm', leadTime: '15-20 days',
      inStock: false, stockQty: 0, featured: true, price: 'On Request', rating: 4.8, reviewCount: 8, order: 8,
      specs: [{ key: 'Type', value: 'Stockless' }, { key: 'Weight', value: '3000 kg' }, { key: 'Material', value: 'Forged steel' }, { key: 'Approval', value: 'LR, DNV, ABS' }],
      applications: ['Bower anchor','Commercial vessels'], certifications: ['LR','DNV','ABS'],
      tags: ['anchor','deck','mooring'],
    },
    {
      name: 'Marine Plate Heat Exchanger', slug: 'marine-plate-heat-exchanger', sku: 'ABC-FLT-HE-5301',
      categorySlug: 'filters-separators', brandSlug: 'alfa-laval', image: '/images/products/heat-exchanger.jpg',
      shortDescription: 'Brazed plate heat exchanger for fresh water / sea water cooling duties, compact and efficient.',
      description: 'A compact brazed plate heat exchanger designed for marine fresh-water / sea-water cooling duties. Offers high thermal efficiency in a small footprint, with stainless steel plates and copper-brazed joints rated for marine service. Suitable for engine jacket water cooling, oil cooling and HVAC applications.',
      partNumber: 'AL-HE-3010', origin: 'Sweden', weight: '14 kg', dimensions: '520 × 200 × 180 mm', leadTime: '4-7 days',
      inStock: true, stockQty: 22, featured: false, price: 'On Request', rating: 4.7, reviewCount: 19, order: 9,
      specs: [{ key: 'Type', value: 'Brazed plate' }, { key: 'Plates', value: 'Stainless 316' }, { key: 'Duty', value: 'FW / SW cooling' }, { key: 'Max pressure', value: '30 bar' }],
      applications: ['Engine cooling','Oil cooling','HVAC'], certifications: ['DNV','CCS'],
      tags: ['heat exchanger','cooling'],
    },
    {
      name: 'X-Band Radar Scanner Antenna', slug: 'x-band-radar-scanner', sku: 'ABC-NAV-RD-9101',
      categorySlug: 'navigation-comms', brandSlug: 'abb-marine', image: '/images/products/radar.jpg',
      shortDescription: 'X-band marine radar scanner antenna, 4-foot slotted waveguide, IMO compliant.',
      description: 'An X-band marine radar scanner antenna with a 4-foot slotted waveguide array, designed for integration with IMO-compliant marine radar systems. Features a ruggedised, IP66 weatherproof housing, low-noise receiver and high reliability for long-range target detection and collision avoidance.',
      partNumber: 'ABB-RD-4410', origin: 'Japan', weight: '18 kg', dimensions: '1240 × 210 × 320 mm', leadTime: '7-14 days',
      inStock: true, stockQty: 5, featured: false, price: 'On Request', rating: 4.6, reviewCount: 11, order: 10,
      specs: [{ key: 'Band', value: 'X-band (9 GHz)' }, { key: 'Array', value: '4 ft slotted waveguide' }, { key: 'Beamwidth', value: '1.9° H / 22° V' }, { key: 'Enclosure', value: 'IP66' }],
      applications: ['Collision avoidance','Navigation'], certifications: ['IMO','IEC','DNV'],
      tags: ['radar','navigation','x-band'],
    },
    {
      name: 'Marine Air Compressor 25 bar', slug: 'marine-air-compressor-25bar', sku: 'ABC-CMP-AC-0101',
      categorySlug: 'compressors-air', brandSlug: 'sulzer', image: '/images/products/compressor.jpg',
      shortDescription: 'Three-stage reciprocating marine air compressor, 25 bar starting air, water-cooled.',
      description: 'A robust three-stage reciprocating marine air compressor rated for 25 bar starting air service. Water-cooled cylinders with intercoolers, oil-lubricated running gear and a marine-grade electric motor. Designed for continuous duty in ship engine rooms with easy access for scheduled maintenance.',
      partNumber: 'SLZ-AC-2501', origin: 'Germany', weight: '420 kg', dimensions: '1400 × 900 × 1100 mm', leadTime: '10-20 days',
      inStock: true, stockQty: 4, featured: false, price: 'On Request', rating: 4.5, reviewCount: 7, order: 11,
      specs: [{ key: 'Type', value: '3-stage reciprocating' }, { key: 'Pressure', value: '25 bar' }, { key: 'FAD', value: '60 m³/h' }, { key: 'Cooling', value: 'Fresh water' }, { key: 'Motor', value: '11 kW, 440V' }],
      applications: ['Starting air','Control air','Service air'], certifications: ['DNV','LR'],
      tags: ['compressor','air','starting'],
    },
    {
      name: 'Mooring Winch 15 Tonne', slug: 'mooring-winch-15t', sku: 'ABC-DEC-WN-8201',
      categorySlug: 'deck-mooring', brandSlug: 'bosch-rexroth', image: '/images/products/winch.jpg',
      shortDescription: 'Electro-hydraulic mooring winch, 15 tonne line pull, warping head, band brake.',
      description: 'An electro-hydraulic mooring winch rated for 15 tonne line pull, fitted with a warping head, automatic band brake and emergency release. Built to withstand severe sea conditions with corrosion-proof coating and heavy-duty bearings. Supplied with hydraulic power unit and local control station.',
      partNumber: 'BR-WN-1501', origin: 'Germany', weight: '3200 kg', dimensions: '2400 × 1500 × 1600 mm', leadTime: '20-30 days',
      inStock: false, stockQty: 0, featured: false, price: 'On Request', rating: 4.4, reviewCount: 5, order: 12,
      specs: [{ key: 'Type', value: 'Electro-hydraulic' }, { key: 'Line pull', value: '15 t' }, { key: 'Drum', value: 'Ø650 × 750 mm' }, { key: 'Brake', value: 'Automatic band, 80% BL' }, { key: 'Control', value: 'Local + remote' }],
      applications: ['Mooring','Warping','Towing'], certifications: ['DNV','ABS','LR'],
      tags: ['winch','deck','mooring'],
    },
    {
      name: 'Auxiliary Engine Cylinder Head', slug: 'aux-engine-cylinder-head', sku: 'ABC-ENG-CH-1103',
      categorySlug: 'auxiliary-engine', brandSlug: 'caterpillar-marine', image: '/images/products/piston.jpg',
      shortDescription: 'Reconditioned cylinder head for medium-speed auxiliary diesel engines, pressure-tested.',
      description: 'A factory-reconditioned cylinder head for medium-speed marine auxiliary diesel engines. Each unit is fully dismantled, crack-tested, valve seat and guide replaced, and pressure-tested before dispatch. Cost-effective alternative to a new head, backed by a 12-month warranty.',
      partNumber: 'CAT-CH-3306', origin: 'USA', weight: '38 kg', dimensions: '450 × 320 × 220 mm', leadTime: '5-10 days',
      inStock: true, stockQty: 8, featured: true, price: 'On Request', rating: 4.6, reviewCount: 15, order: 13,
      specs: [{ key: 'Condition', value: 'Reconditioned' }, { key: 'Warranty', value: '12 months' }, { key: 'Valves', value: 'Inlet + exhaust replaced' }, { key: 'Test', value: 'Hydro 1.5× working pressure' }],
      applications: ['Auxiliary engines','Gensets'], certifications: ['CCS','DNV'],
      tags: ['cylinder head','auxiliary','reconditioned'],
    },
    {
      name: 'Marine Insulated Immersion Suit', slug: 'immersion-suit', sku: 'ABC-SAF-IS-7201',
      categorySlug: 'safety-lifesaving', brandSlug: 'johnson-controls', image: '/images/products/lifebuoy.jpg',
      shortDescription: 'SOLAS insulated immersion suit for extreme cold water, integrated buoyancy and light.',
      description: 'A SOLAS-compliant insulated immersion suit designed for survival in extreme cold water. Features closed-cell thermal insulation, integrated buoyancy, retro-reflective tape, water-activated light and buddy line. Allows quick donning in under 2 minutes and is supplied in a storage bag with regular servicing schedule.',
      partNumber: 'JC-IS-5500', origin: 'Norway', weight: '4.2 kg', dimensions: 'One size adult', leadTime: '3-7 days',
      inStock: true, stockQty: 45, featured: true, price: 'On Request', rating: 4.9, reviewCount: 22, order: 14,
      specs: [{ key: 'Standard', value: 'SOLAS / LSA Code' }, { key: 'Thermal', value: 'Insulated neoprene' }, { key: 'Light', value: 'Self-igniting' }, { key: 'Donning time', value: '< 2 min' }],
      applications: ['Cold water survival','Abandon ship'], certifications: ['SOLAS','MED','USCG'],
      tags: ['safety','immersion suit','solas'],
    },
    {
      name: 'Turbocharger Cartridge', slug: 'turbocharger-cartridge', sku: 'ABC-ENG-TC-2002',
      categorySlug: 'engine-parts', brandSlug: 'abb-marine', image: '/images/products/alternator.jpg',
      shortDescription: 'Drop-in turbocharger cartridge assembly for two-stroke main engines, balanced.',
      description: 'A factory-balanced turbocharger cartridge assembly for large two-stroke marine diesel propulsion engines. The complete rotating assembly — compressor wheel, turbine wheel, shaft and bearings — is dynamically balanced and crack-tested, enabling a fast in-situ change-out without removing the full turbocharger housing. Supplied with balance report and traceability documentation.',
      partNumber: 'ABB-TC-8100', origin: 'Switzerland', weight: '320 kg', dimensions: 'Ø980 × 1200 mm', leadTime: '7-14 days',
      inStock: true, stockQty: 4, featured: false, price: 'On Request', rating: 4.7, reviewCount: 9, order: 15,
      specs: [{ key: 'Type', value: 'Single-stage axial' }, { key: 'Engine type', value: 'Two-stroke low speed' }, { key: 'Balance', value: 'ISO 1940 G2.5' }, { key: 'Test', value: 'Overspeed 110%' }],
      applications: ['Main propulsion','Two-stroke engines'], certifications: ['DNV','ABS','LR'],
      tags: ['turbocharger','engine','overhaul'],
    },
    {
      name: 'Cylinder Liner - Two Stroke', slug: 'cylinder-liner-2s', sku: 'ABC-ENG-CL-2003',
      categorySlug: 'engine-parts', brandSlug: 'man-energy', image: '/images/products/piston.jpg',
      shortDescription: 'Centrifugally cast cylinder liner for two-stroke marine diesel engines.',
      description: 'A centrifugally cast grey-iron cylinder liner for large two-stroke marine diesel engines. Hardened running surface with honed finish for optimal ring wear characteristics and lubrication retention. Supplied crack-tested with dimensional inspection report and material certification.',
      partNumber: 'MAN-CL-6100', origin: 'Germany', weight: '520 kg', dimensions: 'Ø840 × 2400 mm', leadTime: '10-20 days',
      inStock: true, stockQty: 6, featured: false, price: 'On Request', rating: 4.6, reviewCount: 7, order: 16,
      specs: [{ key: 'Material', value: 'Centrifugal cast grey iron' }, { key: 'Bore', value: '840 mm' }, { key: 'Hardness', value: '220 HB' }, { key: 'Finish', value: 'Plateau honed' }],
      applications: ['Main propulsion','Two-stroke engines'], certifications: ['DNV','ABS','LR'],
      tags: ['cylinder liner','engine','two-stroke'],
    },
    {
      name: 'Fresh Water Generator 25 T/day', slug: 'fresh-water-generator-25t', sku: 'ABC-FLT-FW-5302',
      categorySlug: 'filters-separators', brandSlug: 'alfa-laval', image: '/images/products/heat-exchanger.jpg',
      shortDescription: 'Low-temperature distillation fresh water generator, 25 tonne/day output.',
      description: 'A low-temperature vacuum distillation fresh water generator producing up to 25 tonnes of potable water per day from sea water, using waste heat from the main engine jacket water. Titanium-plate evaporator, reliable ejector vacuum system, and salinity monitoring with automatic diversion to bilge on exceedance. Compact and easy to maintain.',
      partNumber: 'AL-FW-2510', origin: 'Sweden', weight: '1800 kg', dimensions: '3200 × 1400 × 2100 mm', leadTime: '15-25 days',
      inStock: true, stockQty: 2, featured: false, price: 'On Request', rating: 4.5, reviewCount: 6, order: 17,
      specs: [{ key: 'Capacity', value: '25 t/day' }, { key: 'Type', value: 'LT vacuum distillation' }, { key: 'Heat source', value: 'Jacket water 80°C' }, { key: 'Salinity', value: '< 5 ppm' }],
      applications: ['Potable water','Domestic supply'], certifications: ['DNV','LR'],
      tags: ['fresh water','distillation','potable'],
    },
    {
      name: 'Oily Water Separator 15 ppm', slug: 'oily-water-separator-15ppm', sku: 'ABC-FLT-OW-5303',
      categorySlug: 'filters-separators', brandSlug: 'alfa-laval', image: '/images/products/oil-filter.jpg',
      shortDescription: 'MEPC.107(49) compliant oily water separator with 15 ppm bilge alarm.',
      description: 'A MARPOL-compliant oily water separator rated for 15 ppm discharge quality, meeting MEPC.107(49). Coalescence plate pack technology with an integrated 15 ppm bilge alarm and automatic three-way valve that diverts over-limit effluent back to the bilge. Compact, low-maintenance and class-approved.',
      partNumber: 'AL-OW-1500', origin: 'Sweden', weight: '480 kg', dimensions: '1200 × 800 × 1400 mm', leadTime: '7-14 days',
      inStock: true, stockQty: 7, featured: false, price: 'On Request', rating: 4.7, reviewCount: 13, order: 18,
      specs: [{ key: 'Standard', value: 'MEPC.107(49)' }, { key: 'Capacity', value: '2.5 m³/h' }, { key: 'Discharge', value: '≤ 15 ppm' }, { key: 'Alarm', value: '15 ppm bilge monitor' }],
      applications: ['Bilge water','MARPOL compliance'], certifications: ['DNV','ABS','LR','IMO'],
      tags: ['separator','oily water','marpol'],
    },
    {
      name: 'Marine Switchboard Section', slug: 'marine-switchboard-section', sku: 'ABC-ELE-SB-6202',
      categorySlug: 'electrical-power', brandSlug: 'abb-marine', image: '/images/products/alternator.jpg',
      shortDescription: 'Marine main switchboard section with ACB, instruments and protection relays.',
      description: 'A marine main switchboard section for generator control, featuring an air circuit breaker, multifunction protection relay, power metering, synchronising panel and phase current/voltage indicators. IP42 steel enclosure with front access for inspection and rear cabling. Built and tested to IEC 61439 marine requirements.',
      partNumber: 'ABB-SB-4400', origin: 'Switzerland', weight: '650 kg', dimensions: '1000 × 600 × 2200 mm', leadTime: '20-30 days',
      inStock: false, stockQty: 0, featured: false, price: 'On Request', rating: 4.4, reviewCount: 4, order: 19,
      specs: [{ key: 'Voltage', value: '440V, 3-phase, 60Hz' }, { key: 'Breaker', value: 'ACB 2500A' }, { key: 'Protection', value: 'Multi-function relay' }, { key: 'Enclosure', value: 'IP42' }],
      applications: ['Power distribution','Generator control'], certifications: ['DNV','LR','ABS','IEC'],
      tags: ['switchboard','electrical','power'],
    },
    {
      name: 'EPIRB - Emergency Position Beacon', slug: 'epirb-emergency-beacon', sku: 'ABC-SAF-EP-7202',
      categorySlug: 'safety-lifesaving', brandSlug: 'hamworthy', image: '/images/products/lifebuoy.jpg',
      shortDescription: 'Float-free 406 MHz EPIRB with GPS, SOLAS and IMO compliant.',
      description: 'A SOLAS-compliant float-free 406 MHz satellite Emergency Position Indicating Radio Beacon (EPIRB) with integrated GPS for precise vessel distress alerting via the COSPAS-SARSAT system. Automatic release bracket, 48-hour operation, self-test facility and 5-year battery. Registered to vessel MMSI before dispatch.',
      partNumber: 'HW-EP-4060', origin: 'UK', weight: '2.1 kg', dimensions: 'Ø180 × 380 mm', leadTime: '3-7 days',
      inStock: true, stockQty: 25, featured: false, price: 'On Request', rating: 4.8, reviewCount: 14, order: 20,
      specs: [{ key: 'Frequency', value: '406.028 MHz + 121.5 Hz' }, { key: 'Operation', value: '48 h min' }, { key: 'GPS', value: 'Integrated' }, { key: 'Battery', value: '5 years' }],
      applications: ['Distress alerting','SOLAS'], certifications: ['SOLAS','COSPAS-SARSAT','MED'],
      tags: ['safety','epirb','distress'],
    },
    {
      name: 'Mooring Rope - UHMWPE 48mm', slug: 'mooring-rope-uhmwpe-48mm', sku: 'ABC-DEC-MR-8202',
      categorySlug: 'deck-mooring', brandSlug: 'sulzer', image: '/images/products/anchor.jpg',
      shortDescription: 'High-strength UHMWPE mooring rope, 48mm, low elongation, abrasion resistant.',
      description: 'A high-performance UHMWPE (Dyneema-equivalent) mooring rope of 48mm diameter, offering extremely high strength-to-weight ratio with low elongation and excellent abrasion and UV resistance. Supplied with spliced eye terminations and protected in a flexible jacket. Ideal substitute for wire-rope moorings on large vessels.',
      partNumber: 'SLZ-MR-4800', origin: 'Netherlands', weight: '0.42 kg/m', dimensions: '48 mm Ø, 200 m', leadTime: '5-10 days',
      inStock: true, stockQty: 12, featured: false, price: 'On Request', rating: 4.6, reviewCount: 10, order: 21,
      specs: [{ key: 'Material', value: 'UHMWPE 12-strand' }, { key: 'Diameter', value: '48 mm' }, { key: 'MBL', value: '1,400 kN' }, { key: 'Treatment', value: 'Abrasion jacket' }],
      applications: ['Mooring','Towing','Lifting'], certifications: ['DNV','LR'],
      tags: ['rope','mooring','deck'],
    },
    {
      name: 'VHF Marine Radio DSC', slug: 'vhf-marine-radio-dsc', sku: 'ABC-NAV-VH-9102',
      categorySlug: 'navigation-comms', brandSlug: 'abb-marine', image: '/images/products/radar.jpg',
      shortDescription: 'VHF marine transceiver with Class D DSC, ITU-R M.493 compliant.',
      description: 'A VHF marine transceiver with Class D Digital Selective Calling (DSC) for ITU-R M.493 distress, urgency and safety calling. Features 25W transmit power, dual/tri-watch, programmable channels and a backlit display. Supplied with fist microphone, mounting bracket and antenna coax connection. ITU-R M.493 and ITU-R M.1371 compliant.',
      partNumber: 'ABB-VH-2500', origin: 'Japan', weight: '2.8 kg', dimensions: '230 × 90 × 150 mm', leadTime: '2-5 days',
      inStock: true, stockQty: 30, featured: false, price: 'On Request', rating: 4.7, reviewCount: 18, order: 22,
      specs: [{ key: 'Channels', value: 'International, US, Canada' }, { key: 'Power', value: '1 / 25 W' }, { key: 'DSC', value: 'Class D' }, { key: 'Standard', value: 'ITU-R M.493 / M.1371' }],
      applications: ['Bridge comms','GMDSS A1'], certifications: ['IMO','IEC','DNV'],
      tags: ['vhf','radio','comms'],
    },
    {
      name: 'Bilge Pump - Self-Priming', slug: 'bilge-pump-self-priming', sku: 'ABC-PMP-BP-3302',
      categorySlug: 'pumps-valves', brandSlug: 'parker', image: '/images/products/centrifugal-pump.jpg',
      shortDescription: 'Self-priming centrifugal bilge / general service pump, cast iron with mechanical seal.',
      description: 'A self-priming centrifugal pump for bilge and general service duties on board. Cast iron casing with replaceable wear plate, stainless shaft, and a reliable mechanical seal allowing dry running for short periods. Built-in priming chamber removes the need for a foot valve. Easy to maintain with accessible internals.',
      partNumber: 'PKR-BP-3300', origin: 'USA', weight: '38 kg', dimensions: '180 × 280 × 360 mm', leadTime: '4-7 days',
      inStock: true, stockQty: 14, featured: false, price: 'On Request', rating: 4.5, reviewCount: 9, order: 23,
      specs: [{ key: 'Flow', value: '40 m³/h' }, { key: 'Head', value: '25 m' }, { key: 'Self-prime', value: '6 m suction' }, { key: 'Motor', value: '5.5 kW' }],
      applications: ['Bilge','General service'], certifications: ['DNV','ABS'],
      tags: ['pump','bilge','self-priming'],
    },
    {
      name: 'Ballast Valve - Butterfly DN300', slug: 'ballast-butterfly-valve-dn300', sku: 'ABC-VLV-BV-4102',
      categorySlug: 'pumps-valves', brandSlug: 'parker', image: '/images/products/sea-water-valve.jpg',
      shortDescription: 'DN300 sea water butterfly valve with actuator, for ballast system control.',
      description: 'A marine DN300 centred-disc butterfly valve with electric actuator for ballast and sea water system duty. Rubber-lined body for corrosion resistance, flanged ends to JIS 10K, and a double-acting electric actuator with manual override and position indication. Compact and lightweight for large-diameter service.',
      partNumber: 'PKR-BV-3000', origin: 'USA', weight: '95 kg', dimensions: 'DN300, PN10', leadTime: '7-14 days',
      inStock: false, stockQty: 0, featured: false, price: 'On Request', rating: 4.4, reviewCount: 5, order: 24,
      specs: [{ key: 'Size', value: 'DN300' }, { key: 'Rating', value: 'PN10' }, { key: 'Body', value: 'Ductile iron, rubber lined' }, { key: 'Actuator', value: 'Electric 230V' }],
      applications: ['Ballast control','Sea water'], certifications: ['LR','DNV','ABS'],
      tags: ['valve','butterfly','ballast'],
    },
  ];

  for (const p of products) {
    await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name, slug: p.slug, sku: p.sku,
        shortDescription: p.shortDescription, description: p.description,
        categoryId: catMap[p.categorySlug], brandId: p.brandSlug ? brandMap[p.brandSlug] : null,
        image: p.image, partNumber: p.partNumber, origin: p.origin,
        weight: p.weight, dimensions: p.dimensions, leadTime: p.leadTime,
        inStock: p.inStock, stockQty: p.stockQty, featured: p.featured,
        price: p.price, rating: p.rating, reviewCount: p.reviewCount, order: p.order,
        specs: J(p.specs), applications: J(p.applications),
        certifications: J(p.certifications), tags: J(p.tags),
      },
    });
  }

  // Articles / Insights
  const articles = [
    {
      title: 'How to plan a main engine overhaul without missing a part',
      slug: 'main-engine-overhaul-planning',
      excerpt: 'A practical, field-tested checklist for planning a two-stroke main engine overhaul — from scoping the work package to locking in spares and avoiding the most common delays.',
      category: 'Maintenance',
      image: '/images/brand/cta-banner.jpg',
      author: 'ABC Marine Engineering Team',
      readMinutes: 7,
      featured: true,
      order: 1,
      tags: ['overhaul','maintenance','two-stroke','planning'],
      content: `Planning a main engine overhaul is one of the highest-stakes maintenance events on a ship's calendar. A single missing part can extend a dry-dock by days, and every extra day in dock is lost revenue. This guide distills the approach our engineers use when scoping overhaul work packages for our fleet customers.

## Start with the work scope, not the parts list

Before quoting a single spare, define exactly what the overhaul includes. A top-end only? Full top + bottom end? Cylinder unit exchange? Frame box inspection? Each scope implies a different parts matrix. Talk to the chief engineer and the superintendent, review the last overhaul report and the engine maker's running-hours recommendation, and write the scope down in one short paragraph everyone signs off on.

## Build the parts matrix against the scope

Once the scope is fixed, build a parts matrix per cylinder unit and per common assembly. For a top-end on a two-stroke this typically means: piston crowns, piston rings, cylinder liners (if due), stuffing box packings, fuel injector nozzles, exhaust valves, bottom-end bearings, and turbocharger cartridge if it falls due by hours.

For each line, capture: part number, quantity per unit, total quantity, genuine vs OEM-equivalent decision, lead time, and whether it is exchange (core) or outright purchase. This matrix becomes the backbone of your RFQ.

## Lock in long-lead items first

The parts that decide your schedule are the ones with the longest lead time — typically cast items like cylinder liners, piston crowns and turbocharger cartridges. Get these on order first, even before the dry-dock slot is confirmed. A genuine liner can take 8–12 weeks; an OEM-equivalent or reconditioned unit can compress that to 2–4 weeks. Knowing this trade-off early is the single biggest schedule lever you have.

## Plan for the "while you're in there" items

Every overhaul surfaces surprises. Budget 10–15% of the parts spend for contingency items: studs and nuts, gasket kits, small-bore pipework, seal kits, thermocouples. These are cheap per unit but they are the parts that stop a reassembly dead if they are not on the shelf.

## Document and photograph everything

Pre-shipment photos, material certificates, and a packed parts matrix shared with the superintendent before the vessel enters dock eliminate 90% of the disputes that otherwise arise mid-overhaul. Make documentation part of the supply scope, not an afterthought.

A well-planned overhaul isn't one with no surprises — it's one where the surprises don't decide the schedule.`,
    },
    {
      title: 'MARPOL Annex I & MEPC.107(49): what ship operators must get right on oily water',
      slug: 'marpol-oily-water-compliance',
      excerpt: 'Oily water separator failures remain one of the most fined deficiencies in port state control. A practical primer on the regulation, the 15 ppm alarm, and the documentation that keeps you compliant.',
      category: 'Regulations',
      image: '/images/categories/filters.jpg',
      author: 'ABC Marine Compliance Desk',
      readMinutes: 6,
      featured: true,
      order: 2,
      tags: ['marpol','oily water','compliance','port state control'],
      content: `Oily water separator (OWS) deficiencies consistently rank among the top five causes of port state control (PSC) detentions worldwide. The equipment is simple, the regulation is clear, and yet the failures keep recurring. Here is what actually matters.

## What the regulation requires

MARPOL Annex I, Regulation 14 requires that any ship of 400 gross tonnage and above be fitted with equipment to filter oil from bilge water before discharge, and that the discharge oil content not exceed 15 parts per million (ppm). Regulation 14.7 requires a 15 ppm alarm arrangement that activates when the effluent exceeds 15 ppm — and when it does, the system must automatically stop the discharge overboard.

The performance standard for that arrangement is set by IMO resolution MEPC.107(49), which replaced the older MEPC.60(33). The key practical difference: 107(49) added requirements to test the 15 ppm bilge alarm at the start of every voyage and to log the result.

## The three things PSC inspectors actually check

First, the 15 ppm alarm must work when tested with a test fluid. A surprising number of vessels fail here because the alarm was never calibrated after installation or the sensor is fouled. Test it on the test connection, in front of the inspector, on their request.

Second, the three-way valve that diverts over-limit effluent back to the bilge must actually move when the alarm trips. A stuck or manually-bypassed valve is an immediate detention.

Third, the Oil Record Book (Part I, Machinery space) entries must reconcile with the OWS running hours and the bilge level trends. Inspectors cross-check these three data sets, and inconsistencies are treated as evidence of a "magic pipe" — an illegal bypass.

## Documentation that saves detentions

Keep four records current and consistent: the OWS running hours log, the 15 ppm alarm test log (start of every voyage), the Oil Record Book Part I, and the maintenance record for the OWS and its coalescence filter elements. When all four tell the same story, an inspector moves on quickly.

## The maintenance regime that prevents failures

Replace coalescence filter elements on running-hours schedule, not on failure. A fouled element is what pushes operators toward bypass. Calibrate the 15 ppm sensor at every annual dry-dock and after any element change. And never, under any circumstances, permit a temporary bypass — the financial and criminal exposure is simply not worth it.`,
    },
    {
      title: 'Genuine vs OEM-equivalent vs reconditioned: choosing the right part for the budget',
      slug: 'genuine-vs-oem-vs-reconditioned',
      excerpt: 'Not every part needs to be genuine, and not every part should be reconditioned. A decision framework for matching the part type to the operational risk and the budget reality.',
      category: 'Procurement',
      image: '/images/categories/engine-parts.jpg',
      author: 'ABC Marine Procurement Team',
      readMinutes: 5,
      featured: false,
      order: 3,
      tags: ['procurement','oem','reconditioned','cost'],
      content: `One of the most common questions we get from superintendents is: "Should I buy genuine, OEM-equivalent, or reconditioned?" The honest answer is that it depends on the part, the application, and the operational risk you are willing to carry. Here is the framework we use.

## Three categories, three risk profiles

**Genuine parts** come from the original equipment manufacturer with full traceability and the OEM's warranty. They carry the lowest technical risk and the highest cost. Use them for safety-critical, class-inspected, or warranty-sensitive items — think crankshaft bearings, safety valves, structural weldments.

**OEM-equivalent parts** are manufactured to the same drawings and tolerances by a reputable independent maker, often the very same sub-supplier the OEM uses. They carry marginally higher technical risk for a meaningful cost saving — typically 25–45% below genuine. Use them for the majority of routine maintenance parts: filters, gaskets, standard bearings, pumps, valves, heat exchangers.

**Reconditioned parts** are used cores that have been fully refurbished — crack-tested, machined, and returned to service. They offer the largest cost saving (often 50–70% below genuine) and the shortest lead time, because they are usually ex-stock. They carry the highest technical risk and should be reserved for non-safety-critical, exchange-eligible items: turbocharger cartridges, cylinder heads, fuel pumps, water pumps.

## The decision matrix

For any given line, ask three questions in order. Is it safety-critical or class-inspected? If yes, go genuine. Is the lead time the binding constraint? If yes, consider reconditioned (often ex-stock). Is the unit cost the binding constraint? If yes, go OEM-equivalent.

Most overhaul parts lists end up a mix: genuine for the top-end rotating components, OEM-equivalent for the consumables, and reconditioned for the exchangeable big-ticket items. That blend typically lands 30–40% below an all-genuine supply with negligible additional technical risk — provided your supplier declares what each line actually is, and backs it with the right documentation.

## What to demand from your supplier

Whatever the part type, require four things: a clear declaration of what you are buying on every line, material certificates where applicable, a warranty in writing, and pre-shipment photos. A supplier that will not commit to those four things is not a supplier — regardless of the price.`,
    },
    {
      title: 'Breaking down: a 30-minute response checklist for vessel AOG',
      slug: 'vessel-aog-response-checklist',
      excerpt: 'When a vessel goes "aircraft on ground" — unavailable to trade — every minute costs charter hire. Here is the checklist our duty engineers run in the first 30 minutes of an urgent breakdown call.',
      category: 'Case Study',
      image: '/images/brand/port.jpg',
      author: 'ABC Marine Duty Desk',
      readMinutes: 6,
      featured: true,
      order: 4,
      tags: ['aog','breakdown','urgent','case study'],
      content: `When a vessel breaks down mid-voyage, the commercial clock starts immediately. Charter hire stops, cargo interests escalate, and the cost of being late compounds hourly. The first 30 minutes of the response decide whether the vessel is moving again in 24 hours or 5 days. Here is what our duty desk runs through.

## Minutes 0–10: capture the failure precisely

The single most common failure in breakdown response is ambiguity. "The main engine won't start" is not enough. We need: which engine, which model, the exact alarm or symptom, the running hours since last overhaul, the current position and ETA to next port, and a photo of the failed component if visible. We send the master a one-page intake form that takes four minutes to complete and removes 80% of the back-and-forth.

## Minutes 10–20: identify the part and the source

With the failure defined, we identify the likely failed component and its part number. If the chief engineer can read the part number off the component, we confirm it. If not, we cross-reference the engine model against our parts database. In parallel, we check stock at our nearest bonded warehouse — Dubai, Rotterdam, Singapore or Houston — and at our OEM and aftermarket supplier networks.

## Minutes 20–30: pick the fastest feasible route

Speed is a function of geography and mode. If the part is in stock at a warehouse on the same continent as the vessel's next port, air freight is usually the answer. If the part must be sourced from the OEM, we evaluate whether a reconditioned or OEM-equivalent unit is available ex-stock closer to the vessel. We quote the superintendent two options — fastest and cheapest-feasible — with realistic ETAs, and let them choose with the commercial context we both share.

## What we have learned the hard way

The part you can see is rarely the only part you need. Always quote the associated gaskets, studs, seals and consumables alongside the headline component — a reassembly held up by a missing gasket kit is the most embarrassing kind of delay. Get the part to the gangway, not the port — a part sitting in a freight forwarder's warehouse 20 km from the vessel is not yet a solution. And keep the master informed at every step; a crew that knows help is moving is a crew that stays calm.`,
    },
    {
      title: 'Why your cylinder liner choice decides your next 80,000 hours',
      slug: 'cylinder-liner-lifecycle-choices',
      excerpt: 'The cylinder liner is the long-life component that quietly decides your engine maintenance economics. A look at material choices, wear limits, and when reconditioning beats replacement.',
      category: 'Maintenance',
      image: '/images/products/piston.jpg',
      author: 'ABC Marine Engineering Team',
      readMinutes: 7,
      featured: false,
      order: 5,
      tags: ['cylinder liner','wear','two-stroke','lifecycle'],
      content: `Of all the components in a two-stroke main engine, the cylinder liner has the longest quiet influence on your maintenance economics. It runs for tens of thousands of hours, it sets the wear rate for your piston rings, and its replacement is one of the heaviest single-line items in an overhaul budget. Choosing well matters.

## The material question

Modern two-stroke liners are centrifugally cast grey iron, typically hardened to around 220 HB on the running surface. The grade and the casting method decide both wear resistance and the liner's resistance to thermal cracking. Genuine liners from the engine maker carry the maker's metallurgy and the full traceability. Reputable OEM-equivalent liners, cast to the same drawings by established marine foundries, perform comparably for the majority of trading profiles and cost 25–40% less.

The trade-off to understand is not quality — a well-made equivalent liner is metallurgically equivalent — it is warranty and class paperwork. If your class society or your engine maker's warranty demands genuine, that decides it. If neither does, the equivalent is the rational choice.

## Wear limits and the decision to rehone

A liner does not need replacing the moment it shows wear. Most two-stroke makers publish maximum bore wear and ovality limits; a liner within limits can be rehoned in situ and returned to service with oversize rings. Rehon-ing a sound liner costs a fraction of replacement and extends its life by another wear cycle. The decision to rehone versus replace should always be made against measured wear data, not against hours alone.

## When reconditioning beats new

Reconditioned liners — used cores inspected, rehoned, and crack-tested — are a viable option for engines where genuine new liners are on long lead time. They are not appropriate for liners that have exceeded wear limits or that have ever shown cracking. For a liner that is within limits and simply due for a wear-cycle refresh, a certified reconditioned unit can compress lead time from 12 weeks to 3 and cost half as much.

## The long view

A liner you choose well runs for 80,000 hours and sets the wear economics for your rings, your fuel consumption, and your overhaul rhythm for a decade. Treat the choice as the long decision it is, not as a line item on a purchase order.`,
    },
    {
      title: 'Spare parts inventory: how much is too much (or too little)?',
      slug: 'spare-parts-inventory-right-sizing',
      excerpt: 'Carry too little and you risk AOG; carry too much and you tie up working capital in depreciating stock. A pragmatic approach to right-sizing your onboard and shore-side spares.',
      category: 'Procurement',
      image: '/images/brand/about-warehouse.jpg',
      author: 'ABC Marine Procurement Team',
      readMinutes: 6,
      featured: false,
      order: 6,
      tags: ['inventory','vmi','stock','working capital'],
      content: `Spare parts inventory is a constant tension between two failure modes. Carry too little and you expose the fleet to breakdown-driven downtime that dwarfs the saving. Carry too much and you lock working capital in stock that depreciates, becomes obsolete, and clutters your store rooms. Most fleets err on one side or the other. Here is how to find the middle.

## The two stockpiles, with different rules

Every operator effectively runs two inventories. Onboard stock — the spares physically on the vessel — exists to keep the ship trading between ports. Shore-side stock — at your office, your superintendent's warehouse, or on consignment with a supplier — exists to compress the lead time of the next replenishment. They obey different rules and should be sized differently.

Onboard stock should cover the parts whose failure stops the ship and whose lead time exceeds the longest planned voyage leg. For most deep-sea vessels that means a defined set of critical spares: a set of fuel injector nozzles, a water pump, an oil pump, key bearings, gaskets and consumables for one top-end, and the safety equipment mandated by class. The list is shorter than most store rooms suggest.

Shore-side stock should cover the parts whose lead time from a supplier exceeds your tolerance for vessel downtime. For a genuine cylinder liner with a 12-week lead time, that may mean holding one on the shelf. For a filter cartridge available ex-stock from three suppliers, it means holding none.

## The 80/20 of right-sizing

Eighty percent of your downtime risk comes from twenty percent of your part numbers. Identify that twenty percent — usually safety-critical, long-lead, or high-failure-rate items — and hold cover for them. For the remaining eighty percent, rely on supplier stock and express freight. Most operators discover that this approach lets them cut total inventory value by 30–50% with no increase in downtime.

## The case for consignment

For operators with three or more vessels, a vendor-managed inventory (VMI) program often beats owning the stock outright. Your supplier holds the critical spares in their warehouse, billed only when you draw. You get the lead-time benefit of shore-side stock without the working capital and obsolescence cost. It is not the right model for every fleet, but for mid-size operators it is usually the cheapest way to be both responsive and capital-efficient.`,
    },
  ];

  for (const a of articles) {
    await db.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: {
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt,
        content: a.content,
        category: a.category,
        image: a.image,
        author: a.author,
        readMinutes: a.readMinutes,
        featured: a.featured,
        order: a.order,
        tags: J(a.tags),
      },
    });
  }

  console.log(`Seeded ${products.length} products, ${cats.length} categories, ${brands.length} brands, ${services.length} services, ${testimonials.length} testimonials, ${articles.length} articles.`);
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
