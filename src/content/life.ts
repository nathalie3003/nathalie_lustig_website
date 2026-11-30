// Photos for the About page. One frame in the side column fades through these
// in order; the caption shows on hover. Captions are Nathalie's own, apart from
// the three added in November 2026 (mountains, Fansipan, cafe), which are
// placeholders until she rewrites them.

export type LifeShot = {
  src: string;
  alt: string;
  caption: string;
  // CSS object-position for photos whose subject is off-centre in the 4:5 crop.
  position?: string;
};

export const lifeShots: LifeShot[] = [
  {
    src: "/life-alps.jpg",
    alt: "Skiing above the clouds in the French Alps",
    caption: "Above the clouds in the French Alps. Skiing is non-negotiable.",
  },
  {
    src: "/life-mountains.jpg",
    alt: "Sitting on a wooden railing above green mountains, wearing knee pads, beside pink bougainvillea",
    caption: "Knee pads on, somewhere in the mountains of northern Vietnam.",
  },
  {
    src: "/life-friends.jpg",
    alt: "Nathalie with her two best friends",
    caption:
      "An afternoon with my two best friends, my favourite way to spend one.",
  },
  {
    src: "/life-fansipan.jpg",
    alt: "Posing in the fog beside the highest Starbucks in Asia on Fansipan",
    caption:
      "The highest Starbucks in Asia, at the top of Fansipan. Very foggy, still worth it.",
  },
  {
    src: "/life-cafe.jpg",
    alt: "An open-air cafe looking out over a turquoise bay",
    caption: "Breakfast with a view over the bay.",
  },
  {
    src: "/life-angkor.jpg",
    alt: "Nathalie and her brother in front of Angkor Wat",
    caption: "Angkor Wat with my brother. Seeing the world with family.",
  },
  {
    src: "/life-sunset.jpg",
    alt: "Sunset over the beach",
    caption: "Sunset on the beach, phone away.",
  },
];
