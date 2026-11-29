export type Locale = "fr" | "en" | "ar";

export const shopPhone = "+212711631719";
export const shopEmails = ["contact@marocselenite.com", "marocselenite@gmail.com"];
export const whatsappHref = "https://wa.me/212711631719";
export const socialLinks = [
  { id: "facebook", label: "Facebook", href: "" },
  { id: "x", label: "X", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
];
export const shopAddress = ["Dr Soukane, Old Hassoune, Benssassi", "40000 Marrakech, Morocco"];
export const shopMapQuery = "Dr Soukane Old Hassoune Benssassi, 40000 Marrakech, Morocco";
export const shopMapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(shopMapQuery)}&z=16&output=embed`;
export const shopMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopMapQuery)}`;

type Block = Record<Locale, string>;
const block = (fr: string, en: string, ar: string): Block => ({ fr, en, ar });

export const defaultHeroTitle = block("Bougeoirs", "Candle Holders", "حوامل الشموع");
export const defaultHeroImage = "/selenite-lifestyle-hero.png";
export const defaultHeroHref = "/collections/candle-holders";

export const promises: { title: Block; text: Block }[] = [
  {
    title: block("Livraison rapide", "Fast Delivery", "توصيل سريع"),
    text: block(
      "Chez Maroc Selenite, une livraison rapide et fiable apporte la beauté du Maroc jusqu’à vous.",
      "At Maroc Selenite, swift and reliable delivery brings the beauty of Morocco to you, faster.",
      "في ماروك سيلينيت، يوصل التوصيل السريع والموثوق جمال المغرب إليك.",
    ),
  },
  {
    title: block("Meilleure qualité", "Best Quality", "أفضل جودة"),
    text: block(
      "Maroc Selenite : une qualité rare, portée par le savoir-faire marocain.",
      "Maroc Selenite: Where unparalleled quality meets Moroccan craftsmanship.",
      "ماروك سيلينيت: حيث تلتقي الجودة النادرة بالحرفة المغربية.",
    ),
  },
  {
    title: block("Retour gratuit", "Free Return", "إرجاع مجاني"),
    text: block(
      "Chez Maroc Selenite, votre satisfaction passe avant tout. Les retours sont gratuits.",
      "At Maroc Selenite, your satisfaction is paramount. Enjoy hassle-free returns on all our products.",
      "في ماروك سيلينيت، رضاك يأتي أولاً. الإرجاع مجاني على كل القطع.",
    ),
  },
];

export const aboutParagraphs: Block[] = [
  block(
    "Chez Maroc Selenite, nous sommes plus qu’une marque : nous gardons un héritage marocain riche, lié au mystère de la sélénite. Fondée en 2020, notre route a commencé avec l’envie de montrer l’élégance paisible de la sélénite, une pierre connue pour sa clarté et son calme. Au Maroc, notre marque rend hommage à l’attrait intemporel de la sélénite et au savoir-faire des artisans marocains.",
    "At Maroc Selenite, we are more than just a brand; we are the custodians of a rich Moroccan legacy, intertwined with the mystique of selenite. Founded in 2020, our journey began with a vision to showcase the serene elegance of selenite, a gemstone known for its translucent beauty and calming properties. Nestled in the heart of Morocco, our brand is a tribute to both the timeless allure of selenite and the unparalleled skill of Moroccan artisans.",
    "في ماروك سيلينيت نحن أكثر من علامة: نحفظ إرثاً مغربياً عريقاً مرتبطاً بغموض السيلينيت. تأسسنا في 2020 لنُظهر أناقة السيلينيت الهادئة، حجر يُعرف بصفائه وسكينته. من قلب المغرب، تحيي علامتنا جاذبية السيلينيت ومهارة الحرفيين المغاربة.",
  ),
  block(
    "Notre collection va des accessoires en sélénite aux pièces artisanales les plus fines. Chaque pièce témoigne du geste précis et de l’héritage dont le Maroc est fier. Nous mêlons les techniques traditionnelles aux formes d’aujourd’hui, pour que chaque objet soit une œuvre et un fragment d’âme marocaine.",
    "Our collection ranges from stunning selenite accessories to exquisite artisanal crafts, each piece a testament to the meticulous craftsmanship and cultural heritage that Morocco is celebrated for. We pride ourselves on blending traditional techniques with contemporary designs, ensuring every item is not only a work of art but also imbued with a piece of Moroccan soul.",
    "تمتد مجموعتنا من إكسسوارات السيلينيت إلى القطع الحرفية الدقيقة. كل قطعة شهادة على المهارة والإرث الذي يشتهر به المغرب. نمزج التقنيات التقليدية بالتصاميم المعاصرة، فتحمل كل قطعة فناً وشيئاً من الروح المغربية.",
  ),
  block(
    "Maroc Selenite est aussi un conteur. Chaque création porte une histoire d’héritage, d’art et de nature. Nous vous invitons à découvrir notre monde, où chaque pièce de sélénite est un éclat de tranquillité et un reflet de l’art marocain.",
    "Maroc Selenite is more than a purveyor of fine goods; we are storytellers. Each creation carries within it a story of heritage, art, and the transformative power of nature. We invite you to explore our world, where every selenite piece is a beacon of tranquillity and a reflection of Moroccan artistry.",
    "ماروك سيلينيت يروي الحكايات أيضاً. كل قطعة تحمل قصة إرث وفن وطبيعة. ندعوك إلى عالمنا، حيث كل قطعة سيلينيت سكينة وانعكاس للحرفة المغربية.",
  ),
];

export const qualityTitle = block(
  "Découvrir la qualité d’exception de Maroc Selenite.",
  "Discover the Exceptional Quality of Maroc Selenite.",
  "اكتشف الجودة الاستثنائية لماروك سيلينيت.",
);
export const qualityText = block(
  "Chez Maroc Selenite, chaque pièce raconte un savoir-faire et une qualité rares. La sélénite, choisie pour sa clarté naturelle et son calme, est transformée par des artisans marocains en accessoires et en objets de décoration. Cette exigence se lit dans chaque détail, du dessin jusqu’au poli. Nous vous invitons à découvrir la différence Maroc Selenite, là où l’élégance de la nature rencontre l’excellence du geste.",
  "At Maroc Selenite, each piece tells a story of unparalleled craftsmanship and quality. Meticulously selected selenite, renowned for its natural clarity and calm, is transformed by skilled Moroccan artisans into exquisite accessories and decor. Our dedication to quality is evident in every detail, from the intricate designs to the polished finish. We invite you to discover the Maroc Selenite difference, where the elegance of nature meets the excellence of craftsmanship.",
  "في ماروك سيلينيت، كل قطعة تحكي مهارة وجودة نادرتين. يختار الحرفيون المغاربة السيلينيت لصفائه وهدوئه ويحوّلونه إلى إكسسوارات وقطع للديكور. يظهر هذا الالتزام في كل تفصيل، من الرسم إلى الصقل. ندعوك لاكتشاف الفرق، حيث تلتقي أناقة الطبيعة بإتقان اليد.",
);

export const categoryDescriptions: Record<string, Block> = {
  "bowls-and-trays": block(
    "Bols et plateaux en sélénite pour la table, chaque pièce taillée et polie à la main.",
    "Selenite bowls and trays for the table, each piece cut and polished by hand.",
    "أوعية وصوانٍ من السيلينيت للمائدة، كل قطعة مقطوعة ومصقولة يدوياً.",
  ),
  "candle-holders": block(
    "Bougeoirs en sélénite de plusieurs tailles, faits pour porter une flamme.",
    "Selenite candle holders in many sizes, made to hold a flame.",
    "حوامل شموع من السيلينيت بمقاسات عدة، مصنوعة لحمل الشعلة.",
  ),
  decorative: block(
    "Pièces décoratives en sélénite pour la maison.",
    "Decorative selenite pieces for the home.",
    "قطع زينة من السيلينيت للمنزل.",
  ),
  "fossils-morocco": block(
    "Fossiles du Maroc, conservés comme pièces décoratives.",
    "Fossils from Morocco, kept as decorative pieces.",
    "أحافير من المغرب، تُحفظ كقطع للزينة.",
  ),
  "homemade-creation": block(
    "Pièces en sélénite faites à la main dans l’atelier.",
    "Handmade selenite pieces from the workshop.",
    "قطع سيلينيت مصنوعة يدوياً في الورشة.",
  ),
  "trivets-and-coasters": block(
    "Dessous de plat et sous-verres en sélénite pour la table.",
    "Selenite trivets and coasters for the table.",
    "حوامل أواني وحوامل أكواب من السيلينيت للمائدة.",
  ),
  "book-ends": block(
    "Serre-livres en sélénite, façonnés au Maroc, pour tenir une rangée de livres.",
    "Selenite book ends shaped in Morocco, made to hold a row of books.",
    "مساند كتب من السيلينيت، مشكّلة في المغرب، لتثبيت صف من الكتب.",
  ),
  paperweight: block(
    "Presse-papiers en sélénite pour le bureau.",
    "Selenite paperweights for the desk.",
    "ثقالات ورق من السيلينيت للمكتب.",
  ),
};

export const privacySections = [
  ["Introduction", "This Privacy Policy explains how Maroc Selenite collects, uses, and protects your personal information."],
  ["Information Collection", "We collect information when you visit our site, place an order, subscribe to our newsletter, or contact us. This may include your name, email address, mailing address, phone number, and payment information."],
  ["Use of Information", "The information we collect may be used to personalize your experience, improve our website, improve customer service, process transactions, send periodic emails, or respond to inquiries."],
  ["Data Protection", "We implement a variety of security measures to maintain the safety of your personal information."],
  ["Cookies", "Our website may use “cookies” to enhance user experience. You can choose to accept or decline cookies."],
  ["Third-Party Disclosure", "We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except for trusted third parties who assist us in operating our website, conducting our business, or serving you, so long as those parties agree to keep this information confidential."],
  ["Consent", "By using our site, you consent to our privacy policy."],
  ["Changes to Privacy Policy", "We reserve the right to update this privacy policy at any time. Changes will be posted on this page."],
  ["Contact Information", "If there are any questions regarding this privacy policy, you may contact us using the information provided on our website."],
] as const;

export const termsSections = [
  ["Introduction", "Welcome to Maroc Selenite. These Terms & Conditions govern your use of our website and purchase of products."],
  ["Product Descriptions", "We strive for accuracy in our product descriptions, however, we cannot guarantee that all descriptions are completely accurate, complete, or error-free."],
  ["Pricing and Payment", "Prices for our products are subject to change without notice. We accept various forms of payment as listed on our site."],
  ["Shipping and Delivery", "Shipping times may vary depending on your location. We are not responsible for any delays caused by shipping carriers."],
  ["Returns and Exchanges", "We offer a [specific time period] return/exchange policy for unused and undamaged products."],
  ["User Conduct", "Users are expected to use our website in a lawful manner. Any fraudulent or inappropriate activity may result in termination of your account."],
  ["Intellectual Property", "All content on our website, including images, designs, and text, is our property and protected by intellectual property laws."],
  ["Limitation of Liability", "Our liability is limited to the maximum extent permitted by law. We are not liable for any indirect damages resulting from your use of our products or website."],
  ["Privacy Policy", "Our Privacy Policy outlines how we collect and use your personal information."],
  ["Changes to Terms & Conditions", "We reserve the right to modify these terms at any time. Continued use of our website and services constitutes acceptance of these changes."],
  ["Governing Law", "These terms are governed by [Your Country's Law] without regard to its conflict of law provisions."],
  ["Contact Information", "For any questions regarding these terms, please contact us at [Contact Information]."],
] as const;

export const faqItems: Record<Locale, [string, string][]> = {
  fr: [
    ["Comment passer une commande ?", "Choisissez vos pièces et envoyez une demande avec votre nom, votre e-mail, votre téléphone, votre ville et une note. Aucun paiement n’est pris en ligne. La boutique reçoit la demande et vous recontacte."],
    ["Dans quelle monnaie sont les prix ?", "Les prix affichés sont ceux du site d’origine, en dollars américains."],
    ["Livrez-vous ?", "La boutique annonce une livraison rapide. Les délais varient selon le lieu. La boutique n’est pas responsable des retards du transporteur."],
    ["Puis-je retourner une pièce ?", "La boutique annonce un retour gratuit pour les pièces non utilisées et non endommagées. La durée exacte n’est pas précisée dans les conditions actuelles."],
    ["Comment joindre la boutique ?", "Par téléphone au +212711631719, par e-mail à contact@marocselenite.com ou marocselenite@gmail.com, par WhatsApp, ou avec le formulaire de contact."],
  ],
  en: [
    ["How do I place an order?", "Choose your pieces and send a request with your name, email, phone, city and a note. No payment is taken online. The shop receives the request and contacts you."],
    ["Which currency are the prices in?", "The prices shown are the original shop prices, in US dollars."],
    ["Do you deliver?", "The shop states fast delivery. Shipping times vary by location. The shop is not responsible for delays caused by the carrier."],
    ["Can I return a piece?", "The shop states free returns for unused and undamaged pieces. The exact period is not specified in the current terms."],
    ["How do I reach the shop?", "By phone at +212711631719, by email at contact@marocselenite.com or marocselenite@gmail.com, by WhatsApp, or with the contact form."],
  ],
  ar: [
    ["كيف أرسل طلباً؟", "اختر القطع وأرسل طلباً باسمك وبريدك وهاتفك ومدينتك وملاحظة. لا يُؤخذ أي دفع عبر الموقع. يستلم المتجر الطلب ويتواصل معك."],
    ["بأي عملة الأسعار؟", "الأسعار المعروضة هي أسعار الموقع الأصلي، بالدولار الأمريكي."],
    ["هل توفّرون التوصيل؟", "يعلن المتجر عن توصيل سريع. تختلف المدة حسب المكان. المتجر غير مسؤول عن تأخير شركة النقل."],
    ["هل يمكن إرجاع قطعة؟", "يعلن المتجر عن إرجاع مجاني للقطع غير المستخدمة وغير المتضررة. المدة المحددة غير مذكورة في الشروط الحالية."],
    ["كيف أتواصل مع المتجر؟", "بالهاتف +212711631719، أو بالبريد contact@marocselenite.com و marocselenite@gmail.com، أو عبر واتساب، أو بنموذج الاتصال."],
  ],
};

export const helperPages: Record<"delivery" | "returns" | "cookies" | "service", { title: Block; body: Block }> = {
  delivery: {
    title: block("Informations de livraison", "Delivery Informations", "معلومات التوصيل"),
    body: block(
      "Livraison rapide. Les délais varient selon le lieu. La boutique n’est pas responsable des retards du transporteur.",
      "Fast delivery. Shipping times may vary depending on your location. We are not responsible for any delays caused by shipping carriers.",
      "توصيل سريع. تختلف المدة حسب المكان. المتجر غير مسؤول عن تأخير شركة النقل.",
    ),
  },
  returns: {
    title: block("Retours", "Returns", "الإرجاع"),
    body: block(
      "Retour gratuit. La boutique propose un retour ou un échange pendant [specific time period] pour les pièces non utilisées et non endommagées.",
      "Free return. We offer a [specific time period] return/exchange policy for unused and undamaged products.",
      "إرجاع مجاني. يقدّم المتجر الإرجاع أو الاستبدال خلال [specific time period] للقطع غير المستخدمة وغير المتضررة.",
    ),
  },
  cookies: {
    title: block("Informations sur les cookies", "Cookies Informations", "معلومات ملفات تعريف الارتباط"),
    body: block(
      "Our website may use “cookies” to enhance user experience. You can choose to accept or decline cookies.",
      "Our website may use “cookies” to enhance user experience. You can choose to accept or decline cookies.",
      "Our website may use “cookies” to enhance user experience. You can choose to accept or decline cookies.",
    ),
  },
  service: {
    title: block("Service client", "Customer Services", "خدمة الزبائن"),
    body: block(
      "Pour une question, écrivez à contact@marocselenite.com ou marocselenite@gmail.com, appelez le +212711631719, ou utilisez la page Contact.",
      "For a question, write to contact@marocselenite.com or marocselenite@gmail.com, call +212711631719, or use the Contact page.",
      "لسؤال، راسل contact@marocselenite.com أو marocselenite@gmail.com، أو اتصل على +212711631719، أو استخدم صفحة الاتصال.",
    ),
  },
};
