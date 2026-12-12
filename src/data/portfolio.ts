/**
 * ============================================================================
 * PORTFOLIO ASSET & CONTENT CONFIGURATION
 * ============================================================================
 * Every image slot in this portfolio is labeled and centralized below so you
 * can swap or update any artwork file in one place.
 *
 * All uploaded files live in `/public/assets/aistudio/` and are served from
 * `/assets/aistudio/...`.
 */

export interface ArtworkItem {
  /** Unique identifier used for Lightbox navigation */
  id: string;
  /** Human-readable slot label for easy asset replacement */
  slotName: string;
  /** Public URL path to the artwork file */
  src: string;
  /** Short artwork title shown on caption bar & Lightbox */
  title: string;
  /** Campaign name shown in Lightbox header */
  campaign: string;
  /** Format / deliverable note (e.g., "Hero Key Visual · 16:9") */
  deliverable: string;
  /** Accessible description for screen readers */
  alt: string;
  /** Whether the image has a light studio background (jerseys/logo) */
  surface?: 'dark' | 'light' | 'gallery';
  /** Whether the asset is a tall scrollable webpage (enables vertical scroll mode in Lightbox) */
  isWebPage?: boolean;
  /** Optional display URL for browser frame mockups */
  mockUrl?: string;
}

export const PROFILE = {
  name: 'NARJES BOUALLEGUE',
  firstName: 'Narjes',
  eyebrow: 'SENIOR DESIGNER | ART DIRECTION | 360° CAMPAIGNS & PAINTING',
  heroHeadline: 'Selected Works',
  heroDescription:
    "Hi, I'm Narjes. Explore a curated selection of end-to-end marketing campaigns I directed—from initial concept and logo design to digital, print, merchandise, and event rollout—alongside my personal art gallery of original paintings and visual arts.",
  location: 'Abu Dhabi, UAE',
  email: 'boualleguenarjes@gmail.com',
  phoneDisplay: '(+971) 50 296 6050',
  phoneHref: 'tel:+971502966050',
  /**
   * Update these URLs with your direct Behance and LinkedIn profile links.
   */
  social: {
    behance: 'https://www.behance.net/bouallegue4bc9',
    linkedin: 'https://www.linkedin.com/in/bouallegue-narjes-664779151/',
    instagram: 'https://www.instagram.com/redfishart?knvt=aGV2ZGZseGdtN2Jo&utm_source=qr',
  },
  /**
   * SLOT: portrait_cutout.png
   * Transparent cutout generated from uploaded `me_caricature_f39e065c.jpeg`
   * so the illustration floats cleanly on the dark background without a box.
   */
  portrait: {
    slotName: 'me_caricature_f39e065c.jpeg',
    src: '/assets/aistudio/portrait_cutout.png',
    alt: 'Illustrated caricature portrait of Narjes Bouallegue, Senior Designer and Art Director',
  },
} as const;

// ============================================================================
// PROJECT 01 — BIG COMMUNITY CRICKET TOURNAMENT
// ============================================================================
export const PROJECT_01 = {
  id: 'project-01',
  number: '01',
  title: 'BIG COMMUNITY CRICKET TOURNAMENT',
  shortTitle: 'Community Cricket',
  subtitle: 'Supported by the Emirates Cricket Board',
  roles: ['360° Art Direction', 'Web Design', 'Merchandise', 'Print'],
  description:
    'Directed the complete 360° visual identity for the Big Community Cricket Tournament, scaling the campaign seamlessly across key visuals, website pages, team jerseys, branded caps, and print flyers.',
  identityAndKv: {
    heroKv: {
      id: 'cricket-kv-1',
      slotName: 'cricket-kv-1.jpg',
      src: '/assets/aistudio/Cricket_KV_For_Live_Draw_d42748c0.jpg',
      title: 'Live Draw Broadcast — Hero Key Visual',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Hero Key Visual · Live Draw Launch · 16:9',
      alt: 'Big Community Cricket Tournament launch key visual with red team huddle on green pitch framed in a perforated Big Ticket border',
      surface: 'dark',
    } satisfies ArtworkItem,
    emblem: {
      id: 'cricket-kv-2',
      slotName: 'cricket-kv-2.jpg',
      src: '/assets/aistudio/BT_Cricket_Community_League__a54956fb.png',
      title: 'Official Tournament Emblem & Co-Branding Crest',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Campaign Identity · Emirates Cricket Board Co-Brand',
      alt: 'Official gold and crimson circular emblem for Big Ticket Big Community Tournament supported by UAE Cricket',
      surface: 'gallery',
    } satisfies ArtworkItem,
  },
  webPages: [
    {
      id: 'cricket-web-1',
      slotName: 'cricket-web-1.jpg',
      src: '/assets/aistudio/Big_Ticket_x_UAE_Criket_landing_page_1_3154379f.png',
      title: 'Tournament Hub & Vision',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Web Design · Main Landing Page',
      alt: 'Big Community Cricket Tournament main website landing page featuring campaign video, tournament timeline cards, and registration details',
      mockUrl: 'bigticket.ae/together/community-cricket',
      isWebPage: true,
    },
    {
      id: 'cricket-web-2',
      slotName: 'cricket-web-2.jpg',
      src: '/assets/aistudio/Big_Ticket_x_UAE_Criket_landing_page_2_77b54b99.png',
      title: 'Shortlisted Teams by Emirate',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Web Design · Regional Lineup Page',
      alt: 'Shortlisted teams page organizing qualified cricket teams across Abu Dhabi, Dubai, Sharjah, and Northern Emirates',
      mockUrl: 'bigticket.ae/together/community-cricket/shortlist',
      isWebPage: true,
    },
    {
      id: 'cricket-web-3',
      slotName: 'cricket-web-3.jpg',
      src: '/assets/aistudio/Big_Ticket_x_UAE_Criket_landing_page_3_ecb06788.png',
      title: 'Finals Day Matchup Bracket',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Web Design · Finals Bracket View',
      alt: 'Finals day in Abu Dhabi tournament bracket connecting semi-finalists from four UAE regions',
      mockUrl: 'bigticket.ae/together/community-cricket/finals',
      isWebPage: true,
    },
    {
      id: 'cricket-web-4',
      slotName: 'cricket-web-4.jpg',
      src: '/assets/aistudio/Big_Ticket_x_UAE_Criket_landing_page_4_c687008b.png',
      title: 'Team Registration Confirmation',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Web Design · Registration Success State',
      alt: 'Team registration confirmation page with celebratory confetti, illustrated cricket bat and ball, and notification summary',
      mockUrl: 'bigticket.ae/together/community-cricket/registered',
      isWebPage: true,
    },
    {
      id: 'cricket-web-5',
      slotName: 'cricket-web-5.jpg',
      src: '/assets/aistudio/Big_Ticket_x_UAE_Criket_landing_page_5_8e7e85da.png',
      title: 'Championship Winner Reveal',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Web Design · Winning Team Celebration',
      alt: 'Tournament finals winner reveal webpage showing final match scores, championship trophy, and confetti celebration',
      mockUrl: 'bigticket.ae/together/community-cricket/winner',
      isWebPage: true,
    },
  ] satisfies ArtworkItem[],
  merchandise: [
    {
      id: 'cricket-jersey-1',
      slotName: 'cricket-jerseys.jpg (Kit 01)',
      src: '/assets/aistudio/Cricket_Jersey_1_23283676.jpg',
      title: 'Official Team Jersey — Crimson & Gold Halftone',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Apparel & Merchandise · Front & Back Kit',
      alt: 'Deep crimson cricket jersey with gold halftone dot gradient, white collar trim, chest tournament crest, and back Big Ticket logo',
      surface: 'light',
    },
    {
      id: 'cricket-jersey-2',
      slotName: 'cricket-jerseys.jpg (Kit 02)',
      src: '/assets/aistudio/Cricket_Jersey_5_bf07f359.jpg',
      title: 'Official Team Jersey — Scarlet & Obsidian Trim',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Apparel & Merchandise · Front & Back Kit',
      alt: 'Scarlet red and obsidian black raglan cricket jersey with gold collar accents and custom team numbering',
      surface: 'light',
    },
    {
      id: 'cricket-jersey-3',
      slotName: 'cricket-jerseys.jpg (Kit 03)',
      src: '/assets/aistudio/Cricket_Jersey_7_e2a07a0e.jpg',
      title: 'Official Team Jersey — Away White & Maroon',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Apparel & Merchandise · Front & Back Kit',
      alt: 'White away cricket jersey with ascending burgundy halftone dot pattern, maroon collar trim, and tournament crest',
      surface: 'light',
    },
    {
      id: 'cricket-cap',
      slotName: 'cricket-cap.jpg',
      src: '/assets/aistudio/Cricket_Cap_2d747428.jpg',
      title: 'Branded Tournament Cap — Stadium Edition',
      campaign: '01 / Big Community Cricket Tournament',
      deliverable: 'Event Merchandise · Embroidered Cap',
      alt: 'Crimson branded baseball cap featuring the Big Community Cricket Tournament crest photographed on stadium turf',
      surface: 'dark',
    },
  ] satisfies ArtworkItem[],
};

// ============================================================================
// PROJECT 02 — BIG TICKET F1 CAMPAIGN
// ============================================================================
export const PROJECT_02 = {
  id: 'project-02',
  number: '02',
  title: 'BIG TICKET F1 CAMPAIGN',
  shortTitle: 'Big Ticket F1',
  roles: ['Art Direction', 'Key Visual', 'Event & Promo'],
  description:
    "Directed the visual concept and hero key visual for Big Ticket's Formula 1 campaign, capturing high-energy motorsport aesthetics aligned with brand standards.",
  heroKv: {
    id: 'f1-hero-kv',
    slotName: 'f1-kv.jpg',
    src: '/assets/aistudio/F1_KV_1ef8072c.png',
    title: 'Formula 1 Grand Prize & Race Yacht Experience — Hero Key Visual',
    campaign: '02 / Big Ticket F1 Campaign',
    deliverable: 'Hero Key Visual · Series 281 · 1920 × 1080',
    alt: 'Big Ticket Series 281 Formula 1 campaign hero key visual featuring 25 Million AED Grand Prize, Race Yacht Experience, racing car, luxury yacht, and hosts in red racing suits',
    surface: 'dark',
  } satisfies ArtworkItem,
};

// ============================================================================
// PROJECT 03 — "DEAR BIG TICKET" CAMPAIGN
// ============================================================================
export const PROJECT_03 = {
  id: 'project-03',
  number: '03',
  title: 'DEAR BIG TICKET',
  shortTitle: 'Dear Big Ticket',
  roles: ['Art Direction', 'Logo Design', 'Social Media', 'Countdown'],
  description:
    "Led end-to-end creative direction for the 'Dear Big Ticket' campaign—developing the campaign logo, main key visual, countdown visuals, and cohesive social media rollout.",
  featured: [
    {
      id: 'dbt-main-kv',
      slotName: 'dear-bt-kv.jpg / dear-bt-logo.png',
      src: '/assets/aistudio/Dear_Big_Ticket_Main_KV___logo_b0fdb48d.jpg',
      title: 'Main Key Visual & Season 3 Campaign Logo',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'Logo Lockup & Hero Key Visual · 16:9',
      alt: 'Dear Big Ticket Season 3 main key visual featuring the gold illuminated campaign logo, hosts Richard and Bouchra, and community wish mosaic',
      surface: 'dark',
    },
    {
      id: 'dbt-countdown-kv',
      slotName: 'dear-bt-countdown-kv.jpg',
      src: '/assets/aistudio/Dear_Big_Ticket__Tv_countdown_8f64ccc4.jpg',
      title: 'Live in 1 Day — Broadcast & TV Countdown',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'TV & Digital Countdown Visual · 16:9',
      alt: 'Dear Big Ticket Season 3 TV countdown key visual featuring a crimson glass hourglass, gold confetti, and Live in 1 Day banner',
      surface: 'dark',
    },
  ] satisfies ArtworkItem[],
  socialPosts: [
    {
      id: 'dbt-social-1',
      slotName: 'dear-bt-social-1.jpg',
      src: '/assets/aistudio/Dear_Big_Ticket_Reminder_of_the_opening_for_submission_o2_e9c313c1.png',
      title: 'Submissions Opening Soon — Teaser',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'Social Rollout · 4:5 Feed',
      alt: 'Dear Big Ticket Season 3 teaser post announcing submissions opening soon over a red community portrait grid',
      surface: 'dark',
    },
    {
      id: 'dbt-social-2',
      slotName: 'dear-bt-social-2.jpg',
      src: '/assets/aistudio/Dear_Big_Ticket_Post_Announcement_that_the_DBT_is_open_now_5da5745d.jpg',
      title: 'Now Open for Wishes — Launch Post',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'Social Rollout · 4:5 Feed',
      alt: 'Dear Big Ticket Season 3 launch post with golden ribbon cutting scissors announcing submissions are now open',
      surface: 'dark',
    },
    {
      id: 'dbt-social-3',
      slotName: 'dear-bt-social-3.jpg',
      src: '/assets/aistudio/Dear_Big_Ticket_Post_R_B_discuss_DBT_on-air___Radio_093242d4.jpg',
      title: 'Channel 4 Radio — On-Air Promo',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'Radio & Social Promo · 4:5 Feed',
      alt: 'Dear Big Ticket Season 3 radio promotion featuring hosts Richard and Bouchra on Channel 4 Radio Network with studio microphone',
      surface: 'dark',
    },
    {
      id: 'dbt-social-4',
      slotName: 'dear-bt-social-4.jpg',
      src: '/assets/aistudio/Dear_Big_Ticket_Post_TikTok_and_IG_comment_competition_01_22692b39.jpg',
      title: 'TikTok & IG Comment Competition',
      campaign: '03 / Dear Big Ticket',
      deliverable: 'Social Engagement Carousel · 4:5 Feed',
      alt: 'Dear Big Ticket Season 3 TikTok and Instagram comment competition giveaway visual with 3D social icons and Big Ticket flyers',
      surface: 'dark',
    },
  ] satisfies ArtworkItem[],
};

// ============================================================================
// ART GALLERY — ORIGINAL PAINTINGS & FINE ART (SEPARATE FROM CAMPAIGNS)
// ============================================================================
export interface PaintingItem extends ArtworkItem {
  medium: string;
  palette: string;
  signature: string;
  note: string;
}

export const ART_GALLERY = {
  id: 'art-gallery',
  eyebrow: 'Personal Fine Art Collection',
  title: 'Art Gallery',
  disciplines: ['Acrylic on Canvas', 'Mixed Media & Collage', 'Original Works'],
  description:
    'Beyond commercial art direction, painting and mixed media are where I explore stillness, bold color fields, collage textures, and poetic silhouettes by hand on raw canvas.',
  works: [
    {
      id: 'gallery-birds-on-wire',
      slotName: 'birds_48ef4e0d.jpg',
      src: '/assets/aistudio/birds_48ef4e0d.jpg',
      title: 'Birds on the Wire',
      campaign: 'Art Gallery · Original Painting',
      deliverable: 'Acrylic on Canvas · Signed Original',
      alt: 'Minimalist painting on textured cadmium yellow canvas featuring a luminous white circular moon and black silhouettes of birds perched along two sweeping black wires, signed in Arabic by Narjes',
      surface: 'gallery',
      medium: 'Acrylic on Canvas',
      palette: 'Cadmium Yellow · Ivory · Ink Black',
      signature: 'Signed in Arabic (نرجس) — Lower Right',
      note: 'Minimalist bird silhouettes poised along sweeping ink-black wires against a luminous white moon and vivid yellow canvas—capturing quiet balance and rhythm in sparse brushstrokes.',
    },
    {
      id: 'gallery-floral-portrait',
      slotName: 'woman_9e863511.jpg',
      src: '/assets/aistudio/woman_9e863511.jpg',
      title: 'Floral Reverie',
      campaign: 'Art Gallery · Original Painting',
      deliverable: 'Acrylic on Canvas · Expressive Portrait',
      alt: 'Expressive portrait painting on dark canvas of a serene woman with closed eyes, botanical floral crown, gold geometric earrings, bold red lips, and terracotta garment',
      surface: 'gallery',
      medium: 'Acrylic on Canvas',
      palette: 'Obsidian · Cobalt · Terracotta · Gold',
      signature: 'Original Studio Work',
      note: 'An expressive portrait set against deep obsidian canvas, weaving botanical blossoms, sculptural gold earrings, and bold painterly color blocks into a moment of quiet introspection.',
    },
    {
      id: 'gallery-starry-night-couple',
      slotName: 'couple_stary_night_6dcfc90a.jpg',
      src: '/assets/aistudio/couple_stary_night_6dcfc90a.jpg',
      title: 'Under the Starry Night',
      campaign: 'Art Gallery · Original Painting',
      deliverable: 'Acrylic on Canvas · Nocturne Landscape',
      alt: 'Nocturne painting on canvas showing a couple in silhouette standing beside a pine tree in tall grass, gazing up at a luminous full moon and star-speckled indigo sky',
      surface: 'gallery',
      medium: 'Acrylic on Canvas',
      palette: 'Midnight Indigo · Slate · Starlight Gold · Silhouette Black',
      signature: 'Original Studio Work',
      note: 'Two figures stand quietly in silhouette beneath an expansive indigo sky scattered with golden starlight and a soft glowing moon, framed by wild grass and a lone pine.',
    },
    {
      id: 'gallery-crimson-rooftops',
      slotName: 'building_orange_da387a48.jpg',
      src: '/assets/aistudio/building_orange_da387a48.jpg',
      title: 'String Lights Over Crimson Dusk',
      campaign: 'Art Gallery · Original Painting',
      deliverable: 'Acrylic on Canvas · Urban Nocturne',
      alt: 'Urban nocturne painting on canvas showing black building silhouettes with warm orange lit windows, festoon string lights draped across a deep crimson sky, a full moon, and a shooting star, signed in Arabic',
      surface: 'gallery',
      medium: 'Acrylic on Canvas',
      palette: 'Deep Crimson · Burnt Orange · Charcoal · Moonlight White',
      signature: 'Signed in Arabic (نرجس) — Lower Right',
      note: 'Warm orange-lit windows glow from dark architectural silhouettes as festoon lights drape across a crimson sky beneath a textured full moon and shooting star.',
    },
    {
      id: 'gallery-la-joie-de-vivre',
      slotName: 'Collage_2_101ac888.jpg',
      src: '/assets/aistudio/Collage_2_101ac888.jpg',
      title: 'La Joie de Vivre',
      campaign: 'Art Gallery · Mixed Media Collage',
      deliverable: 'Mixed Media · Collage & Acrylic on Canvas',
      alt: 'Mixed media collage and acrylic painting on canvas featuring LA JOIE DE VIVRE typography, golden helicopter, joyful illustrated figure, dish bowl, neon sneaker cutout, Japanese newsprint, roller coaster, framed moonlit landscape, and Arabic signature',
      surface: 'gallery',
      medium: 'Mixed Media · Collage + Acrylic on Canvas',
      palette: 'Emerald Teal · Ochre Gold · Marigold · Newsprint',
      signature: 'Signed in Arabic (نرجس) — Lower Right',
      note: 'A tactile celebration of everyday wonder—layering acrylic brushstrokes, white structural grid lines, Japanese newsprint, and curated paper cutouts around the phrase "La Joie de Vivre."',
    },
    {
      id: 'gallery-archival-echoes',
      slotName: 'collage_9cb8f9ef.jpg',
      src: '/assets/aistudio/collage_9cb8f9ef.jpg',
      title: 'Archival Echoes',
      campaign: 'Art Gallery · Mixed Media Collage',
      deliverable: 'Mixed Media · Collage, Gold Leaf & Acrylic on Canvas',
      alt: 'Mixed media collage and acrylic painting on canvas combining cobalt blue, crimson, and yellow gestural brushstrokes with gold leaf accents, a central polka-dot disc, Japanese newsprint, and three vintage monochrome photographs celebrating UAE heritage including windtower architecture and traditional doorways',
      surface: 'gallery',
      medium: 'Mixed Media · Collage, Gold Leaf + Acrylic',
      palette: 'Cobalt Blue · Cadmium Yellow · Crimson · Gold Leaf',
      signature: 'Signed in Arabic (نرجس) — Lower Right',
      note: 'Vintage monochrome photographs expressing the rich heritage of the UAE—from traditional windtower architecture and carved wooden doorways to timeless Emirati scenes—anchor a textured dotted disc framed by expressive brushstrokes and shimmering gold leaf.',
    },
  ] satisfies PaintingItem[],
};

/** Flat ordered gallery list for Lightbox prev/next browsing across campaigns & art gallery */
export const ALL_ARTWORKS: ArtworkItem[] = [
  PROJECT_01.identityAndKv.heroKv,
  ...PROJECT_01.webPages,
  ...PROJECT_01.merchandise,
  PROJECT_02.heroKv,
  ...PROJECT_03.featured,
  ...PROJECT_03.socialPosts,
  ...ART_GALLERY.works,
];
