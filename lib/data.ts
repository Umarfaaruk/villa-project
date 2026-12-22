export type Vibe = "beachfront" | "desert" | "zen" | "ski"
export type Amenity = "beach" | "pool" | "garden" | "spa"

/** Keys map to icons in `components/estate-features.tsx`. */
export type FeatureIcon = "wine" | "helipad" | "pool" | "garden" | "spa" | "fire" | "beach" | "tea" | "ski" | "stars"

export type Estate = {
  id: string
  name: string
  location: string
  image: string
  gallery: { src: string; alt: string }[]
  bedrooms: number
  highlight: string
  /** Nightly rate in USD */
  price: number
  blurb: string
  vibe: Vibe
  amenities: Amenity[]
  features: { icon: FeatureIcon; label: string }[]
  neighborhood: { label: string; detail: string }[]
  /** Position on the world map, in percent, and the side its label sits on */
  pin: { top: number; left: number; label: "above" | "below" }
}

export const estates: Estate[] = [
  {
    id: "villa-serena",
    name: "Villa Serena",
    location: "Amalfi Coast, Italy",
    image: "/images/listing-2.png",
    gallery: [
      { src: "/images/listing-2.png", alt: "Stone villa above terraced gardens and a pool" },
      { src: "/images/cliffside-terrace.webp", alt: "Whitewashed cliffside terraces at sunset" },
      { src: "/images/courtyard-fountain.webp", alt: "Arcaded courtyard with a stone fountain" },
    ],
    bedrooms: 6,
    highlight: "Private Beach Access",
    price: 2400,
    blurb:
      "A cliffside sanctuary where terraced gardens cascade toward the Tyrrhenian Sea, blending Mediterranean heritage with contemporary restraint.",
    vibe: "beachfront",
    amenities: ["beach", "pool", "garden"],
    features: [
      { icon: "beach", label: "Private Beach Access" },
      { icon: "pool", label: "Terrace Pool" },
      { icon: "garden", label: "Terraced Gardens" },
      { icon: "wine", label: "Cellar & Sommelier" },
    ],
    neighborhood: [
      { label: "Private Cove Beach", detail: "Down the garden steps" },
      { label: "Cliffside Dining", detail: "Chef's table on request" },
      { label: "Historic Old Town", detail: "Curated walking tour" },
      { label: "Coastal Marina", detail: "Yacht charter departure" },
    ],
    pin: { top: 41.5, left: 52.3, label: "below" },
  },
  {
    id: "casa-oceana",
    name: "Casa Oceana",
    location: "Tulum, Mexico",
    image: "/images/listing-1.png",
    gallery: [
      { src: "/images/listing-1.png", alt: "White modern villa with a pool beside the beach" },
      { src: "/images/coastal-lounge.webp", alt: "Living room opening onto dunes and the sea" },
      { src: "/images/villa-deck.png", alt: "Infinity pool deck with loungers at sunset" },
    ],
    bedrooms: 5,
    highlight: "Beachfront Infinity Pool",
    price: 1950,
    blurb:
      "Barefoot luxury defined — an open-air estate where the boundary between architecture and ocean quietly dissolves.",
    vibe: "beachfront",
    amenities: ["beach", "pool"],
    features: [
      { icon: "pool", label: "Infinity Pool" },
      { icon: "beach", label: "Direct Beach Access" },
      { icon: "fire", label: "Outdoor Fire Lounge" },
      { icon: "wine", label: "Cellar & Sommelier" },
    ],
    neighborhood: [
      { label: "Caribbean Beach", detail: "Steps from the pool deck" },
      { label: "Jungle Cenotes", detail: "Guided morning swim" },
      { label: "Clifftop Ruins", detail: "Private archaeologist tour" },
      { label: "Open-Fire Dining", detail: "Tables held on request" },
    ],
    pin: { top: 52, left: 22.7, label: "below" },
  },
  {
    id: "the-dune-house",
    name: "The Dune House",
    location: "Joshua Tree, California",
    image: "/images/listing-3.png",
    gallery: [
      { src: "/images/listing-3.png", alt: "Adobe-toned desert house around a courtyard pool" },
      { src: "/images/desert-lounge.webp", alt: "Concrete living room framing a cactus valley" },
      { src: "/images/desert-pool.webp", alt: "Long reflecting pool under a pink desert sky" },
    ],
    bedrooms: 4,
    highlight: "Desert Courtyard & Spa",
    price: 1680,
    blurb:
      "A monolithic desert retreat carved for stillness, framing the vast Mojave sky through sculpted concrete and glass.",
    vibe: "desert",
    amenities: ["pool", "spa"],
    features: [
      { icon: "spa", label: "Courtyard Spa" },
      { icon: "pool", label: "Reflecting Pool" },
      { icon: "stars", label: "Stargazing Terrace" },
      { icon: "fire", label: "Outdoor Fire Lounge" },
    ],
    neighborhood: [
      { label: "National Park Trails", detail: "Private guide at sunrise" },
      { label: "Dark-Sky Viewing", detail: "Astronomer on request" },
      { label: "Desert Art Trail", detail: "Curated studio visits" },
      { label: "Canyon Climbing", detail: "Half-day guided routes" },
    ],
    pin: { top: 45, left: 14.6, label: "above" },
  },
  {
    id: "kyoto-pavilion",
    name: "Kyoto Pavilion",
    location: "Arashiyama, Japan",
    image: "/images/kyoto.png",
    gallery: [
      { src: "/images/kyoto.png", alt: "Wooden pavilion beside a still pond and moss garden" },
      { src: "/images/kyoto-pond.webp", alt: "Timber pagoda reflected in water among autumn maples" },
      { src: "/images/quiet-lounge.webp", alt: "Calm timber-lined lounge in neutral tones" },
    ],
    bedrooms: 3,
    highlight: "Private Zen Garden",
    price: 2150,
    blurb:
      "A meditative wooden pavilion set beside a reflecting pond, honoring centuries of craft within a quiet bamboo grove.",
    vibe: "zen",
    amenities: ["garden"],
    features: [
      { icon: "garden", label: "Private Zen Garden" },
      { icon: "tea", label: "Tea Ceremony Room" },
      { icon: "pool", label: "Reflecting Pond" },
      { icon: "wine", label: "Sake Cellar" },
    ],
    neighborhood: [
      { label: "Bamboo Grove", detail: "Before-hours private walk" },
      { label: "Kaiseki Dining", detail: "Counter seats on request" },
      { label: "Temple Gardens", detail: "Guided by a resident monk" },
      { label: "River Boats", detail: "Private crossing at dusk" },
    ],
    pin: { top: 42.6, left: 86.4, label: "above" },
  },
  {
    id: "alpine-haus",
    name: "Alpine Haus",
    location: "Zermatt, Switzerland",
    image: "/images/alpine.png",
    gallery: [
      { src: "/images/alpine.png", alt: "Glowing timber chalet beneath a snowy peak" },
      { src: "/images/alpine-lounge.webp", alt: "Stone fireplace lounge with mountain views" },
      { src: "/images/alpine-exterior.webp", alt: "Glass-gabled chalet in the snow at dusk" },
    ],
    bedrooms: 7,
    highlight: "Ski-in Wellness Chalet",
    price: 3100,
    blurb:
      "A glowing timber chalet beneath the Matterhorn, pairing après-ski warmth with an indulgent subterranean spa.",
    vibe: "ski",
    amenities: ["spa"],
    features: [
      { icon: "ski", label: "Ski-in Access" },
      { icon: "spa", label: "Subterranean Spa" },
      { icon: "fire", label: "Stone Fireplace Lounge" },
      { icon: "helipad", label: "Helicopter Transfers" },
    ],
    neighborhood: [
      { label: "Matterhorn Slopes", detail: "Private instructor on call" },
      { label: "Mountain-Hut Dining", detail: "Reached by snowcat" },
      { label: "Glacier Lookout", detail: "Cable car before the crowds" },
      { label: "Village Centre", detail: "By electric shuttle" },
    ],
    pin: { top: 37.9, left: 50.6, label: "above" },
  },
]

export const getEstate = (id: string | null | undefined) => estates.find((e) => e.id === id)

export const maxGuests = (estate: Pick<Estate, "bedrooms">) => estate.bedrooms * 2

/** `query` is the search each collection card opens on the discover page. */
export const collections = [
  {
    name: "Amalfi Coast",
    query: "Amalfi",
    image: "/images/amalfi.png",
    description: "Cliffside villas above the Tyrrhenian.",
  },
  {
    name: "Kyoto Pavilions",
    query: "Kyoto",
    image: "/images/kyoto.png",
    description: "Quiet wooden retreats among the bamboo.",
  },
  {
    name: "Alpine Chalets",
    query: "Alpine",
    image: "/images/alpine.png",
    description: "Glowing timber havens in the high peaks.",
  },
]

export const addons = [
  {
    id: "transfer",
    title: "Airport Transfer via Range Rover",
    description: "Chauffeured arrival and departure in a private fleet vehicle.",
    price: 480,
  },
  {
    id: "sommelier",
    title: "In-Villa Private Sommelier Experience",
    description: "A guided tasting and curated pairings for the duration of your stay.",
    price: 1200,
  },
  {
    id: "larder",
    title: "Pre-stocked Larder & Fine Wines",
    description: "Your kitchen and cellar stocked to a bespoke preference list on arrival.",
    price: 750,
  },
  {
    id: "chef",
    title: "Dedicated Private Chef",
    description: "A personal culinary director for daily breakfast and evening service.",
    price: 2100,
  },
]
