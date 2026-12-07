/**
 * Product type from its name, for rows that only sit in a feed (Trending / Latest) or new imports.
 * Garment nouns win over shoe model names ("Jordan tee" is a tee). Returns null when unsure.
 */
const RULES: [string, RegExp][] = [
  ["shoes", /\b(shoes?|sneakers?|slides?|slippers?|boots?|loafers?|trainers?|sandals?|clogs?)\b/i],
  ["electronics", /\b(airpods?|earbuds?|headphones?|speaker|charger|power ?bank|keyboard|mouse|console|jbl|beats|ipad|phone case)\b/i],
  ["coats-and-jackets", /\b(jackets?|coats?|puffers?|parkas?|vests?|gilets?|windbreakers?|bombers?|varsity|down)\b/i],
  ["hoodies-and-pants", /\b(hoodies?|hoody|sweatshirts?|crewnecks?|pants|jeans|trousers|joggers|sweatpants|cargos?|tracksuits?|sweaters?|cardigans?|knit|zip[- ]?ups?)\b/i],
  // The source sheet files long tees and button shirts under hoodies & pants.
  ["hoodies-and-pants", /\b(long ?tees?|longsleeves?)\b|(?<![t-])(?<!polo )\bshirts?\b/i],
  ["tshirts-and-shorts", /\b(t-?shirts?|tees?|shirts?|polos?|shorts|jerseys?|tank ?tops?|longsleeves?)\b/i],
  ["accessories", /\b(bags?|belts?|wallets?|caps?|hats?|beanies?|scarf|scarves|glasses|sunglasses|necklaces?|bracelets?|rings?|watch(es)?|earrings?|socks|gloves|backpacks?|totes?|keychains?|card ?holders?|purses?|chains?|ties?|pendants?)\b/i],
  ["shoes", /\b(dunks?|jordans?|aj ?\d+|air ?force|af1|yeezys?|slides?|slippers?|boots?|loafers?|trainers?|runners?|b2[0-9]|b30|gazelle|samba|campus|spezial|new balance|nb ?\d{3,4}|asics|uggs?|clogs?|sandals?|mules|crocs|forum|max ?(90|95|97|plus)|tn|vapormax|skate ?tops?|cortez|track|rhyton|triple s)\b/i],
];

export function inferCategorySlug(name: string): string | null {
  for (const [slug, re] of RULES) if (re.test(name)) return slug;
  return null;
}
