export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  h1: string;
  metaTitlePart: string;
  metaDescription: string;
  shortDescription: string;
  answerParagraph: string;
  immediateSteps?: ServiceStep[];
  responsibilityNote?: {
    heading: string;
    paragraphs: string[];
  };
  signs: string[];
  process: ServiceStep[];
  costFactors: string[];
  faqs: ServiceFaq[];
  relatedServiceIntro: string;
  relatedServiceSlugs: [string, string];
  alsoServicingSlugs: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "burst-pipe-repair",
    title: "Burst pipe repair",
    h1: "Burst pipe repair in Rouse Hill",
    metaTitlePart: "Burst Pipe Repair Rouse Hill",
    metaDescription:
      "Fixed-price burst pipe repair in Rouse Hill for split copper, PEX, polybutylene and PVC lines inside walls, ceilings, subfloors and gardens.",
    shortDescription:
      "Cut out and replace split copper, PEX, polybutylene or PVC lines inside walls, ceilings or yards.",
    answerParagraph:
      "Burst pipe repair in Rouse Hill stops active water escaping from split copper, PEX, polybutylene or PVC pipes before it ruins plasterboard, timber framing and flooring. A licensed plumber isolates the damaged line, cuts out the failed section, fits compliant replacement pipework and tests the system under mains pressure. You receive a clear upfront quote before work starts, plus photos and a written summary once water is back on.",
    signs: [
      "Hissing or rushing water inside a wall cavity or under the floor when every tap is closed.",
      "Swollen skirting boards, bubbling paint or sagging plasterboard on a ceiling.",
      "Hot patches on a tiled floor or concrete slab caused by a split hot water line underneath.",
      "Sudden drop in shower and tap pressure throughout the house.",
      "Water pooling against external brickwork or weeping through mortar joints.",
      "A spinning water meter dial even though appliances, toilets and garden hoses are off.",
    ],
    process: [
      {
        title: "Shut down and make the house safe",
        description:
          "We confirm the mains valve and hot water isolation tap are closed so water stops flowing while we inspect the break.",
      },
      {
        title: "Trace the split section",
        description:
          "Using pressure gauges and moisture checks, we pinpoint the burst behind gyprock, under floorboards or beneath paving without unnecessary demolition.",
      },
      {
        title: "Quote the repair upfront",
        description:
          "Once we see the pipe material and access, we give you a fixed written price for the repair before cutting into the line.",
      },
      {
        title: "Replace the failed pipework",
        description:
          "We cut back past corroded or stressed pipe, join in new copper, PEX or PVC fittings rated for Sydney mains pressure, and secure loose clips to stop water hammer.",
      },
      {
        title: "Pressure test and document",
        description:
          "We restore water, check every joint at full pressure, and give you photos and a written repair note for your records or insurer.",
      },
    ],
    costFactors: [
      "Pipe repairs vary widely because every home hides its plumbing in a different spot. An exposed copper joint in a laundry or under a kitchen sink takes far less time to reach than a split PEX line tucked behind a tiled shower wall or buried under a reinforced concrete driveway.",
      "The pipe material also shapes the job. Older copper lines can suffer pinhole corrosion along a long run, meaning a short patch is not enough and a metre or two of fresh pipe must be replaced. Homes fitted with older polybutylene pipework often need transition couplings to connect safely to modern PEX or copper.",
      "Access, wall or slab cutting, out-of-hours callouts and whether the hot water tempering valve or pressure limiting valve also failed all influence the final price. We inspect the break first and give you a fixed figure before starting the repair.",
    ],
    faqs: [
      {
        question: "Can a burst pipe be patched or does the section need replacing?",
        answer:
          "A clamp or tape is only a short-term hold. Proper repair means cutting out the split length of pipe and fitting new, pressure-rated pipework and couplings so the joint holds under full mains pressure.",
      },
      {
        question: "Will you have to cut open my wall or ceiling?",
        answer:
          "If the burst sits inside a plasterboard wall or ceiling cavity, we need an access opening large enough to cut and join the pipe cleanly. We keep the cutout neat and square so a plasterer can patch it easily afterwards.",
      },
      {
        question: "What causes a copper or PEX pipe to split without warning?",
        answer:
          "High overnight water pressure, water hammer from fast-closing solenoid valves, corrosion where copper touches concrete, and ground movement in clay soil are the main culprits around Rouse Hill.",
      },
      {
        question: "Should I check my water pressure after a burst pipe is fixed?",
        answer:
          "Yes. If your home has no pressure limiting valve or an old valve has stuck open, high pressure can stress another weak joint later. We test static pressure at an outside tap as part of checking the repair.",
      },
    ],
    relatedServiceIntro:
      "If water is actively flooding your rooms right now, view our",
    relatedServiceSlugs: ["emergency-burst-pipe-plumber", "leak-detection"],
    alsoServicingSlugs: [
      "kellyville",
      "kellyville-ridge",
      "beaumont-hills",
      "the-ponds",
    ],
  },
  {
    slug: "emergency-burst-pipe-plumber",
    title: "Emergency burst pipe plumber",
    h1: "Emergency burst pipe plumber in Rouse Hill",
    metaTitlePart: "Emergency Burst Pipe Plumber Rouse Hill",
    metaDescription:
      "24/7 emergency burst pipe plumber in Rouse Hill. Immediate shut-off advice, fault isolation, fixed upfront quote and repair photos for your insurer.",
    shortDescription:
      "After-hours and urgent callouts to stop active flooding, isolate split lines and repair the break.",
    answerParagraph:
      "An emergency burst pipe plumber in Rouse Hill attends day or night when water is actively spraying, soaking ceilings or pooling around power points. Turn off the mains tap at your water meter first, then call us. A licensed local plumber will make the line safe, find the split pipe, quote a fixed repair price before starting and restore your water supply with photos and a written report.",
    immediateSteps: [
      {
        title: "Shut off at the meter or main tap",
        description:
          "Head to the front boundary or side garden, lift the meter cover if needed, and turn the isolation tap clockwise until it stops.",
      },
      {
        title: "Turn off the hot water system",
        description:
          "Switch off the isolation valve and power or gas supply to your hot water tank or continuous flow unit so it does not run dry or keep feeding a hot pipe.",
      },
      {
        title: "Switch off power to any wet areas if it is safe to reach",
        description:
          "If water is dripping near downlights, ceiling fans or wall sockets, switch off the affected circuit at the switchboard only if the board itself is dry.",
      },
      {
        title: "Photograph the damage for insurance",
        description:
          "Before mopping up, take clear photos and short video of the water flow, damaged flooring and wet walls on your phone.",
      },
      {
        title: "Call us",
        description:
          "Phone us straight away and describe where the water is coming from, whether the meter tap turned off, and your street in Rouse Hill or nearby.",
      },
    ],
    signs: [
      "Water pouring through light fittings, smoke alarms or sagging ceiling sheets.",
      "A burst flexi hose under a vanity or kitchen sink flooding cupboards and timber floors.",
      "Steaming hot water escaping from a split tempering valve or roof-space hot line.",
      "An outside copper pipe snapped by a mower, car or shifting garden sleeper spraying full mains pressure.",
      "The water meter tap is stiff or sheared and will not shut off completely.",
    ],
    process: [
      {
        title: "Triage on the phone",
        description:
          "We talk you through shutting down the water safely on the call so damage slows down before we even pull into your driveway.",
      },
      {
        title: "Confirm isolation on site",
        description:
          "When we arrive, we double-check the mains valve, bleed pressure out of the lowest garden tap and isolate only the broken branch if the rest of the house can stay on.",
      },
      {
        title: "Provide a fixed repair quote",
        description:
          "We inspect the burst, explain what failed and give you an exact upfront price before cutting or replacing any pipe.",
      },
      {
        title: "Complete the repair and pressure test",
        description:
          "We fit new pipework, restore water, bleed trapped air from your taps and check every joint while you watch.",
      },
    ],
    costFactors: [
      "After-hours, weekend and public holiday callouts carry different labour rates from standard weekday bookings. Beyond timing, the cost comes down to how quickly the burst can be reached and what needs replacing.",
      "A split braided flexi hose under a bathroom basin or an exposed pipe on a brick wall is straightforward to swap once isolated. A burst hidden behind double brick, under bathroom tiles or inside a tight roof pitch takes longer to expose, repair and test.",
      "If your main stop tap at the street is seized and needs temporary freezing or replacement to make the house safe, we include that clearly in the upfront quote before starting.",
    ],
    faqs: [
      {
        question: "What if my street water meter tap is stuck and will not turn?",
        answer:
          "Do not force a brittle plastic handle with pliers or it can snap off. Let us know on the phone. We carry meter keys and pipe-freezing gear to isolate water safely without flooding the front yard.",
      },
      {
        question: "Can you get water back on to the kitchen and toilets tonight?",
        answer:
          "If the burst is on a single branch line, such as an outside tap or an upstairs bathroom, we can sometimes cap and isolate just that section so the rest of the house has water until a larger wall repair is finished.",
      },
      {
        question: "Do you carry replacement pipes and flexi hoses in the van?",
        answer:
          "Yes. Our vans carry common sizes of copper, PEX, PVC, brass fittings and stainless braided hoses so most emergency burst repairs are finished in one visit.",
      },
      {
        question: "Who do I call first if I rent my home in Rouse Hill?",
        answer:
          "Under NSW tenancy rules a burst water service counts as an urgent repair. Turn the water off at the meter first, then contact your property manager or landlord straight away using their emergency number.",
      },
    ],
    relatedServiceIntro:
      "Once the immediate flood is stopped, read more about our standard",
    relatedServiceSlugs: ["burst-pipe-repair", "burst-water-main-repair"],
    alsoServicingSlugs: [
      "kellyville-ridge",
      "stanhope-gardens",
      "the-ponds",
      "box-hill",
    ],
  },
  {
    slug: "burst-water-main-repair",
    title: "Burst water main repair",
    h1: "Burst water main repair in Rouse Hill",
    metaTitlePart: "Burst Water Main Repair Rouse Hill",
    metaDescription:
      "Burst water main repair between your street meter and house in Rouse Hill. Ground tracing, trenching, pipe replacement and pressure testing.",
    shortDescription:
      "Locate and repair underground main supply pipes running between the street meter and your house.",
    answerParagraph:
      "Burst water main repair in Rouse Hill fixes underground supply pipes leaking between your street meter and the house entry point. If your front lawn stays boggy in dry weather or your water meter ticks over with every indoor tap closed, the buried main line has likely split. A licensed plumber traces the leak underground, repairs or replaces the pipe section and tests the line at mains pressure.",
    responsibilityNote: {
      heading: "Meter boundary and Sydney Water responsibility",
      paragraphs: [
        "In the Hills District, responsibility for water pipes usually changes at the water meter. Pipes and fittings on the street side before the meter generally belong to Sydney Water, while the private water service running from the meter outlet across your front yard and into the house is the property owner's responsibility.",
        "If water is bubbling up on the footpath, roadway or on the street side of the meter assembly itself, contact Sydney Water directly so they can inspect it. Always confirm the exact boundary and meter status with Sydney Water if you are unsure before authorising private excavation.",
      ],
    },
    signs: [
      "A green, spongy patch of grass in the front yard when nearby lawns are dry.",
      "Clean water bubbling out of driveway expansion joints, kerbs or garden retaining walls.",
      "A drop in pressure at every tap in the house, especially when two fixtures run together.",
      "Your water meter dial turns slowly overnight with no toilets refilling and no taps running.",
      "Higher than normal quarterly Sydney Water bills with no obvious indoor drips.",
      "Soil washing away from under front concrete paths or pavers.",
    ],
    process: [
      {
        title: "Verify the leak is on your side of the meter",
        description:
          "We shut off the main tap inside the house boundary or test the meter dial to confirm the water loss sits on the private supply line.",
      },
      {
        title: "Pinpoint the underground line",
        description:
          "Using acoustic listening gear and line tracing, we mark where the pipe runs and narrow down the split before digging a single trench.",
      },
      {
        title: "Quote the excavation and repair",
        description:
          "We give you an upfront fixed price covering trenching, pipe repair or replacement, backfilling and pressure testing.",
      },
      {
        title: "Excavate, repair and backfill",
        description:
          "We expose the burst section, replace damaged poly, copper or PVC main pipe using rated underground fittings, test for zero pressure drop and reinstate the trench neatly.",
      },
    ],
    costFactors: [
      "Underground main repairs depend mainly on how deep the pipe sits and what lies above it. A split poly pipe under turf takes far less digging than a main buried beneath concrete driveways, sandstone retaining walls or established tree roots.",
      "Line age and pipe type also matter. Older galvanised steel or brittle blue poly mains often split in more than one place once disturbed, so replacing the full run from the meter to the house wall can be better value than digging twice for repeated patch repairs.",
      "Trafficable surfaces, tight side-access clearances and whether concrete cutting is needed all shape the quote we prepare after tracing the line.",
    ],
    faqs: [
      {
        question: "How do I know if the burst is on my side or Sydney Water's side?",
        answer:
          "Check where the water is emerging and watch the meter. Water leaking after the meter on your block is normally the homeowner's pipe, while leaks on the street side or meter body usually sit with Sydney Water. Contact Sydney Water to confirm if water is coming from the meter assembly or street.",
      },
      {
        question: "Will you have to dig up my whole front driveway?",
        answer:
          "Not always. Tracing the pipe first keeps excavation to the immediate spot of the split, and where a full replacement runs under concrete we look at routing options through garden beds or trenching cleanly around hard surfaces.",
      },
      {
        question: "Why do underground water mains split in Rouse Hill?",
        answer:
          "Reactive clay soil across north-west Sydney swells in wet spells and shrinks in dry heat, putting bending stress on buried pipework. Tree roots, heavy vehicles parking over shallow lines and high mains pressure add to the strain.",
      },
      {
        question: "Can I claim a Sydney Water bill credit after a concealed main leak?",
        answer:
          "Sydney Water sometimes considers leak allowances for hidden underground bursts once a licensed plumber repairs the pipe. We provide a written repair summary and photos so you have the paperwork needed to check your eligibility.",
      },
    ],
    relatedServiceIntro:
      "If you suspect a slow underground drip without visible pooling yet, start with",
    relatedServiceSlugs: ["leak-detection", "burst-pipe-repair"],
    alsoServicingSlugs: [
      "kellyville",
      "beaumont-hills",
      "box-hill",
      "stanhope-gardens",
    ],
  },
  {
    slug: "leak-detection",
    title: "Leak detection",
    h1: "Leak detection in Rouse Hill",
    metaTitlePart: "Leak Detection Rouse Hill",
    metaDescription:
      "Non-invasive water leak detection in Rouse Hill. Pinpoint concealed bursts behind walls, under slabs and in yards before tearing out tiles or floors.",
    shortDescription:
      "Pinpoint hidden pipe leaks behind walls, under slabs or underground without guesswork digging.",
    answerParagraph:
      "Leak detection in Rouse Hill locates hidden water escapes behind walls, beneath concrete slabs and under lawns without unnecessary demolition. If your water bill jumped or your meter spins with all taps shut, a licensed plumber isolates hot, cold and irrigation lines, uses acoustic listening and pressure testing to pinpoint the fault, and gives you a clear upfront quote to repair the pipe cleanly.",
    signs: [
      "A rising water bill even though household water use has not changed.",
      "The little red or black leak indicator wheel on your water meter keeps moving when everything is off.",
      "Musty smells, damp carpet edges or mould along bottom wall plates with no obvious roof leak.",
      "A warm tile in the kitchen, hallway or laundry that stays warm long after showers finish.",
      "Faint ticking or water noise inside a stud wall late at night when the house is quiet.",
      "A hot water system that keeps firing on or refilling when nobody is using hot taps.",
    ],
    process: [
      {
        title: "Meter and isolation testing",
        description:
          "We test the water meter with all indoor and outdoor fixtures closed, then isolate the hot water system and individual zones to narrow down which pipe circuit is losing water.",
      },
      {
        title: "Pressure and acoustic checks",
        description:
          "Using pressure gauges and sensitive listening equipment, we follow the sound of escaping water along walls, concrete slabs and front yards.",
      },
      {
        title: "Mark the exact fault location",
        description:
          "Once we have narrowed the leak down to a tight spot, we show you where the pipe runs and explain what is causing the loss.",
      },
      {
        title: "Quote and carry out the repair",
        description:
          "We provide a fixed price to expose and fix the split pipe on the spot, or give you a written report if the leak sits inside strata or builder-warranty work.",
      },
    ],
    costFactors: [
      "The time needed to locate a concealed leak depends on the size of the property, how many plumbing zones exist and how deep the pipe sits. A single-storey slab home with a straightforward copper hot line takes less testing than a large two-storey house with irrigation loops, pool top-up lines and granny-flat branches.",
      "Where a leak sits under thick reinforced concrete or beneath timber decking, extra tracing steps help avoid cutting the wrong slab section. Keeping diagnostic testing targeted saves far more on reinstatement costs later.",
      "Once the leak is found, the repair quote depends on access, pipe material and any wall or trenching work required.",
    ],
    faqs: [
      {
        question: "How can I check for a hidden leak myself before calling?",
        answer:
          "Turn off every tap, dishwasher, washing machine and garden hose, make sure no toilet cisterns are refilling, and take a photo of your water meter numbers. Check the meter again 20 minutes later without using any water. If the digits or leak dial moved, you likely have a leak.",
      },
      {
        question: "Will leak detection damage my tiles or gyprock?",
        answer:
          "No. Testing uses meter isolation, pressure gauges and acoustic listening first so we do not cut walls or lift tiles until we know where the leak sits.",
      },
      {
        question: "Can a leak under a concrete slab be fixed without breaking the whole floor?",
        answer:
          "Yes. Once the break is pinpointed, we can either open one small square over the split or, if the pipe is older copper with multiple weak spots, reroute a new pipe cleanly overhead through the ceiling or wall.",
      },
      {
        question: "Do you handle the pipe repair once you find the leak?",
        answer:
          "Yes. Because a licensed plumber carries out the detection, we can quote and fix the burst or leaking pipe in the same visit once you approve the price.",
      },
    ],
    relatedServiceIntro:
      "Once the concealed fault is located, we complete the permanent",
    relatedServiceSlugs: ["burst-pipe-repair", "burst-water-main-repair"],
    alsoServicingSlugs: [
      "kellyville",
      "the-ponds",
      "beaumont-hills",
      "box-hill",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
