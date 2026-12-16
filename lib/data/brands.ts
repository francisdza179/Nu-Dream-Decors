export interface CarModel {
  slug: string;
  name: string;
  /**
   * Optional model photography, served from /public. Brands without model
   * photography simply omit this and the card renders its placeholder.
   */
  image?: string;
}

export interface CarBrand {
  slug: string;
  name: string;
  logo: string;
  models: CarModel[];
}

export const brands: CarBrand[] = [
  {
    slug: "maruti-suzuki",
    name: "Maruti Suzuki",
    logo: "/brand-logos/maruti-suzuki.png",
    models: [
      { slug: "swift", name: "Swift", image: "/models/maruti-suzuki/Swift.jpg" },
      { slug: "baleno", name: "Baleno", image: "/models/maruti-suzuki/Baleno.jpg" },
      { slug: "brezza", name: "Brezza", image: "/models/maruti-suzuki/Brezza.jpg" },
      { slug: "alto", name: "Alto", image: "/models/maruti-suzuki/Alto.jpg" },
      { slug: "dzire", name: "Dzire", image: "/models/maruti-suzuki/Dzire.jpg" },
      { slug: "ertiga", name: "Ertiga", image: "/models/maruti-suzuki/Ertiga.jpg" },
      { slug: "wagon-r", name: "Wagon R", image: "/models/maruti-suzuki/WagonR.jpg" },
      { slug: "fronx", name: "Fronx", image: "/models/maruti-suzuki/Fronx.jpg" },
    ],
  },
  {
    slug: "hyundai",
    name: "Hyundai",
    logo: "/brand-logos/hyundai.png",
    models: [
      { slug: "creta", name: "Creta", image: "/models/hyundai/Creta.jpg" },
      { slug: "venue", name: "Venue", image: "/models/hyundai/Venue.jpg" },
      { slug: "i20", name: "i20", image: "/models/hyundai/i20.jpg" },
      { slug: "verna", name: "Verna", image: "/models/hyundai/Verna.jpg" },
      { slug: "santro", name: "Santro", image: "/models/hyundai/Santro.jpg" },
      { slug: "aura", name: "Aura", image: "/models/hyundai/Aura.jpg" },
      { slug: "tucson", name: "Tucson", image: "/models/hyundai/Tucson.jpg" },
      { slug: "alcazar", name: "Alcazar", image: "/models/hyundai/Alcazar.jpg" },
    ],
  },
  {
    slug: "tata",
    name: "Tata",
    logo: "/brand-logos/tata.png",
    models: [
      { slug: "nexon", name: "Nexon", image: "/models/tata/Nexon.jpg" },
      { slug: "punch", name: "Punch", image: "/models/tata/Punch.jpg" },
      { slug: "harrier", name: "Harrier", image: "/models/tata/Harrier.jpg" },
      { slug: "safari", name: "Safari", image: "/models/tata/Safari.jpg" },
      { slug: "altroz", name: "Altroz", image: "/models/tata/Altroz.jpg" },
      { slug: "tiago", name: "Tiago", image: "/models/tata/Tiago.jpg" },
      { slug: "tigor", name: "Tigor", image: "/models/tata/Tigor.jpg" },
    ],
  },
  {
    slug: "mahindra",
    name: "Mahindra",
    logo: "/brand-logos/mahindra.png",
    models: [
      { slug: "thar", name: "Thar", image: "/models/mahindra/Thar.jpg" },
      { slug: "xuv700", name: "XUV700", image: "/models/mahindra/XUV700.jpg" },
      { slug: "scorpio", name: "Scorpio N", image: "/models/mahindra/Scorpio-N.jpg" },
      { slug: "bolero", name: "Bolero", image: "/models/mahindra/Bolero.jpg" },
      { slug: "xv300", name: "XUV300", image: "/models/mahindra/XUV300.jpg" },
      { slug: "marazzo", name: "Marazzo", image: "/models/mahindra/Marazzo.jpg" },
    ],
  },
  {
    slug: "toyota",
    name: "Toyota",
    logo: "/brand-logos/toyota.png",
    models: [
      { slug: "innova-crysta", name: "Innova Crysta", image: "/models/toyota/Crysta.jpg" },
      { slug: "innova-hycross", name: "Innova Hycross", image: "/models/toyota/Hycross.jpg" },
      { slug: "fortuner", name: "Fortuner", image: "/models/toyota/Fortuner.jpg" },
      { slug: "camry", name: "Camry", image: "/models/toyota/Camry.jpg" },
      { slug: "glanza", name: "Glanza", image: "/models/toyota/Glanza.jpg" },
      { slug: "urban-cruiser-hyryder", name: "Urban Cruiser Hyryder", image: "/models/toyota/Hyryder.jpg" },
      { slug: "hilux", name: "Hilux", image: "/models/toyota/Hilux.jpg" },
    ],
  },
  {
    slug: "honda",
    name: "Honda",
    logo: "/brand-logos/honda.png",
    models: [
      { slug: "city", name: "City", image: "/models/honda/City.jpg" },
      { slug: "amaze", name: "Amaze", image: "/models/honda/Amaze.jpg" },
      { slug: "elevate", name: "Elevate", image: "/models/honda/Elevate.jpg" },
      { slug: "accord", name: "Accord", image: "/models/honda/Accord.jpg" },
      { slug: "civic", name: "Civic", image: "/models/honda/Civic.jpg" },
    ],
  },
  {
    slug: "kia",
    name: "Kia",
    logo: "/brand-logos/kia.png",
    models: [
      { slug: "seltos", name: "Seltos", image: "/models/kia/Seltos.jpg" },
      { slug: "sonet", name: "Sonet", image: "/models/kia/Sonet.jpg" },
      { slug: "carens", name: "Carens", image: "/models/kia/Carens.jpg" },
      { slug: "ev6", name: "EV6", image: "/models/kia/EV6.jpg" },
      { slug: "carnival", name: "Carnival", image: "/models/kia/Carnival.jpg" },
    ],
  },
  {
    slug: "volkswagen",
    name: "Volkswagen",
    logo: "/brand-logos/volkswagen.png",
    models: [
      { slug: "virtus", name: "Virtus", image: "/models/volkswagen/Virtus.jpg" },
      { slug: "taigun", name: "Taigun", image: "/models/volkswagen/Taigun.jpg" },
      { slug: "polo", name: "Polo", image: "/models/volkswagen/Polo.jpg" },
      { slug: "tiguan", name: "Tiguan", image: "/models/volkswagen/Tiguan.jpg" },
    ],
  },
  {
    slug: "skoda",
    name: "Skoda",
    logo: "/brand-logos/skoda.png",
    models: [
      { slug: "kushaq", name: "Kushaq", image: "/models/skoda/Kushaq.jpg" },
      { slug: "slavia", name: "Slavia", image: "/models/skoda/Slavia.jpg" },
      { slug: "kodiaq", name: "Kodiaq", image: "/models/skoda/Kodiaq.jpg" },
      { slug: "superb", name: "Superb", image: "/models/skoda/Superb.jpg" },
      { slug: "octavia", name: "Octavia", image: "/models/skoda/Octavia.jpg" },
    ],
  },
  {
    slug: "renault",
    name: "Renault",
    logo: "/brand-logos/renault.png",
    models: [
      { slug: "kwid", name: "Kwid", image: "/models/renault/Kwid.jpg" },
      { slug: "triber", name: "Triber", image: "/models/renault/Triber.jpg" },
      { slug: "kiger", name: "Kiger", image: "/models/renault/Kiger.jpg" },
      { slug: "duster", name: "Duster", image: "/models/renault/Duster.jpg" },
    ],
  },
  {
    slug: "mg",
    name: "MG",
    logo: "/brand-logos/mg.png",
    models: [
      { slug: "hector", name: "Hector", image: "/models/mg/Hector.jpg" },
      { slug: "astor", name: "Astor", image: "/models/mg/Astor.jpg" },
      { slug: "zs-ev", name: "ZS EV", image: "/models/mg/ZSEV.jpg" },
      { slug: "gloster", name: "Gloster", image: "/models/mg/Gloster.jpg" },
      { slug: "comet", name: "Comet", image: "/models/mg/Comet.jpg" },
      { slug: "windsor", name: "Windsor", image: "/models/mg/Windsor.jpg" },
    ],
  },
  {
    slug: "jeep",
    name: "Jeep",
    logo: "/brand-logos/jeep.png",
    models: [
      { slug: "compass", name: "Compass", image: "/models/jeep/Compass.jpg" },
      { slug: "meridian", name: "Meridian", image: "/models/jeep/Meridian.jpg" },
      { slug: "wrangler", name: "Wrangler", image: "/models/jeep/Wrangler.jpg" },
      { slug: "grand-cherokee", name: "Grand Cherokee", image: "/models/jeep/Grand Cherokee.jpg" },
    ],
  },
  {
    slug: "nissan",
    name: "Nissan",
    logo: "/brand-logos/nissan.png",
    models: [
      { slug: "magnite", name: "Magnite", image: "/models/nissan/Magnite.jpg" },
      { slug: "kicks", name: "Kicks", image: "/models/nissan/Kicks.jpg" },
      { slug: "sunny", name: "Sunny", image: "/models/nissan/Sunny.jpg" },
      { slug: "micra", name: "Micra", image: "/models/nissan/Micra.jpg" },
      { slug: "terrano", name: "Terrano", image: "/models/nissan/Terrano.jpg" },
    ],
  },
  {
    slug: "citroen",
    name: "Citroën",
    logo: "/brand-logos/citroen.png",
    models: [
      { slug: "c3", name: "C3", image: "/models/citroen/c3.jpg" },
      {
        slug: "c3-aircross",
        name: "C3 Aircross",
        image: "/models/citroen/c3-aircross.jpg",
      },
      {
        slug: "c5-aircross",
        name: "C5 Aircross",
        image: "/models/citroen/c5-aircross.jpg",
      },
      { slug: "ec3", name: "eC3", image: "/models/citroen/ec3.jpg" },
      { slug: "basalt", name: "Basalt", image: "/models/citroen/basalt.jpg" },
    ],
  },
  {
    slug: "byd",
    name: "BYD",
    logo: "/brand-logos/byd.png",
    models: [
      { slug: "atto-3", name: "Atto 3", image: "/models/byd/BYD_ATTO_3.jpg" },
      { slug: "seal", name: "Seal", image: "/models/byd/BYD_Seal.jpg" },
      { slug: "sealion-7", name: "Sealion 7", image: "/models/byd/BYD_Sealion_7.jpg" },
      { slug: "emax-7", name: "eMax 7", image: "/models/byd/BYD_eMAX_7.jpg" },
    ],
  },
  {
    slug: "bmw",
    name: "BMW",
    logo: "/brand-logos/bmw.png",
    models: [
      { slug: "2-series", name: "2 Series", image: "/models/bmw/BMW_2_Series.jpg" },
      { slug: "3-series", name: "3 Series", image: "/models/bmw/BMW_3_Series.jpg" },
      { slug: "5-series", name: "5 Series", image: "/models/bmw/BMW_5_Series.jpg" },
      { slug: "7-series", name: "7 Series", image: "/models/bmw/BMW_7_Series.jpg" },
      { slug: "x1", name: "X1", image: "/models/bmw/BMW_X1.jpg" },
      { slug: "x3", name: "X3", image: "/models/bmw/BMW_X3.jpg" },
      { slug: "x5", name: "X5", image: "/models/bmw/BMW_X5.jpg" },
      { slug: "x7", name: "X7", image: "/models/bmw/BMW_X7.jpg" },
    ],
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    logo: "/brand-logos/mercedes-benz.png",
    models: [
      { slug: "a-class", name: "A-Class", image: "/models/mercedes-benz/A-Class.jpg" },
      { slug: "c-class", name: "C-Class", image: "/models/mercedes-benz/C-Class.jpg" },
      { slug: "e-class", name: "E-Class", image: "/models/mercedes-benz/E-Class.jpg" },
      { slug: "s-class", name: "S-Class", image: "/models/mercedes-benz/S-Class.jpg" },
      { slug: "gla", name: "GLA", image: "/models/mercedes-benz/GLA.jpg" },
      { slug: "glc", name: "GLC", image: "/models/mercedes-benz/GLC.jpg" },
      { slug: "gle", name: "GLE", image: "/models/mercedes-benz/GLE.jpg" },
      { slug: "gls", name: "GLS", image: "/models/mercedes-benz/GLS.jpg" },
    ],
  },
  {
    slug: "audi",
    name: "Audi",
    logo: "/brand-logos/audi.png",
    models: [
      { slug: "a4", name: "A4", image: "/models/audi/a4.jpg" },
      { slug: "a6", name: "A6", image: "/models/audi/a6.jpg" },
      { slug: "q3", name: "Q3", image: "/models/audi/q3.jpg" },
      { slug: "q5", name: "Q5", image: "/models/audi/q5.jpg" },
      { slug: "q7", name: "Q7", image: "/models/audi/q7.jpg" },
      { slug: "e-tron", name: "e-tron", image: "/models/audi/e-tron.jpg" },
    ],
  },
  {
    slug: "porsche",
    name: "Porsche",
    logo: "/brand-logos/porsche.png",
    models: [
      { slug: "911", name: "911", image: "/models/porsche/911.jpg" },
      { slug: "cayenne", name: "Cayenne", image: "/models/porsche/Cayenne.jpg" },
      { slug: "macan", name: "Macan", image: "/models/porsche/Macan.jpg" },
      { slug: "panamera", name: "Panamera", image: "/models/porsche/Panamera.jpg" },
      { slug: "taycan", name: "Taycan", image: "/models/porsche/Taycan.jpg" },
    ],
  },
  {
    slug: "jaguar",
    name: "Jaguar",
    logo: "/brand-logos/jaguar.png",
    models: [
      { slug: "xe", name: "XE", image: "/models/jaguar/XE.jpg" },
      { slug: "xf", name: "XF", image: "/models/jaguar/XF.jpg" },
      { slug: "f-pace", name: "F-Pace", image: "/models/jaguar/F-Pace.jpg" },
      { slug: "e-pace", name: "E-Pace", image: "/models/jaguar/E-Pace.jpg" },
      { slug: "i-pace", name: "I-Pace", image: "/models/jaguar/I-Pace.jpg" },
    ],
  },
];

export function getBrand(slug: string): CarBrand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getModel(brandSlug: string, modelSlug: string): CarModel | undefined {
  const brand = getBrand(brandSlug);
  return brand?.models.find((m) => m.slug === modelSlug);
}
