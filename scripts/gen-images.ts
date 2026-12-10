import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const OUT = path.resolve(process.cwd(), 'public/images');

// NOTE: valid sizes (multiples of 32, max 2^22 px): 1024x1024, 1344x768, 768x1344, 1152x864, 864x1152
const WIDE = '1344x768';
const SQ = '1024x1024';

const jobs: { file: string; prompt: string; size: string }[] = [
  // Hero
  { file: 'brand/hero.jpg', size: WIDE,
    prompt: 'Wide cinematic photograph of a large cargo ship at a busy commercial port at golden hour, cranes and stacked containers in background, calm ocean, warm light, professional marine industry photography, high detail, no text' },
  { file: 'brand/about-warehouse.jpg', size: WIDE,
    prompt: 'Professional photograph of a large marine spare parts warehouse interior, rows of organized metal shelves with engine components, pumps and filters, forklift, workers in safety vests, bright lighting, industrial, no text' },
  { file: 'brand/cta-banner.jpg', size: WIDE,
    prompt: 'Cinematic close up of a ship engine room with large marine diesel engine, pipes, valves, blue and orange industrial lighting, professional engineering photography, no text' },
  { file: 'brand/port.jpg', size: WIDE,
    prompt: 'Aerial view of a busy shipping port with container ships, cranes, storage yards at blue hour, professional maritime photography, no text' },

  // Categories (8)
  { file: 'categories/engine-parts.jpg', size: SQ,
    prompt: 'Professional product photograph of marine engine spare parts arranged on a dark workshop bench: pistons, cylinder liners, connecting rods, fuel injectors, glistening metal, studio lighting, top-down, no text' },
  { file: 'categories/navigation.jpg', size: '1024x1024',
    prompt: 'Marine navigation bridge equipment: radar display screens, GPS chart plotter, VHF radio, control console with buttons, blue ambient light, professional marine electronics, no text' },
  { file: 'categories/safety.jpg', size: '1024x1024',
    prompt: 'Marine safety equipment collection: orange life jackets, lifebuoys, fire extinguisher, flare set, emergency beacon, neatly arranged on white background, studio lighting, no text' },
  { file: 'categories/deck.jpg', size: '1024x1024',
    prompt: 'Ship deck equipment: heavy steel mooring bollard, winch, anchor chain, hatch covers, on a ship deck with ocean horizon, professional marine photography, no text' },
  { file: 'categories/electrical.jpg', size: '1024x1024',
    prompt: 'Marine electrical power equipment: alternator, control panel with switches and gauges, cables, switchboard cabinet, industrial blue tones, professional product photography, no text' },
  { file: 'categories/pumps-valves.jpg', size: '1024x1024',
    prompt: 'Marine pumps and valves arranged: centrifugal pump, bronze sea water valve, ball valve, pressure gauges, pipes, on industrial background, studio lighting, no text' },
  { file: 'categories/filters.jpg', size: '1024x1024',
    prompt: 'Marine filters and separators: oil filter, fuel filter, air filter, plate heat exchanger, oily water separator, arranged neatly, professional product photography, no text' },
  { file: 'categories/anchors.jpg', size: '1024x1024',
    prompt: 'Marine anchoring and mooring equipment: large stockless anchor with chain, windlass, mooring rope coil, on ship deck with ocean background, professional photography, no text' },

  // Featured products (8)
  { file: 'products/piston.jpg', size: '1024x1024',
    prompt: 'Single marine diesel engine piston, aluminum and steel, polished, on white seamless background, studio product photography, no text' },
  { file: 'products/fuel-injector.jpg', size: '1024x1024',
    prompt: 'Marine fuel injector nozzle, precision machined steel, close up on white background, studio product photography, no text' },
  { file: 'products/centrifugal-pump.jpg', size: '1024x1024',
    prompt: 'Marine centrifugal sea water pump, cast iron body with bronze impeller, on white background, studio product photography, no text' },
  { file: 'products/sea-water-valve.jpg', size: '1024x1024',
    prompt: 'Marine bronze sea water globe valve with handle, polished metal, on white background, studio product photography, no text' },
  { file: 'products/oil-filter.jpg', size: '1024x1024',
    prompt: 'Marine engine oil filter cartridge, cylindrical spin-on filter, blue and white, on white background, studio product photography, no text' },
  { file: 'products/alternator.jpg', size: '1024x1024',
    prompt: 'Marine alternator generator, heavy duty industrial, with cooling fins and terminals, on white background, studio product photography, no text' },
  { file: 'products/lifebuoy.jpg', size: '1024x1024',
    prompt: 'Marine orange lifebuoy ring with reflective tape and rope, on white background, studio product photography, no text' },
  { file: 'products/anchor.jpg', size: '1024x1024',
    prompt: 'Large marine stockless anchor with steel chain, polished metal, on white background, studio product photography, no text' },
  { file: 'products/heat-exchanger.jpg', size: '1024x1024',
    prompt: 'Marine plate heat exchanger, stainless steel stacked plates with ports, on white background, studio product photography, no text' },
  { file: 'products/radar.jpg', size: '1024x1024',
    prompt: 'Marine radar antenna scanner unit on mount, white housing, on white background, studio product photography, no text' },
  { file: 'products/compressor.jpg', size: '1024x1024',
    prompt: 'Marine air compressor unit, reciprocating type with motor and tank, industrial blue, on white background, studio product photography, no text' },
  { file: 'products/winch.jpg', size: '1024x1024',
    prompt: 'Marine deck mooring winch, heavy steel with drum and controls, on white background, studio product photography, no text' },
];

async function main() {
  const zai = await ZAI.create();
  for (const job of jobs) {
    const outPath = path.join(OUT, job.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    if (fs.existsSync(outPath)) {
      console.log('SKIP (exists):', job.file);
      continue;
    }
    try {
      console.log('GEN:', job.file, job.size);
      const resp = await zai.images.generations.create({ prompt: job.prompt, size: job.size });
      const b64 = resp.data[0].base64;
      fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
      console.log('OK:', job.file, (fs.statSync(outPath).size / 1024).toFixed(0) + 'KB');
    } catch (e: any) {
      console.error('FAIL:', job.file, e?.message || e);
    }
  }
  console.log('ALL DONE');
}

main().catch(e => { console.error(e); process.exit(1); });
