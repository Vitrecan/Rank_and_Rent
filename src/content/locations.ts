export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationItem {
  slug: string;
  name: string;
  postcode: string;
  metaTitlePart: string;
  metaDescription: string;
  intro: string;
  causesHeading: string;
  causesParagraphs: string[];
  whatWeDoHeading: string;
  whatWeDoParagraphs: string[];
  faqs: LocationFaq[];
  nearbySlugs: string[];
}

export const locations: LocationItem[] = [
  {
    slug: "kellyville",
    name: "Kellyville",
    postcode: "2155",
    metaTitlePart: "Burst Pipe Repair Kellyville",
    metaDescription:
      "Emergency burst pipe repair in Kellyville NSW 2155. Licensed local plumbers for older copper lines, buried front yard mains and hidden leaks.",
    intro:
      "Kellyville sits just a short drive from Rouse Hill along Windsor Road, and the plumbing we see there spans everything from 1980s brick houses on generous blocks to modern two-storey builds around Kellyville Metro Station.",
    causesHeading: "Common causes of burst pipes around Kellyville",
    causesParagraphs: [
      "Older pockets of Kellyville still carry original annealed copper water lines buried under established gardens, concrete paths and brick extensions. After three or four decades in reactive western Sydney clay, thin spots develop where copper passes through concrete footings or sits in damp soil without protective lagging. Subfloor crawl spaces under timber-floor cottages can also hide slow copper pinholes for weeks before dampness climbs the brickwork.",
      "Mature eucalypts and ornamental pear trees on larger blocks also send roots straight toward damp joints along front water services. When clay shrinks during dry summer weeks and swells again after heavy rain, shallow supply lines between the street meter and the house can crack right at brass fittings or soldered elbows.",
      "In the newer townhouse and estate pockets near Samantha Riley Drive, high overnight water pressure is a frequent trigger. Without a working pressure limiting valve at the meter or hot water tank, a sudden pressure spike easily splits braided flexi hoses under bathroom vanities or laundry tubs.",
      "Long runs of PVC garden irrigation or pool top-up piping along brick boundary fences can also split cleanly after a dry winter or accidental spade strike, quietly draining water under lawn turf until the meter starts spinning nonstop.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "When water is pouring through a downstairs ceiling or creeping across a front driveway, we attend day and night with {emergency} callouts that start by helping you shut down the main tap over the phone. Once the flow is controlled, we carry out permanent {repair} by cutting out corroded copper or split plastic sections and pressure-testing compliant replacement pipework.",
      "For older Kellyville homes with damp front lawns or unexplained jumps on a quarterly Sydney Water notice, we trace underground pipes and handle {waterMain} between the meter and the house wall. When moisture shows up behind bathroom tiles or warm spots appear on a slab with no obvious drip, our targeted {leakDetection} isolates the exact line before any wall or floor is opened. Every visit ends with clear repair photos and a plain written summary.",
    ],
    faqs: [
      {
        question: "Why do older Kellyville homes get pinhole leaks in copper pipes?",
        answer:
          "Acidic or damp clay soil, stray electrical currents and decades of internal water turbulence gradually thin copper walls from the inside out. Once a pinhole starts, replacing the affected length is far more reliable than clamping over it.",
      },
      {
        question: "Can tree roots break a pressurised water main in Kellyville?",
        answer:
          "Roots rarely puncture solid copper or thick poly on their own, yet they wrap around buried lines and lever the pipe out of alignment as the trunk grows, eventually cracking brass joints or older PVC collars.",
      },
      {
        question: "Do you work on both original brick houses and newer duplexes in Kellyville?",
        answer:
          "Yes. Our vans stock fittings for legacy imperial copper sizes as well as modern metric PEX and copper used in newer builds.",
      },
    ],
    nearbySlugs: ["kellyville-ridge", "beaumont-hills", "stanhope-gardens"],
  },
  {
    slug: "kellyville-ridge",
    name: "Kellyville Ridge",
    postcode: "2155",
    metaTitlePart: "Burst Pipe Repair Kellyville Ridge",
    metaDescription:
      "24/7 burst pipe repair in Kellyville Ridge NSW 2155. Fault isolation and repair for two-storey wet walls, upstairs flexi hoses and courtyard mains.",
    intro:
      "Just across Windsor Road and a short drive from Rouse Hill, Kellyville Ridge is packed with two-storey family homes built largely through the 2000s around Merriville Road and Conrad Road.",
    causesHeading: "Common causes of burst pipes around Kellyville Ridge",
    causesParagraphs: [
      "Because most houses in Kellyville Ridge share a similar 2000s build era, original plumbing components across the suburb are reaching the same wear point together. Stainless braided flexi hoses installed under upstairs ensuites and kitchen mixers often begin fraying or rusting after 10 to 15 years, and when one lets go upstairs it quickly saturates plasterboard ceilings and downlights below.",
      "Two-storey timber frames also pack hot and cold risers tightly inside stud walls behind showers and laundries. If plastic pipe clips loosen over time, water hammer from washing machines and dishwashers causes pipes to knock and chafe against timber framing, copper nails or metal wall brackets until a pin-sized split opens inside the cavity.",
      "Many properties also run long side-passage lines feeding rear alfresco sinks or garden irrigation manifolds. Narrow side yards get heavy foot traffic, turf relaying and garden edging work, which occasionally nicks shallow PVC or poly pipes sitting close to the surface.",
      "High summer water pressure off surrounding trunk mains can also cause outdoor tempering valves and hot water relief lines mounted along side brick walls to weep or split suddenly overnight when household taps are shut.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "When an upstairs pipe or under-sink hose splits at night, our {emergency} response gets a licensed local plumber to Kellyville Ridge with clear isolation steps from the moment you call. We complete full {repair} inside wall cavities, ceiling spaces and vanity cupboards, replacing worn flexi hoses with burst-resistant braided lines and securing loose pipework to stop future water hammer.",
      "If water is weeping from a front retaining wall or driveway control joint, we test your meter boundary and complete {waterMain} on the private supply pipe. Where dampness shows along ground-floor skirting boards or carpets with no clear spray, we use non-invasive {leakDetection} to locate the faulty riser before removing plasterboard. You get a fixed upfront quote before work starts and photos for insurance afterwards.",
    ],
    faqs: [
      {
        question: "My upstairs ensuite hose burst and soaked the lounge ceiling. What should I check first?",
        answer:
          "Turn the main water off at the front meter, switch off your hot water unit, and isolate the lounge lighting circuit at the switchboard if it is dry and safe to reach. Photograph the wet ceiling before cutting holes or mopping.",
      },
      {
        question: "Should I replace other flexi hoses in a 2000s Kellyville Ridge home?",
        answer:
          "Yes. If one original braided hose has rusted or split, the remaining hoses under vanities, toilets and the kitchen sink are usually the same age and worth inspecting while we are on site.",
      },
      {
        question: "Why do my pipes bang loudly when the washing machine shuts off?",
        answer:
          "That thump is water hammer caused by high mains pressure or unclipped pipes in the wall. Leaving it unchecked puts repeat shock loads on joints and valves.",
      },
    ],
    nearbySlugs: ["the-ponds", "stanhope-gardens", "kellyville"],
  },
  {
    slug: "beaumont-hills",
    name: "Beaumont Hills",
    postcode: "2155",
    metaTitlePart: "Burst Pipe Repair Beaumont Hills",
    metaDescription:
      "Burst pipe repair in Beaumont Hills NSW 2155. Local plumbers for sloped blocks, high water pressure valves, retaining wall leaks and slab lines.",
    intro:
      "Sitting just a short drive from Rouse Hill on the rise toward Kellyville, Beaumont Hills features generous family homes built across sloped streets and stepped residential blocks.",
    causesHeading: "Common causes of burst pipes around Beaumont Hills",
    causesParagraphs: [
      "The hills and stepped blocks around Beaumont Hills create noticeable differences in street water pressure depending on elevation. Homes sitting lower on a slope often see higher static mains pressure overnight when neighbourhood water demand drops, putting extra stress on hot water relief valves, cistern inlet valves and concealed elbow fittings inside split-level walls.",
      "Stepped yards with sandstone or timber retaining walls also make underground water lines work harder. Supply pipes crossing cut-and-fill ground can shift slightly after heavy Sydney rainstorms, pulling joints apart at bends near garage walls, garden beds or front steps. Pool equipment lines and outdoor kitchen connections tucked behind retaining walls add extra joints that move with wet clay.",
      "Because sloped blocks often redirect natural yard runoff behind retaining walls, homeowners sometimes mistake a burst private water main for groundwater seepage until the quarterly Sydney Water bill jumps noticeably.",
      "Older concrete-slab extensions and backyard pergolas built over original copper garden taps can also trap slow leaks beneath paved entertaining areas where the ground stays damp long after dry weather returns.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "We cover all residential streets in Beaumont Hills with prompt {emergency} callouts when an indoor line splits or a hot water valve gives way. Every {repair} includes checking static tap pressure at an outdoor tap so a failed pressure limiting valve does not trigger another burst a few months later.",
      "When water keeps trickling down a sloped driveway or out of a front retaining wall in dry weather, we trace the meter-to-house supply line and handle {waterMain} cleanly around tiered gardens and paved steps. For hidden damp patches inside split-level garages or under lower-level tiles, our {leakDetection} isolates hot, cold and outdoor taps before digging or cutting. Every repair comes with an upfront fixed quote, pressure testing and clear photos.",
    ],
    faqs: [
      {
        question: "How can I tell if water coming through a retaining wall is groundwater or a burst pipe?",
        answer:
          "Turn off every tap and appliance inside, check that toilet cisterns are full, and watch the small dial on your street water meter for several minutes. If the dial keeps turning, pressurised drinking water is escaping on your side of the meter.",
      },
      {
        question: "Do homes on lower streets in Beaumont Hills need a pressure limiting valve?",
        answer:
          "Many properties benefit from a 500 kPa pressure limiting valve at the meter or hot water inlet to protect indoor fixtures and flexi hoses from overnight mains surges.",
      },
      {
        question: "Can a split-level garage slab leak be fixed without breaking the whole floor?",
        answer:
          "Often yes. Once we trace the run, we can either open a small target area over the break or reroute a fresh line through the ceiling or perimeter wall.",
      },
    ],
    nearbySlugs: ["kellyville", "kellyville-ridge", "box-hill"],
  },
  {
    slug: "the-ponds",
    name: "The Ponds",
    postcode: "2769",
    metaTitlePart: "Burst Pipe Repair The Ponds",
    metaDescription:
      "Burst pipe repair in The Ponds NSW 2769. Licensed local plumbers for modern slab homes, narrow side access, hot water valves and concealed leaks.",
    intro:
      "Located right next door and only a short drive from Rouse Hill, The Ponds is made up mostly of compact modern homes built through the 2010s near The Ponds Shopping Centre and the Tallawong border.",
    causesHeading: "Common causes of burst pipes around The Ponds",
    causesParagraphs: [
      "Modern homes in The Ponds are built predominantly on waffle-pod or concrete slabs with tight side setbacks and continuous-flow gas or heat-pump hot water units mounted along narrow boundary walls. Water lines leaving those units often dip straight into the ground or pass tightly through brick weep-hole zones where accidental whipper-snipper knocks, paver shifts or steel garden edging can damage copper risers.",
      "High mains pressure in newer north-west Sydney estates also takes a toll on mixer cartridges, toilet stop taps and early PEX crimp joints. When a hot water tempering valve fails or seizes, scalding water or excessive pressure can split adjacent copper elbows near the outdoor unit or push water past wall fittings inside the laundry.",
      "Because yards are compact, front water meters sit close to concrete driveways and landscaped front paths. Heavy delivery vehicles mounting a kerb or driveway apron occasionally crack shallow meter-outlet fittings buried just under the turf.",
      "Upstairs bathrooms positioned over ground-floor kitchens or garages also rely on short concealed PEX risers that drop straight through floor joists, meaning even a pinhole leak at a crimp collar shows up quickly on downstairs plaster ceilings.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "If a pipe splits behind an outdoor hot water unit or starts flooding a ground-floor living area, our {emergency} service helps you shut off both water and gas or power before we arrive. We complete neat, compliant {repair} using pressure-tested copper and PEX fittings suited to modern estate pipework, and give you photos plus a written summary.",
      "For damp patches along narrow boundary paths or rising meter readings, we pinpoint buried pipes and carry out {waterMain} without tearing up entire tiled or concreted side alleys. Where warm floor tiles or unexplained damp walls hint at a slab issue, our {leakDetection} narrows the break down to a single spot before any concrete is touched. We also test static water pressure at a garden tap before leaving.",
    ],
    faqs: [
      {
        question: "Where is the water meter usually located on compact lots in The Ponds?",
        answer:
          "Most meters sit near the front boundary in a sunken black or blue plastic box in the turf or garden bed beside the driveway. Some battle-axe or corner lots place the meter along the secondary street frontage.",
      },
      {
        question: "Why is hot water dripping steadily from my outdoor hot water wall pipe?",
        answer:
          "A continuous flow or storage unit has relief and tempering valves that can stick open or split when mains pressure runs too high. Shutting the cold inlet tap beneath the unit slows the loss until we inspect it.",
      },
      {
        question: "Can you work in narrow side passages with limited clearance?",
        answer:
          "Yes. We use compact hand tools and acoustic tracing gear designed for tight boundary corridors common in The Ponds.",
      },
    ],
    nearbySlugs: ["kellyville-ridge", "stanhope-gardens", "box-hill"],
  },
  {
    slug: "stanhope-gardens",
    name: "Stanhope Gardens",
    postcode: "2768",
    metaTitlePart: "Burst Pipe Repair Stanhope Gardens",
    metaDescription:
      "Burst pipe repair in Stanhope Gardens NSW 2768. Experienced local plumbers for established estates, townhouses, strata mains and ageing hot lines.",
    intro:
      "Just a short drive from Rouse Hill down Conrad Road and Sentry Drive, Stanhope Gardens combines established late-1990s and 2000s detached houses with community-title townhouses around Stanhope Village.",
    causesHeading: "Common causes of burst pipes around Stanhope Gardens",
    causesParagraphs: [
      "At twenty to twenty-five years old, original copper hot water lines and brass isolation taps across Stanhope Gardens are hitting the stage where dezincification and pinhole leaks appear. Brass stop cocks that have never been turned can snap or start weeping around the spindle the moment an owner tries to shut them off in a hurry during a kitchen or bathroom leak.",
      "Townhouse complexes and community estates in the suburb also share long common-driveway water lines and clustered meter banks near visitor bays. Roots from mature street trees and viburnum hedges planted along boundary fences frequently press against shallow meter tails, copper risers and garden taps.",
      "Inside bathrooms and laundries, 20-year-old braided hoses and original plastic cistern connectors quietly perish behind cabinetry until a sudden split floods timber-look flooring, hallway carpets or downstairs ceilings.",
      "Properties backing onto reserve corridors or older landscaped gardens also deal with shifting clay trenches where shallow copper pipes pass beneath brick planter boxes, side gates or concrete carport aprons without protective sleeves.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "When a spindle snaps or a pipe bursts behind a vanity, we respond through our {emergency} service with meter keys and temporary freezing gear so you do not have to wait for a stuck tap. Every {repair} includes a fixed upfront quote before work starts, plus clear photos and a written note you can hand straight to a strata manager, landlord or insurer for repair approval.",
      "For wet patches along shared driveways or individual front courtyards, we isolate branches and carry out {waterMain} while keeping disruption to neighbouring vehicle access minimal. If your water bill climbed without an obvious drip inside, our {leakDetection} separates common lines, irrigation and hot water circuits cleanly so you know straight away whether the leak sits inside your lot or on common property.",
    ],
    faqs: [
      {
        question: "I live in a Stanhope Gardens townhouse with a shared meter bank. Who pays for a burst pipe?",
        answer:
          "Responsibility depends on whether the split is before or after your individual lot meter and what your strata or community scheme by-laws specify. We isolate the leak, photograph the break and document the exact location in writing so your strata manager can confirm.",
      },
      {
        question: "Why did my laundry tap leak around the handle when I tried to turn the washer off?",
        answer:
          "Older brass washing-machine stops dry out inside the gland seal and rubber washer after sitting in one position for years. We can swap worn mini-stops for quarter-turn taps while fixing the burst.",
      },
      {
        question: "Are 20-year-old poly or copper pipes worth checking after one burst?",
        answer:
          "Yes. Checking nearby isolation valves, flexible hoses and static water pressure during the visit helps spot brittle fittings and worn washers before a second failure catches you off guard.",
      },
    ],
    nearbySlugs: ["kellyville-ridge", "the-ponds", "kellyville"],
  },
  {
    slug: "box-hill",
    name: "Box Hill",
    postcode: "2765",
    metaTitlePart: "Burst Pipe Repair Box Hill",
    metaDescription:
      "Burst pipe repair in Box Hill NSW 2765. Local plumbers for newly built estates, heavy clay settlement, long acreage mains and high pressure.",
    intro:
      "A short drive from Rouse Hill up Windsor Road toward Boundary Road, Box Hill blends brand-new residential subdivisions with remaining rural-residential acreage blocks.",
    causesHeading: "Common causes of burst pipes around Box Hill",
    causesParagraphs: [
      "New residential estates across Box Hill sit over freshly cut-and-filled clay blocks where nearby roadworks and home construction continue. Ground vibration from heavy machinery and early soil settlement can strain newly laid PVC or poly water connections right where pipes enter a concrete slab edge, retaining wall or brick pier.",
      "High supply pressure feeding new growth-centre mains also exposes any under-crimped PEX fitting or poorly supported copper bend inside a roof space or wet wall. Owners moving into newer builds sometimes spot water staining above garages, laundries or alfresco ceilings within the first few winters.",
      "On larger acreage lots further off Boundary Road and Nelson Road, long rural water services run dozens of metres from the roadside meter to the house, granny flat and sheds. Farm vehicles, fencing posts and reactive clay shifting often crack older buried blue poly lines mid-paddock.",
      "Temporary construction taps, newly installed rainwater pump changeover valves and unlagged copper risers exposed to frosty winter mornings on open blocks can also split around brass threads before an owner notices the drop in tank or mains pressure.",
    ],
    whatWeDoHeading: "What we do here",
    whatWeDoParagraphs: [
      "If a newly crimped fitting popped inside a two-storey ceiling or a farm tractor clipped an above-ground copper riser, our {emergency} team covers all of Box Hill day and night. We perform clean {repair} with full pressure testing, quote every job upfront before cutting any wall or trench, and give you detailed photos and notes if you need to lodge a builder-warranty or insurance record.",
      "Along long acreage driveways and new estate frontages, we trace underground runs and handle {waterMain} without guessing where to dig across lawns or gravel tracks. If a newly built home shows dampness or a slow-spinning meter with no visible spray, our {leakDetection} locates the leak inside walls, slabs or yards accurately before any plaster or paving is disturbed.",
    ],
    faqs: [
      {
        question: "My Box Hill house is only a few years old. Why would a pipe burst already?",
        answer:
          "Ground settlement on new fill, an unclipped fitting vibrating under high mains pressure, or a small nick made during landscaping or fencing can cause early failure even in modern PEX or copper.",
      },
      {
        question: "Do you provide written details for home-warranty or builder defect claims?",
        answer:
          "Yes. We photograph the failed fitting before and after repair, list the pipe material and static water pressure reading, and note what we found in writing so you have clear evidence for your builder or insurer.",
      },
      {
        question: "Can you locate leaks along long rural driveways in Box Hill?",
        answer:
          "Yes. Using meter isolation, pressure drop testing and acoustic listening gear, we narrow down where a long underground poly or copper main has split before bringing in excavation gear.",
      },
    ],
    nearbySlugs: ["the-ponds", "beaumont-hills", "kellyville"],
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locations.find((location) => location.slug === slug);
}
