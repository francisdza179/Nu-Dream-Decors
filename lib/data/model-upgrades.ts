export interface ModelUpgrades {
  upgrades: string[];
  description?: string;
}

const defaultUpgrades: ModelUpgrades = {
  upgrades: [
    "LED & Lighting upgrades",
    "Audio system enhancements",
    "Seat covers & upholstery",
    "Sun films & tinting",
    "Interior styling packages",
    "Exterior styling & protection",
  ],
  description:
    "We offer a wide range of genuine accessories and upgrades tailored to this model.",
};

const modelUpgrades: Record<string, Record<string, ModelUpgrades>> = {
  "maruti-suzuki": {
    swift: {
      upgrades: [
        "Projector LED headlamps with DRLs",
        "7-inch touchscreen infotainment upgrade",
        "Leatherette seat covers with contrast stitching",
        "Alloy wheel refurbishment or upsizing",
        "Body graphics and spoiler kit",
        "Premium sun film with UV rejection",
      ],
      description:
        "The Swift is a city favourite. We add premium touches that match its sporty character without going over the top.",
    },
    baleno: {
      upgrades: [
        "360-degree camera integration",
        "Ambient lighting with app control",
        "Custom-fit 7D floor mats",
        "Premium audio upgrade with subwoofer",
        "Chrome delete and black-out package",
        "Windshield & window UV protection film",
      ],
      description:
        "Baleno owners love a clean, premium cabin. We enhance comfort, tech, and road presence in equal measure.",
    },
    brezza: {
      upgrades: [
        "LED fog lamps and off-road light bar",
        "Roof rails and side steppers",
        "Leather seat upholstery with perforation",
        "9-inch Android infotainment system",
        "Bonnet guard and bumper protectors",
        "Ceramic coating for UV & dust resistance",
      ],
      description:
        "The Brezza deserves a bold, SUV-ready look. Our upgrades add utility, protection, and style for everyday drives.",
    },
    alto: {
      upgrades: [
        "LED headlamp bulbs",
        "Basic seat covers & steering cover",
        "Reverse parking sensors",
        "Door visors and mud flaps",
        "Basic sun film package",
      ],
      description:
        "Practical upgrades that improve daily usability and keep your Alto looking fresh.",
    },
    dzire: {
      upgrades: [
        "Premium leather seat covers",
        "Touchscreen infotainment upgrade",
        "Rear parking camera",
        "Ambient footwell lighting",
        "Chrome garnish package",
        "High-IRR sun film",
      ],
      description:
        "A compact sedan that looks best with subtle, executive-style enhancements.",
    },
    ertiga: {
      upgrades: [
        "Captain seat conversion option",
        "Rear entertainment screens",
        "Premium 7D mat set for all rows",
        "Roof carrier and cross bars",
        "Full-cabin ambient lighting",
        "Paint Protection Film front kit",
      ],
      description:
        "Family trips get better with comfort, entertainment, and protection upgrades for the Ertiga.",
    },
    "wagon-r": {
      upgrades: [
        "LED headlamp upgrade",
        "Seat covers & steering wrap",
        "Touchscreen stereo with reverse cam",
        "Body side mouldings",
        "Anti-rust underbody coating",
      ],
      description:
        "Functional upgrades that make the practical Wagon R even more convenient.",
    },
    fronx: {
      upgrades: [
        "LED DRL & projector upgrade",
        "Premium leatherette upholstery",
        "Wireless charger & ambient lighting",
        "Alloy wheel upgrade",
        "Ceramic coating",
      ],
      description:
        "The Fronx gets a modern, upscale makeover with tech and style-focused accessories.",
    },
  },
  hyundai: {
    creta: {
      upgrades: [
        "Panoramic roof ambient light kit",
        "10-inch Android infotainment upgrade",
        "Ventilated seat covers",
        "Front & rear dash camera setup",
        "Body kit with front & rear diffusers",
        "Paint Protection Film full body",
      ],
      description:
        "Creta is one of Chennai's most upgraded SUVs. We offer a full premium package inside and out.",
    },
    venue: {
      upgrades: [
        "LED headlamp cluster upgrade",
        "Wireless Android Auto / Apple CarPlay head unit",
        "Premium fabric/leather seat covers",
        "Roof wrap & ORVM covers",
        "Rear spoiler and side skirts",
        "Nano-ceramic sun film",
      ],
      description:
        "The Venue is perfect for urban styling. Our upgrades give it a distinct street presence.",
    },
    i20: {
      upgrades: [
        "Projector headlamps with LED DRLs",
        "Premium sound system upgrade",
        "Leatherette seat covers",
        "Ambient lighting kit",
        "Alloy wheel upsizing",
        "Windshield protection film",
      ],
      description:
        "Premium hatch upgrades that match the i20's sporty, feature-rich personality.",
    },
    verna: {
      upgrades: [
        "LED headlamps with sequential indicators",
        "Premium leather upholstery",
        "Dashcam with parking mode",
        "Chrome delete package",
        "Sunroof wind deflector",
        "Ceramic coating & PPF combo",
      ],
      description:
        "A sedan that deserves executive-level comfort and protection upgrades.",
    },
    santro: {
      upgrades: [
        "LED bulbs & fog lamps",
        "Seat covers & mats",
        "Touchscreen stereo",
        "Reverse parking sensors",
      ],
      description:
        "Simple, value-for-money upgrades that improve everyday convenience.",
    },
    aura: {
      upgrades: [
        "Premium seat covers",
        "Infotainment upgrade",
        "Ambient lighting",
        "Sun film & body protection",
      ],
      description:
        "Compact sedan upgrades focused on comfort and clean styling.",
    },
    tucson: {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera upgrade",
        "Panoramic roof ambient kit",
        "Full PPF application",
        "High-end audio upgrade",
      ],
      description:
        "The Tucson gets a luxury treatment with premium comfort and protection packages.",
    },
    alcazar: {
      upgrades: [
        "Captain seat upgrade",
        "Rear entertainment system",
        "Premium 7D mats all rows",
        "Full PPF & ceramic coating",
        "Ambient lighting package",
      ],
      description:
        "Family SUV upgrades that add luxury, comfort, and long-term paint protection.",
    },
  },
  tata: {
    nexon: {
      upgrades: [
        "LED projector headlamps with DRLs",
        "Dashcam with ADAS features",
        "Premium seat covers & cushions",
        "Roof rails and cladding kit",
        "Subwoofer & amplifier audio setup",
        "Ceramic coating with 5-year warranty",
      ],
      description:
        "The Nexon is a popular canvas for personalization. We enhance safety, sound, and style.",
    },
    punch: {
      upgrades: [
        "LED fog lamps with DRLs",
        "Roof rails & cladding",
        "Custom-fit seat covers",
        "Touchscreen infotainment",
        "Alloy wheel styling",
        "UV-rejecting sun film",
      ],
      description:
        "Compact SUV styling that makes the Punch look tougher and feel more premium.",
    },
    harrier: {
      upgrades: [
        "Matrix-style LED headlamps",
        "Panoramic sunroof ambient lighting",
        "Premium nappa leather seat covers",
        "360-degree surround view camera",
        "Full body PPF with self-healing film",
        "High-fidelity audio system upgrade",
      ],
      description:
        "The Harrier commands road presence. We match that with flagship-level accessories and protection.",
    },
    safari: {
      upgrades: [
        "Captain seat configuration",
        "Rear-seat entertainment screens",
        "Full-cabin ambient lighting",
        "Premium leather upholstery",
        "Paint Protection Film full body",
        "Off-road accessory package",
      ],
      description:
        "India's flagship SUV deserves a flagship upgrade package for family and adventure.",
    },
    altroz: {
      upgrades: [
        "LED projector headlamps",
        "Premium seat covers",
        "Touchscreen infotainment",
        "Ambient lighting",
        "Alloy wheels",
      ],
      description:
        "Premium hatch upgrades for a refined daily driver.",
    },
    tiago: {
      upgrades: [
        "LED headlamp bulbs",
        "Seat covers & steering cover",
        "Touchscreen stereo with cam",
        "Body graphics",
        "Basic sun film",
      ],
      description:
        "Affordable upgrades that add comfort and a personal touch to the Tiago.",
    },
    tigor: {
      upgrades: [
        "Premium seat covers",
        "Infotainment upgrade",
        "Reverse camera",
        "Ambient lighting",
        "Sun film package",
      ],
      description:
        "Subcompact sedan upgrades focused on value and clean styling.",
    },
  },
  mahindra: {
    thar: {
      upgrades: [
        "Off-road LED light bar & pod lights",
        "All-terrain tyre & alloy package",
        "Snorkel and bash plate kit",
        "Waterproof seat covers",
        "Roof carrier & jerry can mount",
        "Heavy-duty underbody protection",
      ],
      description:
        "Built for the trail. Our Thar upgrades add capability, protection, and personality.",
    },
    xuv700: {
      upgrades: [
        "ADAS calibration-safe dashcam",
        "Premium leather seat upholstery",
        "Full-cabin ambient lighting",
        "Panoramic roof sunshade & lighting",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Tech-forward SUV upgrades that complement the XUV700's advanced features.",
    },
    scorpio: {
      upgrades: [
        "LED headlamp & taillamp upgrade",
        "Premium seat covers for 7/9 seats",
        "Roof rails & side footsteps",
        "Bonnet guard & bumper protectors",
        "Reverse camera with sensors",
        "Underbody anti-rust coating",
      ],
      description:
        "The Scorpio gets rugged, practical upgrades suited to Indian road conditions.",
    },
    bolero: {
      upgrades: [
        "LED headlamp upgrade",
        "Heavy-duty seat covers",
        "Reverse parking kit",
        "Mud flaps & body cladding",
        "Anti-rust underbody coating",
      ],
      description:
        "Tough, functional upgrades for the hard-working Bolero.",
    },
    xv300: {
      upgrades: [
        "LED lighting package",
        "Premium seat covers",
        "Infotainment upgrade",
        "Sun film & ceramic coating",
      ],
      description:
        "Urban SUV upgrades for a sharper look and better cabin comfort.",
    },
    marazzo: {
      upgrades: [
        "Captain seat configuration",
        "Rear entertainment package",
        "Premium mats all rows",
        "Ambient lighting",
        "Paint protection film",
      ],
      description:
        "MPV upgrades that make long family journeys more comfortable.",
    },
  },
  toyota: {
    "innova-crysta": {
      upgrades: [
        "Captain seat upgrade with recline",
        "Roof-mounted entertainment screens",
        "Premium leather upholstery",
        "Full-cabin ambient lighting",
        "Door steppers and chrome garnish",
        "Full body PPF & ceramic coating",
      ],
      description:
        "The Innova Crysta is India's favourite family MPV. We add luxury touches for every passenger.",
    },
    "innova-hycross": {
      upgrades: [
        "Premium lounge seat upholstery",
        "Ottoman captain seat configuration",
        "Panoramic roof sunshade & ambient lighting",
        "Roof-mounted entertainment screens",
        "Full-cabin custom floor mats",
        "Full body PPF & ceramic coating",
      ],
      description:
        "Premium MPV upgrades that bring first-class comfort and technology to the Innova Hycross.",
    },
    fortuner: {
      upgrades: [
        "LED headlamp & sequential tail lamp upgrade",
        "Premium nappa leather seat upholstery",
        "Body kit with front & rear bumpers",
        "High-output audio system",
        "Full body Paint Protection Film",
        "Off-road protection & snorkel kit",
      ],
      description:
        "The Fortuner is a statement SUV. Our upgrades match its road presence and premium status.",
    },
    camry: {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Premium audio upgrade",
        "Full PPF & ceramic coating",
        "Ambient lighting",
      ],
      description:
        "Premium sedan upgrades befitting the Camry's executive character.",
    },
    glanza: {
      upgrades: [
        "LED headlamp DRL upgrade",
        "Premium seat covers",
        "Touchscreen infotainment",
        "Alloy wheels",
        "Sun film & ceramic coating",
      ],
      description:
        "Hatchback upgrades that add premium appeal to the Glanza.",
    },
    "urban-cruiser-hyryder": {
      upgrades: [
        "LED fog lamps & DRLs",
        "Premium seat covers",
        "Roof rails & side cladding",
        "Touchscreen infotainment",
        "Sun film & ceramic coating",
      ],
      description:
        "Hybrid SUV upgrades tailored to the Urban Cruiser Hyryder's style and everyday practicality.",
    },
    hilux: {
      upgrades: [
        "Off-road LED lighting",
        "Bed liner & tonneau cover",
        "All-terrain wheel & tyre package",
        "Heavy-duty seat covers",
        "Underbody & rust protection",
      ],
      description:
        "Pickup upgrades built for work, off-roading, and durability.",
    },
  },
  honda: {
    city: {
      upgrades: [
        "LED projector headlamps with DRLs",
        "Premium leather seat upholstery",
        "Touchscreen infotainment with Android Auto",
        "Ambient lighting & footwell lights",
        "Chrome delete & black-out package",
        "Paint Protection Film front kit",
      ],
      description:
        "The City is a refined sedan. Our upgrades keep it elegant while adding modern tech.",
    },
    amaze: {
      upgrades: [
        "LED headlamp bulbs",
        "Premium seat covers",
        "Reverse camera & sensors",
        "Infotainment upgrade",
        "Sun film package",
      ],
      description:
        "Compact sedan upgrades focused on comfort and daily convenience.",
    },
    elevate: {
      upgrades: [
        "LED headlamp & DRL upgrade",
        "Premium leatherette seats",
        "Roof rails & cladding",
        "Dashcam setup",
        "Ceramic coating & sun film",
      ],
      description:
        "The Elevate gets a confident SUV look with practical comfort upgrades.",
    },
    accord: {
      upgrades: [
        "Executive leather upholstery",
        "Premium audio system",
        "Full PPF & ceramic coating",
        "Ambient lighting package",
        "Rear seat comfort kit",
      ],
      description:
        "Flagship sedan upgrades for a premium driving experience.",
    },
    civic: {
      upgrades: [
        "Sporty LED headlamps",
        "Performance-style body kit",
        "Premium leather seats",
        "High-end audio upgrade",
        "Alloy wheel upsizing",
        "Ceramic coating",
      ],
      description:
        "Sporty, premium upgrades that match the Civic's character.",
    },
  },
  kia: {
    seltos: {
      upgrades: [
        "LED headlamps with connected DRLs",
        "10-inch infotainment upgrade",
        "Ventilated seat covers",
        "Ambient lighting with music sync",
        "Roof rails & side steppers",
        "Full body PPF & ceramic coating",
      ],
      description:
        "The Seltos is a style leader. We add premium tech, comfort, and protection.",
    },
    sonet: {
      upgrades: [
        "LED headlamp & fog lamp upgrade",
        "Premium seat covers & cushions",
        "Roof wrap & ORVM covers",
        "Touchscreen infotainment",
        "Body kit & spoiler",
        "Nano-ceramic sun film",
      ],
      description:
        "Compact SUV upgrades that give the Sonet a bold, customised look.",
    },
    carens: {
      upgrades: [
        "Captain seat upgrade",
        "Rear entertainment screens",
        "Premium mats all rows",
        "Ambient lighting",
        "Paint Protection Film",
      ],
      description:
        "MPV-focused upgrades for family comfort and long-trip convenience.",
    },
    ev6: {
      upgrades: [
        "Aerodynamic wheel upgrade",
        "Premium vegan leather seat covers",
        "EV-specific dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric performance car upgrades focused on efficiency, tech, and protection.",
    },
    carnival: {
      upgrades: [
        "VIP captain seat configuration",
        "Rear lounge entertainment system",
        "Premium leather upholstery",
        "Full-cabin ambient lighting",
        "Paint Protection Film full body",
        "Premium audio upgrade",
      ],
      description:
        "Luxury MPV upgrades that transform the Carnival into a first-class lounge.",
    },
  },
  volkswagen: {
    virtus: {
      upgrades: [
        "LED headlamps with dynamic indicators",
        "Premium leatherette upholstery",
        "Touchscreen infotainment upgrade",
        "Ambient lighting kit",
        "Chrome delete package",
        "Ceramic coating & PPF",
      ],
      description:
        "European sedan styling with premium comfort and protection upgrades.",
    },
    taigun: {
      upgrades: [
        "LED headlamp & DRL upgrade",
        "Premium seat covers",
        "Roof rails & cladding",
        "Audio upgrade with subwoofer",
        "Sun film & ceramic coating",
      ],
      description:
        "The Taigun gets a sporty, premium SUV makeover.",
    },
    polo: {
      upgrades: [
        "GT-style body kit",
        "LED headlamps & taillamps",
        "Premium seat covers",
        "Alloy wheel upsizing",
        "Performance-style exhaust tip",
        "Ceramic coating",
      ],
      description:
        "Hot-hatch upgrades that bring out the Polo's sporty DNA.",
    },
    tiguan: {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera upgrade",
        "Panoramic roof ambient kit",
        "Full PPF application",
        "High-end audio upgrade",
      ],
      description:
        "Premium SUV upgrades for a refined, luxury driving experience.",
    },
  },
  skoda: {
    kushaq: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium seat covers",
        "Touchscreen infotainment",
        "Roof rails & cladding",
        "Sun film & ceramic coating",
      ],
      description:
        "Compact SUV upgrades for a sharper, more premium look.",
    },
    slavia: {
      upgrades: [
        "LED headlamps with DRLs",
        "Premium leatherette upholstery",
        "Ambient lighting",
        "Infotainment upgrade",
        "Paint Protection Film",
      ],
      description:
        "Sedan upgrades that add elegance and modern tech to the Slavia.",
    },
    kodiaq: {
      upgrades: [
        "Premium nappa leather seats",
        "360-degree camera",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades befitting the Kodiaq's premium positioning.",
    },
    superb: {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Premium audio system",
        "Full PPF & ceramic coating",
        "Ambient lighting",
      ],
      description:
        "Premium sedan upgrades for executive comfort and style.",
    },
    octavia: {
      upgrades: [
        "LED headlamps with dynamic indicators",
        "Premium leather seats",
        "Infotainment upgrade",
        "Ambient lighting",
        "Alloy wheel upsizing",
        "Ceramic coating",
      ],
      description:
        "Sporty-luxury upgrades that match the Octavia's character.",
    },
  },
  renault: {
    kwid: {
      upgrades: [
        "LED headlamp bulbs",
        "Seat covers & mats",
        "Touchscreen stereo",
        "Body cladding",
        "Basic sun film",
      ],
      description:
        "Value-focused upgrades that improve everyday usability.",
    },
    triber: {
      upgrades: [
        "Premium seat covers all rows",
        "Infotainment upgrade",
        "Ambient lighting",
        "Roof rails",
        "Sun film package",
      ],
      description:
        "MPV upgrades for family comfort on a budget.",
    },
    kiger: {
      upgrades: [
        "LED fog lamps & DRLs",
        "Premium seat covers",
        "Roof rails & cladding",
        "Touchscreen stereo",
        "Body protection film",
      ],
      description:
        "Compact SUV upgrades for a sporty, youthful look.",
    },
    duster: {
      upgrades: [
        "LED headlamp & fog lamp upgrade",
        "Premium seat covers",
        "Roof rails & side steps",
        "Sun film & ceramic coating",
        "Underbody anti-rust coating",
      ],
      description:
        "Rugged SUV upgrades for the Duster — built for comfort, protection, and everyday adventure.",
    },
  },
  mg: {
    hector: {
      upgrades: [
        "Connected LED DRL & headlamp upgrade",
        "Premium leather upholstery",
        "360-degree camera calibration",
        "Panoramic roof ambient kit",
        "Full body PPF & ceramic coating",
        "High-fidelity audio upgrade",
      ],
      description:
        "The Hector is a tech-heavy SUV. We add luxury and protection to match.",
    },
    astor: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium seat covers",
        "Roof rails & cladding",
        "Ambient lighting",
        "Sun film & ceramic coating",
      ],
      description:
        "Compact SUV upgrades that add premium appeal to the Astor.",
    },
    "zs-ev": {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Vegan leather seat covers",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
      ],
      description:
        "Electric SUV upgrades focused on efficiency, comfort, and protection.",
    },
    gloster: {
      upgrades: [
        "VIP captain seat configuration",
        "Rear entertainment system",
        "Premium nappa leather upholstery",
        "Full-cabin ambient lighting",
        "Full body PPF & ceramic coating",
        "Premium audio upgrade",
      ],
      description:
        "Full-size luxury SUV upgrades for a first-class experience.",
    },
    comet: {
      upgrades: [
        "Connected LED light bar styling",
        "Premium seat covers",
        "Custom floor mats for the compact cabin",
        "EV dashcam & tracker",
        "Heat-rejecting ceramic sun film",
        "Two-tone styling accents",
      ],
      description:
        "Compact city EV upgrades that add style, protection, and everyday comfort to the Comet.",
    },
    windsor: {
      upgrades: [
        "Premium lounge seat covers",
        "Panoramic roof sunshade & ambient lighting",
        "EV dashcam & tracker",
        "Heat-rejecting ceramic sun film",
        "Full-cabin custom floor mats",
        "PPF & ceramic coating protection",
      ],
      description:
        "Premium EV crossover upgrades focused on comfort, space, and quiet luxury for the Windsor.",
    },
  },
  jeep: {
    compass: {
      upgrades: [
        "LED headlamp & fog lamp upgrade",
        "Premium leather upholstery",
        "Roof rails & side steps",
        "Off-road light bar",
        "All-terrain tyre package",
        "Underbody & rust protection",
      ],
      description:
        "The Compass gets rugged, premium upgrades for city and trail.",
    },
    meridian: {
      upgrades: [
        "Premium leather seats",
        "Captain seat option",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Premium 7-seater SUV upgrades for family luxury and protection.",
    },
    wrangler: {
      upgrades: [
        "Off-road LED light bar & pods",
        "Snorkel & bash plates",
        "All-terrain wheel & tyre package",
        "Waterproof seat covers",
        "Roof rack & recovery gear",
        "Heavy-duty underbody coating",
      ],
      description:
        "Serious off-road upgrades for the legendary Wrangler.",
    },
    "grand-cherokee": {
      upgrades: [
        "Premium nappa leather upholstery",
        "360-degree camera upgrade",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades befitting the Grand Cherokee's premium status.",
    },
  },
  nissan: {
    magnite: {
      upgrades: [
        "LED headlamp & DRL upgrade",
        "Premium seat covers",
        "Roof rails & cladding",
        "Touchscreen infotainment",
        "Sun film & ceramic coating",
      ],
      description:
        "Compact SUV upgrades that give the Magnite a bold, premium look.",
    },
    kicks: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium leatherette seats",
        "Roof rails & side steps",
        "Audio upgrade",
        "Paint Protection Film",
      ],
      description:
        "Crossover SUV upgrades for style and comfort.",
    },
    sunny: {
      upgrades: [
        "Premium seat covers",
        "Infotainment upgrade",
        "Reverse camera",
        "Ambient lighting",
        "Sun film package",
      ],
      description:
        "Sedan upgrades focused on comfort and clean styling.",
    },
    micra: {
      upgrades: [
        "LED headlamp bulbs",
        "Seat covers & mats",
        "Touchscreen stereo",
        "Body graphics",
        "Basic sun film",
      ],
      description:
        "Compact hatch upgrades for a personal touch.",
    },
    terrano: {
      upgrades: [
        "LED fog lamps & DRLs",
        "Premium seat covers",
        "Roof rails",
        "Audio upgrade",
        "Ceramic coating",
      ],
      description:
        "Compact SUV upgrades for a rugged, practical look.",
    },
  },
  citroen: {
    c3: {
      upgrades: [
        "LED headlamp bulbs",
        "Premium seat covers",
        "Touchscreen infotainment",
        "Body cladding",
        "Sun film package",
      ],
      description:
        "Hatchback upgrades for comfort and unique French styling.",
    },
    "c3-aircross": {
      upgrades: [
        "LED headlamp & DRL upgrade",
        "Premium seat covers",
        "Roof rails & cladding",
        "Ambient lighting",
        "Ceramic coating",
      ],
      description:
        "Compact SUV upgrades for a distinctive, premium look.",
    },
    "c5-aircross": {
      upgrades: [
        "Premium leather upholstery",
        "Panoramic roof ambient kit",
        "360-degree camera",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Premium SUV upgrades for comfort and long-term protection.",
    },
    ec3: {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Lightweight seat covers",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
      ],
      description:
        "Electric hatch upgrades focused on efficiency and comfort.",
    },
    basalt: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium seat covers",
        "Roof rails & cladding",
        "Touchscreen infotainment",
        "Sun film & ceramic coating",
      ],
      description:
        "Crossover coupe upgrades for a bold, modern look.",
    },
  },
  byd: {
    "atto-3": {
      upgrades: [
        "Aerodynamic alloy wheel upgrade",
        "Premium vegan leather seats",
        "EV-specific dashcam & tracker",
        "Cabin air purification",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric SUV upgrades that preserve range while adding premium comfort.",
    },
    seal: {
      upgrades: [
        "Aerodynamic wheel styling",
        "Premium nappa leather upholstery",
        "EV dashcam & security tracker",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-fidelity audio upgrade",
      ],
      description:
        "Premium electric sedan upgrades for tech, comfort, and protection.",
    },
    "sealion-7": {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Premium leatherette seats",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric SUV upgrades focused on family comfort and efficiency.",
    },
    "emax-7": {
      upgrades: [
        "Captain seat configuration",
        "Rear entertainment screens",
        "Premium vegan leather upholstery",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric MPV upgrades for premium family travel.",
    },
  },
  bmw: {
    "2-series": {
      upgrades: [
        "M-style LED headlamps",
        "Premium leather upholstery",
        "Ambient lighting package",
        "Alloy wheel upsizing",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Premium coupe upgrades for sportiness and luxury.",
    },
    "3-series": {
      upgrades: [
        "Laser-style LED headlamps",
        "Vernasca leather seat upholstery",
        "Ambient lighting kit",
        "M-style body kit accents",
        "Full PPF & ceramic coating",
        "Premium audio upgrade",
      ],
      description:
        "The 3 Series gets luxury and performance upgrades that match its driver-focused DNA.",
    },
    "5-series": {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Executive sedan upgrades for luxury, comfort, and protection.",
    },
    "7-series": {
      upgrades: [
        "VIP rear seat package",
        "Premium nappa leather upholstery",
        "Full-cabin ambient lighting",
        "Rear entertainment system",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Flagship luxury upgrades for the ultimate BMW experience.",
    },
    x1: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium leatherette seats",
        "Ambient lighting",
        "Roof rails & cladding",
        "Paint Protection Film",
      ],
      description:
        "Compact luxury SUV upgrades for style and comfort.",
    },
    x3: {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Mid-size luxury SUV upgrades for premium family drives.",
    },
    x5: {
      upgrades: [
        "Premium nappa leather seats",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades befitting the X5's premium status.",
    },
    x7: {
      upgrades: [
        "VIP captain seat configuration",
        "Rear entertainment system",
        "Premium nappa leather upholstery",
        "Full-cabin ambient lighting",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Full-size luxury SUV upgrades for a first-class experience.",
    },
  },
  "mercedes-benz": {
    "a-class": {
      upgrades: [
        "LED headlamp upgrade",
        "Premium leatherette seats",
        "Ambient lighting",
        "Alloy wheel styling",
        "Paint Protection Film",
      ],
      description:
        "Entry-luxury upgrades for style and comfort.",
    },
    "c-class": {
      upgrades: [
        "Premium leather upholstery",
        "Ambient lighting package",
        "Infotainment upgrade",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "The C-Class gets elegant luxury and protection upgrades.",
    },
    "e-class": {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "Premium audio upgrade",
      ],
      description:
        "Executive sedan upgrades for comfort, tech, and protection.",
    },
    "s-class": {
      upgrades: [
        "VIP rear seat package",
        "Premium nappa leather upholstery",
        "Full-cabin ambient lighting",
        "Rear entertainment system",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Flagship luxury upgrades for the ultimate Mercedes experience.",
    },
    gla: {
      upgrades: [
        "Premium leatherette seats",
        "Ambient lighting",
        "Roof rails & cladding",
        "Paint Protection Film",
        "High-end audio upgrade",
      ],
      description:
        "Compact luxury SUV upgrades for style and comfort.",
    },
    glc: {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Mid-size luxury SUV upgrades for premium family drives.",
    },
    gle: {
      upgrades: [
        "Premium nappa leather seats",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades befitting the GLE's premium status.",
    },
    gls: {
      upgrades: [
        "VIP captain seat configuration",
        "Rear entertainment system",
        "Premium nappa leather upholstery",
        "Full-cabin ambient lighting",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Full-size luxury SUV upgrades for a first-class experience.",
    },
  },
  audi: {
    a4: {
      upgrades: [
        "LED Matrix-style headlamps",
        "Premium leather upholstery",
        "Ambient lighting package",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Premium sedan upgrades for elegance and driving pleasure.",
    },
    a6: {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "Premium audio upgrade",
      ],
      description:
        "Executive sedan upgrades for luxury and long-distance comfort.",
    },
    q3: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium leatherette seats",
        "Ambient lighting",
        "Roof rails & cladding",
        "Paint Protection Film",
      ],
      description:
        "Compact luxury SUV upgrades for style and practicality.",
    },
    q5: {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Mid-size luxury SUV upgrades for premium family drives.",
    },
    q7: {
      upgrades: [
        "Premium nappa leather seats",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades befitting the Q7's premium status.",
    },
    "e-tron": {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Premium vegan leather seats",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric luxury SUV upgrades focused on efficiency and premium comfort.",
    },
  },
  porsche: {
    "911": {
      upgrades: [
        "High-performance LED lighting",
        "Racing bucket seat upholstery",
        "Carbon fibre interior trim",
        "Performance audio upgrade",
        "Full PPF & ceramic coating",
        "Lightweight forged alloy wheels",
      ],
      description:
        "Performance-focused upgrades for the iconic 911.",
    },
    cayenne: {
      upgrades: [
        "Premium leather upholstery",
        "Panoramic roof ambient kit",
        "360-degree camera",
        "Full body PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury SUV upgrades for performance, comfort, and protection.",
    },
    macan: {
      upgrades: [
        "Premium leatherette seats",
        "Ambient lighting package",
        "Roof rails & cladding",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Compact luxury SUV upgrades for sportiness and style.",
    },
    panamera: {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury sedan upgrades for executive comfort and performance style.",
    },
    taycan: {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Premium vegan leather seats",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric performance upgrades focused on efficiency and luxury.",
    },
  },
  jaguar: {
    xe: {
      upgrades: [
        "LED headlamp upgrade",
        "Premium leather upholstery",
        "Ambient lighting package",
        "Alloy wheel upsizing",
        "Full PPF & ceramic coating",
      ],
      description:
        "Sport-luxury sedan upgrades for style and driving pleasure.",
    },
    xf: {
      upgrades: [
        "Executive leather upholstery",
        "Rear seat comfort package",
        "Ambient lighting",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Executive sedan upgrades for luxury and comfort.",
    },
    "f-pace": {
      upgrades: [
        "Premium leather upholstery",
        "360-degree camera",
        "Panoramic roof ambient kit",
        "Full PPF & ceramic coating",
        "High-end audio upgrade",
      ],
      description:
        "Luxury performance SUV upgrades for style and capability.",
    },
    "e-pace": {
      upgrades: [
        "Premium leatherette seats",
        "Ambient lighting",
        "Roof rails & cladding",
        "Paint Protection Film",
        "High-end audio upgrade",
      ],
      description:
        "Compact luxury SUV upgrades for sporty urban style.",
    },
    "i-pace": {
      upgrades: [
        "Aerodynamic alloy wheels",
        "Premium vegan leather seats",
        "EV dashcam & tracker",
        "Cabin air purifier",
        "Heat-rejecting ceramic film",
        "Paint Protection Film",
      ],
      description:
        "Electric luxury SUV upgrades focused on efficiency and premium comfort.",
    },
  },
};

export function getModelUpgrades(
  brandSlug: string,
  modelSlug: string
): ModelUpgrades {
  const brandUpgrades = modelUpgrades[brandSlug];
  if (brandUpgrades && brandUpgrades[modelSlug]) {
    return brandUpgrades[modelSlug];
  }
  return defaultUpgrades;
}
