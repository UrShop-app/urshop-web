export const siteConfig = {
  name: "UrShop",
  /**
   * Canonical production origin, used for every absolute URL in metadata, robots and the
   * sitemap. Deliberately a constant rather than derived from the request or deployment, so
   * preview and local builds never advertise their own host as canonical.
   */
  url: "https://urshop.app",
  description:
    "The simplest way for Bangladeshi shops and creators to sell products online: bKash payments and cash on delivery, automated Pathao, Steadfast and RedX delivery, and a clean checkout page.",
  supportEmail: "support@urshop.app",
  /** Merchant dashboard (Ecommerce-admin). Log in and sign up happen there, not on this site. */
  adminSignInUrl: "https://admin.urshop.app/sign-in",
  adminSignUpUrl: "https://admin.urshop.app/sign-up",
  /** Government trade registration number, shown in the footer and on the About page. */
  tradeRegistration: "TRAD/NCC/0005482/2025",
} as const;

/** Sign-up link that preselects a plan on the admin sign-up page (`?plan=`). */
export function adminSignUpUrlFor(plan: "freeTrial" | "starter" | "growth" | "scale") {
  return `${siteConfig.adminSignUpUrl}?plan=${plan}`;
}
