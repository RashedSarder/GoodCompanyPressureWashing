/**
 * OWNER TO CONFIRM: services listed here are published on the site.
 *
 * Core pressure washing services are on. Specialty services defined in
 * services.ts ("soft-washing", "roof-cleaning", "deck-fence-cleaning") stay
 * off until the owner confirms they are offered. To enable one, add its slug
 * here and give it an intro, surfaces, image, and SEO copy in services.ts.
 *
 * Kept free of imports so the request proxy can use it cheaply.
 */
export const ENABLED_SERVICE_SLUGS: readonly string[] = ["house-washing", "driveway-cleaning", "concrete-cleaning"];
