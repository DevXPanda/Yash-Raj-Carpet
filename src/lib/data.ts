import type { Collection, Product, Testimonial, NavLink, FooterColumn, JournalEntry } from "./types";

// ===== Stitch Image URLs =====
// These are the original high-quality images from the Nordic Loom Stitch project.

export const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3seAQ7KB8FXPNIQ9-JNifhoubAklfVERPzK2otFGVeR1l5C0tu-hr8J7KOe62o09yoZHb5DdQGsQ1qPm_JNiYazGU2IbxcRdw54j5qtgswmFL4vfAMKgydeWxl5JlgC3ZiKdO4rp_fTd2ZhKDa98cQabbq36CmtPMmr_EbWuU_iRy697v7D6C-gko-STEzOIfiT-CUUKDNAhEoQkCxuFa6gEewR5LM5ouEmMdgaBfWkecyl_WYkK8mGOY5M8u-JLaFowr15ZZSYc",
  videoBanner: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdtf0dBfmGvSLHZfaOx6vrF9e5D5qH-2BcuZ0rV1puPik80TL4KBf5KC_ORdAnboNDarZQVcZnAcpx7rCUyhTzQ03gjaGc7fPk_8zFT5bX5RB_1n1_9WXVaM1ln2Vh9YCrJCWlK4OEG3WjEWBvbhTc6MoTvkKJ2jOBKuN4jNW-wImfbE72iB9np3zPIeiwdWoXD6d5ir74XXrOI28489C5z-rgofAmf5dgd5SX5BA3ZpUunjhvmws6Rsk_Wy0KAwLNZQP1lWZblwY",
  craftsman: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZJDEdRgEa0cBVXiKrELG7uRDe1eGi18VhLYUpr1uby2bfCiz-U7h2ZVFpPGUwoz1vDvNto4umcf6aTBa6nSUPtaxe157rVY6LObAzKSA6glVanBbPX3yEVvqugFHK9mSVWjNn6eoETji2Pz4QqnVHlBxsoPWcSse_A2FLsZvrEsQGf75ZWDApMRUYh-PUx9nhT1isLxqeaDltEaFN9SXPZARZDgcuynHgnBCWhmvVN6P-wo11qkO2WrpP-DmwvHJKxPONjpbyvMw",
  rawWool: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf2d6nxFin8JouEAC1-I4hDp9O1DCvKD7O1jtOSPJbKYEHSEOn9r-yKfIHvV6kJROPkEDL5jyJeUpDqmWEDBzVuFN1fL4gg4NImXkOL8MA1k75J6581AMJQPemInwkbB0V9gly0swvUVJPwP4gpP5XF9D-SEklKo0KwpD4pvtm3lV191aEzea5NgduIQXK6mKorhM6nriVFplM0rTZ-jPTiV9MVZyi0XCLrLyU8y-27sQlG2c-HSB8M06pvtyWgDTrQQyKVh7JNiI",
  customRug: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx9VztAjnZ9_pJV8kSZIV_ZNIc-jisHMRo-AEyFPC95zJsuoLzJJ6PIE-T5HBAT8AhOY2L1U-F3mCVUneDzy1YlIhIT9f7_pPo1o1xBPwxK9AiKLYqFhZQWv0tqINFBY17qim8Y25EIGjg_lnTj4lFRwpzLDQ7FDIjIrnSChpJbFljV9omWGl_ESpZ1uc7NiUbbSru41B1dYxQH0Ym4bcQc4MrlbERJjXVdPeF8qdXZh5lI13TWFUGi14zfwQdqipPkWqCTjba1Kk",
  instagram: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCV9MBmCBZPY88WUot3ytWl-_fGhvWrBfBrQcWkuaExK6wM1USCVfpPC8weEW2tV6ygsjuIHwt9Nx6HvqGIZBChPRSc-SPUdHs2eNZ5LLS4b1USyA01t7eIedJdBoVyInpSBwDuM3z1TWwDI_oteMlitc7hVvhVqbM_XSK7oPaSjNkjJ4wNPtTzHrwlUDuL4lZF0FpMvGXyaGtnT2GY_SsorbijDawabMcnfuQf-HoE5tbCUcBr5QPoCRNqqHFlaexSdsPmUFc-2N4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCNOxDlUpnKGtf1hG9_jqE4gmKn57ssx0P-cyDtUqCHDeuIrNnQiplG-4YxTZ7VOuVBi29yNIAANx4fgunVK01qxzoW7uGkGHwOyO382ORAD77UALJIQs1rntBz5YtrnhGMM4dTdIPibTwAf8PPL_7-3kKSc8VKdCGzZGtgn1zH1MhMb04Y3ImtQ45HgAVmU7EKb2FKyhNibqwftZ4T0usx-5_Mc-PNypXuiuIplvpwssHKYEspM7IpDEG1zwKma2tlJ39SMySEYx0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDIFQC1NCUisUL17QF5yzAQ4SbRHAaB4MZK6Dh1NZfEIxsyD_qLZpChGsuzR_oosFiW0ewIGnVQtfXqfwvsXexjo7D1x2Tmz5s9IrDT5H-pjt_gaM2Y5Cllu20NpGoeVAmby50G9n1TqB4jN0z2XMILtPbIPOFgaS300ZY_fNGe1QOnv2ZnTaDqW0mh-NP_W5shUZQIIcDA5dy7h1yj449IGoHAPxqTxs0ItDSAZSzZFfSltyLsqTq69pJtkBInq2j5XokNpxfmPQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCqwrV1nR8IkXl9GEGniKc-Dot0bVH7r_vDTCegV91OTzjLD4u7KVaT0wDwNApb_gQ88jGOgQFPLEm9WElNtqnyVBvDEqdmE1mlC43gCB6BAuCjlsA31A5p5VdbFmnHEpTHxykM7uaWksQewrlqy0g3oHsEOWcYAVn9V2HbBiolzpddmSMAoShTFpePaq2-WPstr6ARW7BC6vjNXzion6j2Z05uTnMmDtkMOehB5ouQYdnAt72a7Pu-u9LOwEB_OI2WFydas5t9c1s",
  ],
} as const;

// ===== Navigation =====
export const NAV_LINKS: NavLink[] = [
  { label: "Collections", href: "/collections" },
  { label: "Archive", href: "/collections" },
  { label: "Atelier", href: "/custom-rug" },
  { label: "About", href: "/about" },
];

// ===== Collections =====
export const COLLECTIONS: Collection[] = [
  {
    id: "col-1",
    slug: "silk-collection",
    name: "The Silk Collection",
    description: "Hand-spun mulberry silk from the Kyoto prefecture.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAXMymB_Gvreyex8wO44_bw3EvQdexfpxcUCr2SB5tWizEA9oHJKPWNQ_V3Va5e9_CKGuit-vWTQTz6G4yAAWIKfwVtsXOymluFkKe5bCUPSeKHOCN-IInBy0nI3epYjKBT-w67h1PziqDS3jIZQBwnTvQFhC0wY4rlRWtFnL6NoLtFfXP51hJJIviPgezap9fDgymcAFcm5EaUpVhrte1e01EGcwn4SVqPIO17ExjP8lFSLuP-KV2m2KmOmkZ1UuCI8ug06WpVKs",
    imageAlt: "The Silk Collection detail",
    productCount: 12,
  },
  {
    id: "col-2",
    slug: "jute-archive",
    name: "The Jute Archive",
    description: "Raw, organic fibers woven for architectural permanence.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKpNGFAGeN336skQdlxiIvWDu1hXgVx6eU_fwAyVnTruy0_0DN0eO46Ck2UyXhDsXh-s5fleO619dvtG6AKqDJOLulyBdWwklPZLP1_iK25wvDPg1W9nT1nsAxrvCFIR2WT-YfiGO0yPvx64puWfda3IvnEQR9rfsIHiFMQNMOV8QJCzw6xTsWraTlOKo4Z3GCBcmhDWIs_XIbK-y8s7dB9f8Rro9dkO-Xlf-1sN7dypRbwc3qJPa1Ht5j3oIiHRjOMnaytzrZehg",
    imageAlt: "The Jute Archive detail",
    productCount: 8,
  },
  {
    id: "col-3",
    slug: "nordic-pure-wool",
    name: "Nordic Pure Wool",
    description: "Un-dyed wool sourced from the high-altitude Faroe Islands.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBp1amZKzCyoUkDJBM4U5rKOLxCzhEl9a19wi-lw7Y8eYUvUHCGmSvpvQSKTOCyN-sdI0gSD5C-KGe2ssLJBAwKeGx1wHm5AF7y11WLecqscj-AgTbk2I6om85mg2OCGsjPhUjuMh2X5YJ7crkJoX59hOtVj6yIZouRMa0tGOUjhf838U_Um70KbyWjdnVDeylfCTevCw7kA1vA36HU0Wi5cIeapiRKVAmKeA0j118nABFXrvNW0KboR3njc_1r664w5DGq8Hxaq2I",
    imageAlt: "Limited Edition Wool",
    productCount: 6,
  },
];

// ===== Products =====
export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "heritage-no-01",
    name: "The Heritage No. 01",
    subtitle: "Pure Highland Wool",
    material: "Wool",
    price: 3200,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGm7nRCFFb5r5Q-MVius4plK3DmPZb8i85v80VFOI9rZ0blHBJOOlb7lZDzx8pa1WwbpRu6314sodToXCBw2aHmf9jldwpDO-9A-Nl9QxmuwpQoHF6kgo7Ernj7Cq4wVzRcRIHcJngYirQqGxHwzWSwXhSjHpIQZRiloiJxXNHGx70ZqR9C6kCXm9Ahaq1uJfjXAboBORqHE9mHDM1NfgeUvO5X0kB7Dp7f2V-Du44tZFwvSW9bz-StuNn21j3y1p6PX_bbQovpvo",
    imageAlt: "Oatmeal Heritage Rug with geometric weave pattern",
    category: "The Living Series",
    description: "A masterwork of Nordic craftsmanship, The Heritage No. 01 features a deep charcoal and ivory geometric weave that anchors any room with quiet authority.",
    colors: [
      { name: "Oatmeal", hex: "#E5D3B3" },
      { name: "Charcoal", hex: "#171818" },
      { name: "Warm Grey", hex: "#A89F91" },
    ],
    sizes: [
      { label: "Small", dimensions: "120 × 180 cm", price: 3200 },
      { label: "Medium", dimensions: "200 × 300 cm", price: 4800 },
      { label: "Large", dimensions: "300 × 400 cm", price: 7200 },
    ],
  },
  {
    id: "prod-2",
    slug: "atelier-silk-runner",
    name: "Atelier Silk Runner",
    subtitle: "Raw Silk & Jute Blend",
    material: "Silk",
    price: 1850,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh9UqDjtv72-0-ZzJ4-S6zxwRQQ146iQSKOS30sOnY-qroGeDE7ztPbMIi98NiW8A71q-DS15iQRMViEY1sZMuCzBdo8zoX_cUTB19-pPiKhoXqy_Q_JWgYICZ9CTL6JLrHXKJzLNy2imQnwKcc4omnXdM3GdyxoSoTBQ8Ih53BYjPkPdSa6eCOWFUR80txq9Y5XSrHXKpGYnQA1YiETm70ED7fOVjEX_CErVgqI1KqGW_IOLGT6GKndc3jJU8YH4Y3vR_aIVcf9g",
    imageAlt: "Silk Thread Runner with warm oatmeal tones",
    category: "Atelier Runners",
    description: "Hand-knotted with premium mulberry silk and raw jute, this runner adds vertical elegance and dynamic sheen to hallways and gallery corridors.",
    colors: [
      { name: "Oatmeal", hex: "#E5D3B3" },
      { name: "Pristine", hex: "#F5F5F0" },
    ],
    sizes: [
      { label: "Runner Small", dimensions: "80 × 200 cm", price: 1200 },
      { label: "Runner Medium", dimensions: "80 × 300 cm", price: 1850 },
      { label: "Runner Large", dimensions: "100 × 400 cm", price: 2400 },
    ],
  },
  {
    id: "prod-3",
    slug: "the-monolith",
    name: "The Monolith",
    subtitle: "Undyed New Zealand Wool",
    material: "Wool",
    price: 4500,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmWkvllCb2xKHrClJq3wy1ojdXVKDf7O8lFplFFdbBNs9U-9FBbm59rCqEwygXyMNXmF2Mv3V6NLw1Z3QDtEIT-hw3nGGLvUbr3ePetHrpd6TVVuNKLYFQyhL_v4Ogb5WsoFpxOTM66BeTFfY3sycxP5Lega1H12DvaQ5cEJwqg2eDX9A79VJxdIP2PBV4YgEp1YqmcygWs1q3UUrMp2orprbIOEe0-ByDFsIu1KP3tkzxbrxg9L4dCpvWP2I_Uv9J2rssLJvqZ8U",
    imageAlt: "Monolith Series rug with ribbed texture and sand palette",
    category: "The Living Series",
    isLimitedEdition: true,
    description: "The Monolith features heavy-felted un-dyed wool yarns woven in architectural vertical ribs. An exceptionally dense piece with a grounding, monolithic presence.",
    colors: [
      { name: "Oatmeal", hex: "#E5D3B3" },
      { name: "Warm Grey", hex: "#A89F91" },
    ],
    sizes: [
      { label: "Medium", dimensions: "200 × 300 cm", price: 4500 },
      { label: "Large", dimensions: "300 × 400 cm", price: 6800 },
    ],
  },
  {
    id: "prod-4",
    slug: "earthen-weave",
    name: "Earthen Weave",
    subtitle: "Traditional Hand-Knotted",
    material: "Wool",
    price: 2900,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6qoMjEU46bOT6V_6lUo3mPE9hV6rtjeufD9NL6XA7jUUaoUnEpvrZPjSannfDmORDhfd7NLcHotB250uuOAX5GqU52VO1_P0lN6WC_DeBOQprYxt4KW3PrJbDK63kR3M-x6hLw8I8GqNFm3mb61jiXzeK5_pfU4oVYBEFHXM-Uk4NhCrtFjC1GVPueiFGqZ5gN-PFwW85s7j5fJEQwrDh1EhxX0CDDnhkMCqSme_GCyB6aCuCr9gCAUTfeU061D18RltyAJ63-SI",
    imageAlt: "Earthen Weave rug with terracotta and beige tones",
    category: "The Living Series",
    description: "A soft, traditional high-pile weave using custom-spun wool. Hand-knotted by our senior artisans to capture a rustic, textured topography in warm clay hues.",
    colors: [
      { name: "Terracotta Soft", hex: "#D9C5B2" },
      { name: "Oatmeal", hex: "#E5D3B3" },
    ],
    sizes: [
      { label: "Small", dimensions: "160 × 230 cm", price: 2900 },
      { label: "Medium", dimensions: "200 × 300 cm", price: 4200 },
    ],
  },
  {
    id: "prod-5",
    slug: "midnight-loom",
    name: "Midnight Loom",
    subtitle: "Heavy Felted Wool",
    material: "Wool",
    price: 3800,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoZYWQX0rGHmYMyjJlG3r8wYgtlknLNDA_5T9YToUMwq5UQkkOz-4sxbKAgCIreBY1kPvgUkqNIa-XJMiRLjIkL2GRXpfGRm95yg45eD1pT-6z7wdBZY2x6w1TF0vIRw3Ao_MqwCwup2pGc_yysb7ryB-K0tbSWSBmaRnbsOEkqXlGmIJXILJgSta4Nt_LdLjE8QhoXE1lfValvAUfe9us88izUpcao9DSN97V-OZOJHS-T1wFaRZgfBIXwZbk1GKlGAnUKcLW5D8",
    imageAlt: "Midnight Loom with deep grey felted wool texture",
    category: "Limited Editions",
    isNew: true,
    description: "Bold and deep, Midnight Loom uses dark charcoal felted cords tightly interlocked to produce a resilient, high-density weave that plays with shadows and ambient light.",
    colors: [
      { name: "Charcoal", hex: "#171818" },
      { name: "Warm Grey", hex: "#A89F91" },
    ],
    sizes: [
      { label: "Medium", dimensions: "200 × 300 cm", price: 3800 },
      { label: "Large", dimensions: "300 × 400 cm", price: 5600 },
    ],
  },
  {
    id: "prod-6",
    slug: "linear-pure",
    name: "Linear Pure",
    subtitle: "Silk & Cotton Hybrid",
    material: "Silk",
    price: 2100,
    currency: "€",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbOuFU7lN7C5hWx7ljX7pHOdDW5dLD2mW3PvkH520ZF3DPKkeNENbdpgGm4Ooz6rYjNpsKCnyZFnK3_2WpgQBrL8k5Bzhf_VS4KynT4KdDJcngNJp_qtXfDjONYbYDY6UzbUe-SsdCVCubj9LAqwzskbcs8n7CLtLuF6XvWrrRoAgBKNlgDsITijYf0FhMei9vJaABA-YA-V3RqWSuOnPpyFZtokOL_Dpczs8qfZphZgX7_RfkXtG3v8QViFl16bf2JpWft0FZC8c",
    imageAlt: "Linear Pure silk-blend rug with shimmering neutral finish",
    category: "Atelier Runners",
    description: "An intricate, shimmering flatweave constructed with premium silk threads, providing a smooth finish underfoot and high-contrast light reflections.",
    colors: [
      { name: "Pristine", hex: "#F5F5F0" },
      { name: "Warm Grey", hex: "#A89F91" },
    ],
    sizes: [
      { label: "Runner Small", dimensions: "80 × 250 cm", price: 2100 },
      { label: "Medium", dimensions: "160 × 230 cm", price: 3200 },
    ],
  },
];

// ===== Testimonials =====
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "CarpetByYRC doesn't just provide a floor covering; they provide the silent anchor that transforms a room into an architectural experience.",
    author: "SØREN LARSEN",
    title: "Principal Architect",
    company: "SL STUDIO",
  },
];

// ===== Footer =====
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Collections",
    links: [
      { label: "The Silk Archive", href: "/collections" },
      { label: "Raw Jute Series", href: "/collections" },
      { label: "Limited Editions", href: "/collections" },
      { label: "Bespoke Loom", href: "/custom-rug" },
    ],
  },
  {
    title: "The Studio",
    links: [
      { label: "Sustainability", href: "/about" },
      { label: "Our Weavers", href: "/about" },
      { label: "Trade Program", href: "/about" },
      { label: "Contact", href: "/about" },
    ],
  },
];

// ===== Journal Entries =====
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "journal-1",
    slug: "the-art-of-natural-dyeing",
    title: "The Art of Natural Dyeing",
    excerpt: "Exploring centuries-old botanical dyeing techniques used in our Danish atelier.",
    date: "2024-03-15",
    category: "Craftsmanship",
    image: IMAGES.craftsman,
    imageAlt: "Natural dyeing process in the CarpetByYRC atelier",
    readTime: "8 min",
  },
  {
    id: "journal-2",
    slug: "scandinavian-interiors-2024",
    title: "Scandinavian Interiors: A 2024 Perspective",
    excerpt: "How the principles of hygge and quiet luxury continue to shape modern interior design.",
    date: "2024-02-20",
    category: "Design",
    image: IMAGES.rawWool,
    imageAlt: "Modern Scandinavian interior with CarpetByYRC rug",
    readTime: "6 min",
  },
];
