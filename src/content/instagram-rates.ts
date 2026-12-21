export const instagramRates = {
  packages: { bronze: 11_900_000, silver: 16_400_000, gold: 23_800_000 },
  reelFrom: 800_000,
  photoStory: [250_000, 1_000_000],
  motionStory: [450_000, 1_500_000],
} as const;

export const instagramRateCopy = {
  fa: {
    currency: "تومان", through: "تا", photo: "استوری عکس", motion: "استوری موشن",
  },
  en: {
    currency: "toman", through: "to", photo: "Photo story", motion: "Motion story",
  },
  it: {
    currency: "toman", through: "–", photo: "Storia fotografica", motion: "Storia animata",
  },
} as const;
