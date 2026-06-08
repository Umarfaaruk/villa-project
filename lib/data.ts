export type Estate = {
  id: string
  name: string
  location: string
  image: string
  gallery: string[]
  bedrooms: number
  highlight: string
  price: number
  blurb: string
  pin: { top: string; left: string }
}

export const estates: Estate[] = [
  {
    id: "villa-serena",
    name: "Villa Serena",
    location: "Amalfi Coast, Italy",
    image: "/images/listing-2.png",
    gallery: ["/images/villa-facade.png", "/images/villa-interior.png", "/images/villa-deck.png"],
    bedrooms: 6,
    highlight: "Private Beach Access",
    price: 2400,
    blurb:
      "A cliffside sanctuary where terraced gardens cascade toward the Tyrrhenian Sea, blending Mediterranean heritage with contemporary restraint.",
    pin: { top: "32%", left: "44%" },
  },
  {
    id: "casa-oceana",
    name: "Casa Oceana",
    location: "Tulum, Mexico",
    image: "/images/listing-1.png",
    gallery: ["/images/villa-facade.png", "/images/villa-deck.png", "/images/villa-interior.png"],
    bedrooms: 5,
    highlight: "Beachfront Infinity Pool",
    price: 1950,
    blurb:
      "Barefoot luxury defined — an open-air estate where the boundary between architecture and ocean quietly dissolves.",
    pin: { top: "58%", left: "28%" },
  },
  {
    id: "the-dune-house",
    name: "The Dune House",
    location: "Joshua Tree, California",
    image: "/images/listing-3.png",
    gallery: ["/images/villa-facade.png", "/images/villa-interior.png", "/images/villa-deck.png"],
    bedrooms: 4,
    highlight: "Desert Courtyard & Spa",
    price: 1680,
    blurb:
      "A monolithic desert retreat carved for stillness, framing the vast Mojave sky through sculpted concrete and glass.",
    pin: { top: "46%", left: "64%" },
  },
  {
    id: "kyoto-pavilion",
    name: "Kyoto Pavilion",
    location: "Arashiyama, Japan",
    image: "/images/kyoto.png",
    gallery: ["/images/villa-interior.png", "/images/villa-facade.png", "/images/villa-deck.png"],
    bedrooms: 3,
    highlight: "Private Zen Garden",
    price: 2150,
    blurb:
      "A meditative wooden pavilion set beside a reflecting pond, honoring centuries of craft within a quiet bamboo grove.",
    pin: { top: "24%", left: "76%" },
  },
  {
    id: "alpine-haus",
    name: "Alpine Haus",
    location: "Zermatt, Switzerland",
    image: "/images/alpine.png",
    gallery: ["/images/villa-facade.png", "/images/villa-deck.png", "/images/villa-interior.png"],
    bedrooms: 7,
    highlight: "Ski-in Wellness Chalet",
    price: 3100,
    blurb:
      "A glowing timber chalet beneath the Matterhorn, pairing après-ski warmth with an indulgent subterranean spa.",
    pin: { top: "68%", left: "52%" },
  },
]

export const collections = [
  {
    name: "Amalfi Coast",
    count: "12 Estates",
    image: "/images/amalfi.png",
    description: "Cliffside villas above the Tyrrhenian.",
  },
  {
    name: "Kyoto Pavilions",
    count: "8 Estates",
    image: "/images/kyoto.png",
    description: "Quiet wooden retreats among the bamboo.",
  },
  {
    name: "Alpine Chalets",
    count: "15 Estates",
    image: "/images/alpine.png",
    description: "Glowing timber havens in the high peaks.",
  },
]
