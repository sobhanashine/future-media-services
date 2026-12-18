import { connection } from "next/server";
import { isYaldaOfferActive, yaldaOffer } from "@/content/yalda-offer";

export async function isYaldaOfferActiveForRequest() {
  // After the campaign, future builds can prerender these pages again.
  if (Date.now() >= yaldaOffer.endsAt) return false;

  await connection();
  return isYaldaOfferActive();
}
