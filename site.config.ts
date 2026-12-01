/**
 * Rebrand and canonical host live here.
 * Change `name`, `titleSuffix`, and `url` together when the public host changes.
 * `url` is the canonical origin (no trailing slash).
 */
export const siteConfig = {
  name: "StartAnime",
  titleSuffix: "StartAnime",
  url: "https://startanime.com",
  wwwHost: "www.startanime.com",
  description:
    "StartAnime is a watch-order tracker for long anime. Follow an essential path, a complete run, or the movies and extras, and keep your progress on this device.",
  contactEmail: "infoshlcabs@gmail.com",
  /**
   * Domain-property verification for Google Search Console.
   * Leave empty until the owner pastes the token from Search Console.
   * The DNS record is: TXT @ google-site-verification=<token>
   * Do not invent a token.
   */
  gscVerificationToken: "",
  locale: "en"
} as const;
