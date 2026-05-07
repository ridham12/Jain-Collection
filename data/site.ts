export const brand = {
  name: "Jain Collections",
  city: "Raipur",
  phone: "+91 98765 43210",
  email: "atelier@jaincollections.in",
  address: "Civil Lines, Raipur, Chhattisgarh",
  instagram: "@jaincollections",
  tagline: "Crafted for the modern maharaja"
};

export const images = {
  hero:
    "https://images.unsplash.com/photo-1744804298516-991bf12847c8?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  sherwaniPortrait:
    "https://images.unsplash.com/photo-1760080903593-939c76598175?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  sherwaniDetail:
    "https://images.unsplash.com/photo-1724856604247-0de2c43b6491?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  ceremony:
    "https://images.unsplash.com/photo-1744804298341-61b081f8df8e?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  modernSuit:
    "https://images.unsplash.com/photo-1773880374017-bfcbec581dc6?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  runwaySuit:
    "https://images.unsplash.com/photo-1772757844633-0f1e20b8a199?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  tuxedo:
    "https://images.unsplash.com/photo-1536780672898-85f8414345a7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  palaceNight:
    "https://images.unsplash.com/photo-1768131502902-77b13bbcd3cc?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  palaceHall:
    "https://images.unsplash.com/photo-1764020693278-25bac94411b4?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  palaceCourtyard:
    "https://images.unsplash.com/photo-1759387758817-1a1861261963?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  tailoring:
    "https://images.unsplash.com/photo-1772290660319-ed78b7a2b469?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  embroideryMachine:
    "https://images.unsplash.com/photo-1773166030553-0e81e2fd7226?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0",
  loom:
    "https://images.unsplash.com/photo-1771098302131-4c453dbe5836?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0"
};

export const navItems = [
  { label: "Collections", href: "/collections" },
  { label: "Groom Stories", href: "/groom-stories" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const collections = [
  {
    title: "Ceremonial Sherwanis",
    slug: "ceremonial-sherwanis",
    mood: "Ivory silks, zardozi depth, heirloom scale",
    image: images.sherwaniPortrait,
    palette: "Ivory / Bronze",
    event: "Baraat"
  },
  {
    title: "Indo-Western Court",
    slug: "indo-western-court",
    mood: "Architectural layers with midnight tailoring",
    image: images.modernSuit,
    palette: "Black / Emerald",
    event: "Cocktail"
  },
  {
    title: "Tuxedo Noir",
    slug: "tuxedo-noir",
    mood: "After-dark velvet, satin lapels, sharp silence",
    image: images.tuxedo,
    palette: "Onyx / Champagne",
    event: "Reception"
  },
  {
    title: "Jodhpuri & Bandhgala",
    slug: "jodhpuri-bandhgala",
    mood: "Royal restraint, military posture, modern ease",
    image: images.runwaySuit,
    palette: "Charcoal / Burnt Gold",
    event: "Formal"
  },
  {
    title: "Bengali Ceremony",
    slug: "bengali-ceremony",
    mood: "Soft ivory texture with ceremonial red accents",
    image: images.sherwaniDetail,
    palette: "Ivory / Vermilion",
    event: "Wedding"
  },
  {
    title: "Casual Luxury",
    slug: "casual-luxury",
    mood: "Relaxed ateliers, rich fabric, everyday polish",
    image: images.tailoring,
    palette: "Stone / Tobacco",
    event: "Weekend"
  }
];

export const lookbook = [
  {
    chapter: "01",
    title: "The Ivory Procession",
    line: "A sherwani built for first light, floral canopies, and long ceremonial walks.",
    image: images.hero
  },
  {
    chapter: "02",
    title: "The Emerald Chamber",
    line: "Bandhgalas and indo-westerns cut for candlelit palace interiors.",
    image: images.modernSuit
  },
  {
    chapter: "03",
    title: "Midnight Reception",
    line: "Tuxedos that read as quiet power under hard cinematic light.",
    image: images.tuxedo
  },
  {
    chapter: "04",
    title: "The Baraat Signal",
    line: "Ceremonial texture with color controlled like a royal emblem.",
    image: images.sherwaniPortrait
  }
];

export const groomMoments = [
  {
    event: "Mehendi",
    title: "Ease before the ceremony.",
    copy:
      "Soft surfaces, breathable embroidered layers, and color that catches garden light without asking for attention.",
    image: images.palaceCourtyard,
    wardrobe: "Silk kurtas, light bandhgalas, jewel-toned accents"
  },
  {
    event: "Baraat",
    title: "The arrival must have gravity.",
    copy:
      "A sherwani with ceremonial volume, sculpted collars, and embroidery that holds from a distance.",
    image: images.sherwaniPortrait,
    wardrobe: "Zardozi sherwanis, safa styling, mojari pairings"
  },
  {
    event: "Reception",
    title: "After-dark restraint.",
    copy:
      "Tuxedos and bandhgalas engineered for flash, slow dance, champagne, and late portraits.",
    image: images.tuxedo,
    wardrobe: "Velvet tuxedos, satin lapels, black-on-black details"
  },
  {
    event: "Cocktail Night",
    title: "Modern royalty off-script.",
    copy:
      "Indo-westerns with experimental drape, tonal embroidery, and enough sharpness for a fashion film.",
    image: images.runwaySuit,
    wardrobe: "Layered jackets, asymmetric cuts, monochrome styling"
  }
];

export const journals = [
  {
    title: "How a Modern Maharaja Dresses for a Four-Day Wedding",
    category: "Styling Notes",
    excerpt:
      "A cinematic wardrobe map from first ritual to last reception look, with texture, color, and silhouette paced like a story.",
    image: images.ceremony,
    date: "May 2026"
  },
  {
    title: "The Return of the Bandhgala",
    category: "Craft",
    excerpt:
      "Why precise shoulders, controlled collars, and matte surfaces make the most Indian formalwear feel newly global.",
    image: images.runwaySuit,
    date: "April 2026"
  },
  {
    title: "Ivory Is Not Plain",
    category: "Materials",
    excerpt:
      "Pearl, champagne, bone, and antique ivory behave differently under mandap light. The detail is the luxury.",
    image: images.sherwaniDetail,
    date: "March 2026"
  }
];

export const visualSources = [
  "https://unsplash.com/photos/traditional-indian-grooms-attire-with-sherwani-and-turban-S9cIv71NRuE",
  "https://unsplash.com/photos/groom-in-traditional-indian-wedding-attire-PHKOJWnxzTY",
  "https://unsplash.com/photos/a-close-up-of-a-person-wearing-a-white-coat-8OGwalxjFXg",
  "https://unsplash.com/photos/a-man-in-tuxedo-standing-in-a-dark-room-bHTomCG8BwU",
  "https://unsplash.com/photos/ornate-arches-and-columns-in-a-historic-indian-palace-hallway-9ave9oAVpgE",
  "https://unsplash.com/photos/a-vintage-loom-with-intricate-patterned-fabric-lYjBpgKJNUM",
  "https://unsplash.com/photos/close-up-of-an-embroidery-machines-thread-guides-99dCyYiUyz8"
];
