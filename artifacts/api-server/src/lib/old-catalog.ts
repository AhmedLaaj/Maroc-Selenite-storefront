const text = (fr: string, en: string, ar: string) => ({ fr, en, ar });
const same = (value: string) => text(value, value, value);

export const oldCategories = [
  {
    id: "bowls-and-trays",
    slug: "bowls-and-trays",
    sort: 1,
    name: text("Bols et plateaux", "Bowls and Trays", "أوعية وصوانٍ"),
    description: text(
      "Bols et plateaux en sélénite pour la table, chaque pièce taillée et polie à la main.",
      "Selenite bowls and trays for the table, each piece cut and polished by hand.",
      "أوعية وصوانٍ من السيلينيت للمائدة، كل قطعة مقطوعة ومصقولة يدوياً.",
    ),
  },
  {
    id: "candle-holders",
    slug: "candle-holders",
    sort: 2,
    name: text("Bougeoirs", "Candle Holders", "حوامل الشموع"),
    description: text(
      "Bougeoirs en sélénite de plusieurs tailles, faits pour porter une flamme.",
      "Selenite candle holders in many sizes, made to hold a flame.",
      "حوامل شموع من السيلينيت بمقاسات عدة، مصنوعة لحمل الشعلة.",
    ),
  },
  {
    id: "decorative",
    slug: "decorative",
    sort: 3,
    name: text("Décoration", "Decorative", "زينة"),
    description: text(
      "Pièces décoratives en sélénite pour la maison.",
      "Decorative selenite pieces for the home.",
      "قطع زينة من السيلينيت للمنزل.",
    ),
  },
  {
    id: "fossils-morocco",
    slug: "fossils-morocco",
    sort: 4,
    name: text("Fossiles du Maroc", "Fossils Morocco", "أحافير المغرب"),
    description: text(
      "Fossiles du Maroc, conservés comme pièces décoratives.",
      "Fossils from Morocco, kept as decorative pieces.",
      "أحافير من المغرب، تُحفظ كقطع للزينة.",
    ),
  },
  {
    id: "homemade-creation",
    slug: "homemade-creation",
    sort: 5,
    name: text("Création artisanale", "Homemade Creation", "إبداع منزلي"),
    description: text(
      "Pièces en sélénite faites à la main dans l’atelier.",
      "Handmade selenite pieces from the workshop.",
      "قطع سيلينيت مصنوعة يدوياً في الورشة.",
    ),
  },
  {
    id: "trivets-and-coasters",
    slug: "trivets-and-coasters",
    sort: 6,
    name: text("Dessous de plat", "Trivets and Coasters", "حوامل الأواني"),
    description: text(
      "Dessous de plat et sous-verres en sélénite pour la table.",
      "Selenite trivets and coasters for the table.",
      "حوامل أواني وحوامل أكواب من السيلينيت للمائدة.",
    ),
  },
  {
    id: "book-ends",
    slug: "book-ends",
    sort: 7,
    name: text("Serre-livres", "Book Ends", "مساند الكتب"),
    description: text(
      "Serre-livres en sélénite, façonnés au Maroc, pour tenir une rangée de livres.",
      "Selenite book ends shaped in Morocco, made to hold a row of books.",
      "مساند كتب من السيلينيت، مشكّلة في المغرب، لتثبيت صف من الكتب.",
    ),
  },
  {
    id: "paperweight",
    slug: "paperweight",
    sort: 8,
    name: text("Presse-papiers", "Paperweight", "ثقالات الورق"),
    description: text(
      "Presse-papiers en sélénite pour le bureau.",
      "Selenite paperweights for the desk.",
      "ثقالات ورق من السيلينيت للمكتب.",
    ),
  },
];

const piece = (id: string, categoryId: string, price: number, title: string, sort: number, compareAt: number | null = null) => ({
  id,
  slug: id,
  categoryId,
  price,
  compareAt,
  sort,
  title: same(title),
  subtitle: same(title),
  description: same(""),
});

export const oldProducts = [
  // Old category page order: the gold-striped wedge, the plain triangle, then the notched piece.
  piece("book-ends-1", "book-ends", 11, "Book Ends", 1),
  piece("book-ends-2", "book-ends", 8, "Book Ends", 2),
  piece("book-ends-3", "book-ends", 10, "Book Ends", 3),
  ...Array.from({ length: 7 }, (_, index) => piece(`bowls-and-trays-${index + 1}`, "bowls-and-trays", 8, "Bowls and Trays", index + 1)),
  ...Array.from({ length: 8 }, (_, index) => piece(`paperweight-${index + 1}`, "paperweight", 6, "Paperweight", index + 1)),
  ...Array.from({ length: 4 }, (_, index) => piece(`candle-holder-${index + 1}`, "candle-holders", 6, "Candle Holder", index + 1)),
  ...Array.from({ length: 66 }, (_, index) => piece(`candle-holder-${index + 5}`, "candle-holders", 6, "Candle Holder", index + 5)),
  // The only two candle holders with a different price on the old category page.
  piece("candle-holder-71", "candle-holders", 8, "Candle Holder", 71),
  piece("candle-holder-72", "candle-holders", 7, "Candle Holder", 72),
  // Decorative, in the order shown on the old category page. Four pieces are priced at $0 there.
  // decorative-27 is the ring on a stand at $32.
  ...[14, 6, 14, 9, 9, 9, 9, 0, 0, 8, 8, 6, 0, 8, 8, 7, 8, 0, 14, 8, 14, 7, 8, 9, 6, 7, 32, 14, 8].map((price, index) =>
    piece(`decorative-${index + 1}`, "decorative", price, "Decorative", index + 1),
  ),
  // Fossils Morocco, in the order shown on the old category page.
  ...[8, 9, 9, 14, 9, 8, 4, 4, 9, 9, 9, 9, 14, 14, 9, 4, 9, 9, 9, 8, 9, 8, 9, 8, 9, 9, 9, 9, 8, 9].map((price, index) =>
    piece(`fossils-morocco-${index + 1}`, "fossils-morocco", price, "Fossils Morocco", index + 1),
  ),
  // Homemade Creation, in the order shown on the old category page.
  // homemade-creation-9 is the cube with the tree at $8.
  // homemade-creation-10 and 11 are the lit lamps at $14. homemade-creation-12 is the angel at $11.
  ...[7, 7, 7, 7, 7, 7, 7, 7, 8, 14, 14, 11, 7, 7, 7].map((price, index) =>
    piece(`homemade-creation-${index + 1}`, "homemade-creation", price, "Homemade Creation", index + 1),
  ),
  // Trivets and Coasters, in the order shown on the old category page.
  // trivets-and-coasters-8 is the round engraved piece on sale: $7, with $10 crossed out.
  ...([
    [5, null],
    [5, null],
    [5, null],
    [5, null],
    [5, null],
    [7, null],
    [7, null],
    [7, 10],
    [5, null],
    [7, null],
    [7, null],
    [5, null],
    [5, null],
  ] as [number, number | null][]).map(([price, compareAt], index) =>
    piece(`trivets-and-coasters-${index + 1}`, "trivets-and-coasters", price, "Trivets and Coasters", index + 1, compareAt),
  ),
];

export const demoProductIds = ["sel-bowl", "sel-tower", "vase-argile", "bol-ivoire", "objet-ligne", "sculpture-stele"];
