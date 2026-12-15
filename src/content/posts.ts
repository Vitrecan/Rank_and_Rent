export interface PostSection {
  heading: string;
  paragraphs: string[];
}

export interface PostItem {
  slug: string;
  title: string;
  metaTitlePart: string;
  metaDescription: string;
  published: boolean;
  date: string;
  readingTime: string;
  summary: string;
  intro: string;
  sections: PostSection[];
  relatedServiceSlugs: [string, string];
  relatedLocationSlug: string;
}

export const posts: PostItem[] = [
  {
    slug: "what-to-do-when-a-pipe-bursts",
    title: "What to do when a pipe bursts",
    metaTitlePart: "What To Do When A Pipe Bursts",
    metaDescription:
      "Step-by-step guide for the first ten minutes after a burst pipe in Rouse Hill: shut off your water, protect electrics, save evidence and call a plumber.",
    published: true,
    date: "2026-12-01",
    readingTime: "4 min read",
    summary:
      "A clear minute-by-minute checklist for the first ten minutes after water starts escaping inside or outside your home.",
    intro:
      "Hearing water hiss behind a plaster wall or watching water drip through a downstairs ceiling is stressful, especially late at night. What you do in the first ten minutes decides whether you face a simple pipe repair or weeks of drying out timber framing and replacing carpet. Work through these steps calmly in order.",
    sections: [
      {
        heading: "Minute one to three: stop the incoming water",
        paragraphs: [
          "Every second the mains stays open, full street pressure pushes more water into the house. Walk straight to your front boundary or side garden and turn off the main isolation valve at the water meter. Most residential meters in Rouse Hill and neighbouring suburbs sit inside a black or blue sunken box near the footpath or driveway.",
          "Turn the tap handle clockwise until it stops. If the handle is stiff, wrap a cloth around it for grip rather than forcing it with metal pliers, because old plastic handles can shear off. Once the meter tap is shut, open the lowest outdoor garden tap or downstairs laundry cold tap to drain residual pressure out of the pipes.",
          "If the burst is confined to a single vanity, toilet or kitchen sink and you can see a small stainless braided hose spraying, you may be able to turn the local mini-stop tap under that fixture clockwise as well. Still shut the street meter off if you are not sure the mini-stop held completely.",
        ],
      },
      {
        heading: "Minute three to five: isolate the hot water system",
        paragraphs: [
          "Turning off the street meter stops fresh cold water entering your home, yet a full storage tank or active hot water unit can still feed a split hot line or overheat if left running dry. Walk outside to your hot water unit and close the cold water inlet valve sitting underneath or beside the tank.",
          "Next, switch off the unit's power supply. For electric storage or heat-pump systems, flip the dedicated hot water circuit breaker off at your main switchboard. For continuous-flow gas units, turn off the gas isolation valve on the feed pipe below the unit or unplug the unit only if the wall socket and area around it are completely dry.",
        ],
      },
      {
        heading: "Minute five to seven: make electrics and ceilings safe",
        paragraphs: [
          "Water and household wiring do not mix. If water is dripping near ceiling downlights, exhaust fans, smoke alarms or power points, walk to your switchboard and switch off the affected lighting or power circuits, provided the switchboard itself is dry. Never touch switches, appliances or damp walls with wet hands or while standing in pooled water.",
          "If a plasterboard ceiling is bowing downward under the weight of trapped water, keep everyone out of that room. Do not stand directly under the bulge. If the bulge looks close to collapsing onto timber flooring or furniture below, and it is safe to step into the doorway with a dry broom handle and a bucket, some homeowners carefully pierce a small hole at the lowest point to let water drain cleanly into buckets instead of bringing down an entire sheet of wet gyprock. If you are unsure or electricity is nearby, leave the ceiling alone and stay clear.",
        ],
      },
      {
        heading: "Minute seven to nine: take photos before cleaning up",
        paragraphs: [
          "Before you roll up rugs or push water toward the back door with a mop, pull out your phone and take five or six clear photos plus a short video. Capture where the water is coming from, any bubbling paint, soaked skirting boards, pooled water on floorboards and the state of your water meter.",
          "Home and contents insurers routinely ask for photos showing the water escape before clean-up starts, and renters need clear proof for their property manager or landlord. Once you have those photos, move furniture legs onto dry blocks or foil, lay down old towels along doorways to block water spreading into dry rooms, and lift power boards off wet floors.",
        ],
      },
      {
        heading: "Minute nine to ten: call a licensed local plumber",
        paragraphs: [
          "When water is stopped and electrics are safe, call our [[service:emergency-burst-pipe-plumber|emergency burst pipe plumber]] line. Tell us what suburb you are in, whether the meter valve shut off completely, and whether the burst looks like a flexi hose, a wall pipe or an outside line. If you are in a two-storey home in [[location:kellyville-ridge|Kellyville Ridge]] or nearby, mention whether water came through an upstairs floor so we bring the right wall and ceiling access tools.",
          "If you rent your home in NSW, remember that a burst water service counts as an urgent repair under NSW tenancy rules. Contact your real estate agent or landlord straight after shutting off the meter so they can authorise the [[service:burst-pipe-repair|burst pipe repair]] without delay.",
        ],
      },
    ],
    relatedServiceSlugs: ["emergency-burst-pipe-plumber", "burst-pipe-repair"],
    relatedLocationSlug: "kellyville-ridge",
  },
  {
    slug: "how-to-turn-off-your-water-at-the-meter",
    title: "How to turn off your water at the meter",
    metaTitlePart: "Turn Off Water At Your Meter",
    metaDescription:
      "Learn where to find your Sydney Water meter in Rouse Hill, which way to turn the isolation valve, and what to do if the meter tap is buried or stuck.",
    published: true,
    date: "2026-12-05",
    readingTime: "4 min read",
    summary:
      "Where to find your residential water meter, which valve turns the house off, and how to test that water has stopped.",
    intro:
      "Everyone knows they have a water meter somewhere out the front, yet most people never look at it until water is spraying across the laundry floor. Finding the box in daylight and knowing which way the tap turns takes very little time and can prevent major water damage when a pipe lets go.",
    sections: [
      {
        heading: "Where the meter sits on most Hills District blocks",
        paragraphs: [
          "In Rouse Hill and newer estates such as [[location:the-ponds|The Ponds]], the water meter usually sits inside a rectangular black or dark blue plastic box set flush into the front lawn or garden bed within a metre or two of the street kerb or driveway edge.",
          "In older brick areas, the meter sometimes sits above ground on a short copper or galvanised standpipe just inside the front fence line, occasionally tucked behind a letterbox or low hedge. On corner blocks, check both street frontages if it is not near the driveway. If you live in a townhouse or villa complex with a shared driveway, meters are often grouped together in a small metal cabinet or row of boxes near the front visitor bays, with your unit number stamped on a tag beside the dial.",
        ],
      },
      {
        heading: "What is inside the meter box",
        paragraphs: [
          "Lift the plastic lid carefully with a flat screwdriver or garden trowel, watching for spiders or ants before reaching in. Inside you will see a round brass-and-glass dial with black and red numbers, and an isolation tap screwed directly onto the inlet side of the meter.",
          "The tap looks like either a small plastic butterfly handle, a metal T-bar, or a brass quarter-turn lever. On some older meters, you may see a second tap on the house side of the assembly, though most homes rely on the single inlet stop tap right before the meter body.",
        ],
      },
      {
        heading: "Which way to turn the tap off",
        paragraphs: [
          "For standard screw-down T-bars and butterfly handles, turn clockwise, the same direction a clock hand moves, until the handle stops firmly. That usually takes several full turns. Do not stop after half a turn just because resistance eases slightly; keep turning smoothly until the valve seats cleanly on its internal washer.",
          "If your meter has a flat quarter-turn ball valve lever instead of a round tap, turn the lever 90 degrees so it sits crossways across the pipe rather than pointing along the pipe. When a lever points parallel to the pipe, water is on. When it sits at right angles across the pipe, water is off.",
          "Remember that shutting the meter only stops cold street supply entering the block. Walk straight over to your hot water tank or continuous-flow unit and close its cold inlet tap too, then switch off the hot water breaker or gas valve so the system cannot run dry or keep pushing warm water toward a split pipe.",
        ],
      },
      {
        heading: "How to confirm the water is actually off",
        paragraphs: [
          "Never assume the valve held completely just because the handle stopped turning. Walk inside and open a cold tap over the kitchen sink or laundry tub. Water will gush for a few seconds as trapped pressure drains out of the pipes, then slow to a trickle and stop.",
          "In a two-storey home, open an upstairs bathroom tap briefly after closing the meter so air can enter from above while you drain water out of a downstairs garden tap. That drops pressure inside upstairs wall cavities much quicker when a ceiling pipe or shower mixer line is leaking.",
          "If cold water keeps flowing steadily after thirty seconds, the meter tap has either only been turned part-way or the rubber washer inside the stop cock has perished. Go back to the meter and check whether the small red or black star wheel on the meter dial is still spinning. If it keeps turning steadily while all house taps are shut, either the meter tap is passing water or there could be a fault requiring [[service:burst-water-main-repair|burst water main repair]] or meter replacement.",
        ],
      },
      {
        heading: "What to do when the meter tap will not budge",
        paragraphs: [
          "If a buried meter box is packed with soil or tree roots, clear away loose dirt around the handle gently by hand or with a small trowel before trying to turn it. Never hammer a seized tap or twist a brittle plastic butterfly handle with big multigrips. Snapping the plastic top off leaves you unable to isolate the house at all.",
          "If the valve is jammed solid or leaking around the spindle while water is pouring inside, call an [[service:emergency-burst-pipe-plumber|emergency burst pipe plumber]] straight away. Plumbers carry proper meter keys and pipe-freezing tools to shut off the flow safely without damaging Sydney Water's inlet assembly. Remember that the inlet tap and meter itself normally belong to Sydney Water, so if the meter body itself is leaking before the dial, contact Sydney Water directly to report a faulty meter.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "emergency-burst-pipe-plumber",
      "burst-water-main-repair",
    ],
    relatedLocationSlug: "the-ponds",
  },
  {
    slug: "how-much-does-burst-pipe-repair-cost-in-sydney",
    title: "How much does burst pipe repair cost in Sydney",
    metaTitlePart: "Burst Pipe Repair Cost Factors Sydney",
    metaDescription:
      "What actually determines the price of fixing a burst pipe in north-west Sydney: access, pipe type, after-hours timing, tracing and valve checks.",
    published: true,
    date: "2026-12-10",
    readingTime: "5 min read",
    summary:
      "The practical factors that make one burst pipe repair quick and another more involved, and what to check on a quote.",
    intro:
      "When water is on the floor, one of the first questions homeowners ask is what the repair will cost. No honest plumber can quote an exact figure over the phone without seeing the pipe, because two jobs that sound identical on a phone call can require completely different work once the wall or ground is opened. Understanding what drives the final price helps you compare quotes fairly and avoid nasty surprises.",
    sections: [
      {
        heading: "Where the pipe sits and how hard it is to reach",
        paragraphs: [
          "Access is the single biggest driver of labour time on any [[service:burst-pipe-repair|burst pipe repair]]. A split copper elbow exposed on an outside brick wall or a burst braided flexi hose under a bathroom basin can be isolated, cut out and replaced in plain sight without touching tiles or plasterboard.",
          "By contrast, a split hot water line running inside a timber stud wall behind bathroom tiles, across a low roof pitch, or under a reinforced concrete garage slab takes careful tracing and controlled access before the plumber can even lay hands on the pipe. Even two-storey homes with tight ceiling cavities or ducted air-conditioning ducts running beside plumbing risers take extra care to open neatly.",
          "Keep in mind that plumbers quote for finding and fixing the plumbing fault itself. Patching gyprock, repainting ceilings or retiling shower walls afterwards is normally quoted separately by the relevant trade unless agreed otherwise.",
        ],
      },
      {
        heading: "Pipe material and condition around the break",
        paragraphs: [
          "What the pipe is made of changes both materials and repair method. Modern copper and metric PEX lines connect cleanly with standard press or crimp fittings, provided enough sound pipe remains on either side of the split and there is room to swing tools inside the wall frame.",
          "In older homes around [[location:kellyville|Kellyville]] and neighbouring suburbs, original copper lines corroded by damp clay soil or older black or grey polybutylene pipes often cannot simply take a short slip coupling. If the copper wall is paper-thin for half a metre in each direction, the plumber has to cut further back until solid metal is reached, or transition safely to compliant modern pipework so the joint does not fail again a week later.",
          "If the burst sits underground on the supply pipe between your front water meter and the house wall, trench depth, tree roots and whether concrete paths or driveways sit over the pipe also add excavation and backfill time compared with an open turf yard.",
        ],
      },
      {
        heading: "Whether the leak is obvious or hidden",
        paragraphs: [
          "When water is spraying out of a visible pipe, fault finding takes seconds. When you only see damp skirting boards, a warm tile on a slab or a spinning water meter with dry floors, the job starts with [[service:leak-detection|leak detection]].",
          "Tracing a concealed pipe requires isolating hot, cold and outdoor zones, testing static and drop pressure, and using acoustic listening gear before cutting a single square of plaster or lifting a paver. While diagnostic testing adds an upfront step, pinpointing the break first avoids tearing open healthy walls or digging blind trenches across your lawn.",
          "In some slab homes with older copper pipes running underneath bathrooms or hallways, tracing also shows whether repairing one spot makes sense or whether rerouting a fresh line overhead through the ceiling cavity avoids breaking up tiles altogether.",
        ],
      },
      {
        heading: "Time of day and urgency",
        paragraphs: [
          "Standard weekday bookings during business hours carry different callout rates from late-night, weekend or public-holiday emergency attendances. If you can isolate a single fixture using its local mini-stop tap or comfortably shut off the house main overnight without losing essential facilities, booking a standard morning slot can lower the callout component.",
          "When the main tap will not shut off or a split hot water pipe is flooding living spaces, immediate after-hours attendance prevents far worse damage to timber flooring, carpet, skirting boards and cabinetry than waiting until Monday morning.",
          "If a burst happens on a rental property in NSW, remember that burst water services are classed as urgent repairs. Always call your agent or landlord first after shutting the meter off so approval is recorded cleanly before an emergency tradesperson attends.",
        ],
      },
      {
        heading: "Supporting valves and documentation for insurance",
        paragraphs: [
          "A burst pipe rarely fails in complete isolation. While repairing the break, a thorough plumber checks static water pressure at a garden tap and inspects nearby tempering valves, pressure limiting valves and flexible hoses. If high overnight mains pressure triggered the burst, replacing a seized pressure limiting valve at the same time protects the rest of your home.",
          "Before approving any job, ask for a clear fixed price covering parts, labour and testing once the break has been inspected, rather than an open-ended hourly guess. Also check that your invoice includes clear before-and-after photos and a written note explaining what failed, because insurers and strata managers typically ask for both before assessing a claim or a concealed-leak water bill allowance.",
        ],
      },
    ],
    relatedServiceSlugs: ["burst-pipe-repair", "leak-detection"],
    relatedLocationSlug: "kellyville",
  },
  {
    slug: "does-home-insurance-cover-a-burst-pipe",
    title: "Does home insurance cover a burst pipe",
    metaTitlePart: "Home Insurance And Burst Pipes",
    metaDescription:
      "General guide on how Australian home and contents policies treat burst pipes and water escape damage, and what photos and records to keep for your claim.",
    published: false,
    date: "2026-12-12",
    readingTime: "4 min read",
    summary:
      "How policies generally separate sudden water damage from gradual pipe wear, and what photos to take before calling.",
    intro: "",
    sections: [],
    relatedServiceSlugs: ["burst-pipe-repair", "leak-detection"],
    relatedLocationSlug: "beaumont-hills",
  },
  {
    slug: "signs-of-a-hidden-water-leak",
    title: "Signs of a hidden water leak",
    metaTitlePart: "Signs Of A Hidden Water Leak",
    metaDescription:
      "Early warning signs of a concealed pipe leak behind plaster walls, under concrete slabs or in your front yard across Rouse Hill and The Hills District.",
    published: false,
    date: "2026-12-14",
    readingTime: "4 min read",
    summary:
      "How to spot a concealed pipe leak early using your water meter, floor warmth, wall marks and sound checks.",
    intro: "",
    sections: [],
    relatedServiceSlugs: ["leak-detection", "burst-water-main-repair"],
    relatedLocationSlug: "stanhope-gardens",
  },
  {
    slug: "why-pipes-burst",
    title: "Why pipes burst",
    metaTitlePart: "Why Pipes Burst In North-West Sydney",
    metaDescription:
      "Why copper, PEX and poly pipes split across Rouse Hill: high mains pressure, ageing pipework, invasive tree roots and reactive western Sydney clay soil.",
    published: false,
    date: "2026-12-15",
    readingTime: "4 min read",
    summary:
      "The four main causes of burst pipes in Rouse Hill homes, from overnight pressure spikes to reactive clay movement.",
    intro: "",
    sections: [],
    relatedServiceSlugs: ["burst-pipe-repair", "burst-water-main-repair"],
    relatedLocationSlug: "box-hill",
  },
];

export function getPublishedPosts(): PostItem[] {
  return posts.filter((post) => post.published);
}

export function getPostBySlug(slug: string): PostItem | undefined {
  return posts.find((post) => post.slug === slug && post.published);
}
