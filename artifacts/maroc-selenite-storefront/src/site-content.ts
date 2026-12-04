export type Locale = "fr" | "en" | "ar";

export const shopPhone = "+212 6648015775";
export const shopEmails = ["contact@marocselenite.com", "marocselenite@gmail.com"];
export const whatsappHref = "https://wa.me/2126648015775";
export const socialLinks = [
  { id: "facebook", label: "Facebook", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
  { id: "email", label: "Email", href: "mailto:contact@marocselenite.com" },
];
export const shopAddress = ["Dr Soukane, Old Hassoune, Benssassi", "40000 Marrakech, Morocco"];
export const shopMapQuery = "Dr Soukane Old Hassoune Benssassi, 40000 Marrakech, Morocco";
export function mapFromQuery(query: string) {
  const encoded = encodeURIComponent(query);
  return {
    embed: `https://maps.google.com/maps?q=${encoded}&z=16&output=embed`,
    link: `https://www.google.com/maps/search/?api=1&query=${encoded}`,
  };
}
export const shopMapEmbed = mapFromQuery(shopMapQuery).embed;
export const shopMapLink = mapFromQuery(shopMapQuery).link;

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
    "Maroc Selenite a commencé au Maroc en 2020. Nous taillons et polissons la sélénite à la main, une pierre pâle choisie pour la lumière qui la traverse. L’atelier est bâti autour de cette matière et des artisans qui la façonnent.",
    "Maroc Selenite started in Morocco in 2020. We cut and polish selenite by hand, the pale stone chosen for the light that passes through it. The workshop is built around that material and the artisans who shape it.",
    "بدأت ماروك سيلينيت في المغرب عام 2020. نقطع السيلينيت ونصقله يدوياً، حجراً فاتحاً نختاره للضوء الذي يمر عبره. تقوم الورشة على هذه المادة وعلى الحرفيين الذين يشكّلونها.",
  ),
  block(
    "Les pièces vont des bougeoirs et des bols aux petits objets pour le bureau et la table. La taille traditionnelle côtoie des formes simples, pour que chaque objet reste clair, calme, et prêt à vivre avec vous.",
    "The pieces run from candle holders and bowls to small objects for the desk and the table. Traditional cuts sit beside simple forms, so each object stays clear, calm, and ready to live with.",
    "تمتد القطع من حوامل الشموع والأوعية إلى أشياء صغيرة للمكتب والمائدة. يجاور القطع التقليدي أشكالاً بسيطة، فتبقى كل قطعة صافية وهادئة وجاهزة للعيش معها.",
  ),
  block(
    "Chaque pièce garde la main qui l’a faite. Parcourez les collections et envoyez une demande pour celles que vous voulez chez vous.",
    "Each piece keeps the hand that made it. Look through the collections and send a request for the ones you want at home.",
    "تحتفظ كل قطعة بأثر اليد التي صنعتها. تجوّل في المجموعات وأرسل طلباً للقطع التي تريدها في بيتك.",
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

const legal = (frHeading: string, enHeading: string, arHeading: string, frBody: string, enBody: string, arBody: string) => ({
  heading: block(frHeading, enHeading, arHeading),
  body: block(frBody, enBody, arBody),
});

export const privacyTitle = block(
  "Politique de confidentialité de Maroc Selenite",
  "Privacy Policy of Maroc Selenite",
  "سياسة الخصوصية لماروك سيلينيت",
);
export const privacySections = [
  legal(
    "Introduction",
    "Introduction",
    "مقدمة",
    "Cette politique de confidentialité explique comment Maroc Selenite collecte, utilise et protège vos informations personnelles.",
    "This Privacy Policy explains how Maroc Selenite collects, uses, and protects your personal information.",
    "توضح سياسة الخصوصية هذه كيف تجمع ماروك سيلينيت معلوماتك الشخصية وتستخدمها وتحميها.",
  ),
  legal(
    "Collecte des informations",
    "Information Collection",
    "جمع المعلومات",
    "Nous collectons des informations lorsque vous visitez notre site, passez une commande, vous inscrivez à notre lettre d’information ou nous contactez. Cela peut comprendre votre nom, votre adresse e-mail, votre adresse postale, votre numéro de téléphone et vos informations de paiement.",
    "We collect information when you visit our site, place an order, subscribe to our newsletter, or contact us. This may include your name, email address, mailing address, phone number, and payment information.",
    "نجمع المعلومات عندما تزور موقعنا أو ترسل طلباً أو تشترك في نشرتنا أو تتصل بنا. قد يشمل ذلك اسمك وبريدك الإلكتروني وعنوانك البريدي ورقم هاتفك ومعلومات الدفع.",
  ),
  legal(
    "Utilisation des informations",
    "Use of Information",
    "استخدام المعلومات",
    "Les informations que nous collectons peuvent servir à personnaliser votre expérience, à améliorer notre site, à améliorer le service client, à traiter les transactions, à envoyer des e-mails périodiques ou à répondre aux demandes.",
    "The information we collect may be used to personalize your experience, improve our website, improve customer service, process transactions, send periodic emails, or respond to inquiries.",
    "قد تُستخدم المعلومات التي نجمعها لتخصيص تجربتك، وتحسين موقعنا، وتحسين خدمة الزبائن، ومعالجة العمليات، وإرسال رسائل دورية، أو الرد على الاستفسارات.",
  ),
  legal(
    "Protection des données",
    "Data Protection",
    "حماية البيانات",
    "Nous mettons en place plusieurs mesures de sécurité pour préserver la sécurité de vos informations personnelles.",
    "We implement a variety of security measures to maintain the safety of your personal information.",
    "نطبّق مجموعة من إجراءات الأمان للحفاظ على سلامة معلوماتك الشخصية.",
  ),
  legal(
    "Cookies",
    "Cookies",
    "ملفات تعريف الارتباط",
    "Notre site peut utiliser des « cookies » pour améliorer l’expérience. Vous pouvez choisir de les accepter ou de les refuser.",
    "Our website may use “cookies” to enhance user experience. You can choose to accept or decline cookies.",
    "قد يستخدم موقعنا «ملفات تعريف الارتباط» لتحسين التجربة. يمكنك اختيار قبولها أو رفضها.",
  ),
  legal(
    "Communication à des tiers",
    "Third-Party Disclosure",
    "الإفصاح لأطراف ثالثة",
    "Nous ne vendons pas, n’échangeons pas et ne transférons pas vos informations personnelles identifiables à des tiers, sauf à des tiers de confiance qui nous aident à exploiter notre site, à mener notre activité ou à vous servir, à condition que ces tiers s’engagent à garder ces informations confidentielles.",
    "We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except for trusted third parties who assist us in operating our website, conducting our business, or serving you, so long as those parties agree to keep this information confidential.",
    "لا نبيع معلوماتك الشخصية ولا نتاجر بها ولا ننقلها إلى أطراف خارجية، إلا لأطراف موثوقة تساعدنا في تشغيل موقعنا أو إدارة عملنا أو خدمتك، بشرط أن تتعهد تلك الأطراف بالحفاظ على سرية هذه المعلومات.",
  ),
  legal(
    "Consentement",
    "Consent",
    "الموافقة",
    "En utilisant notre site, vous acceptez notre politique de confidentialité.",
    "By using our site, you consent to our privacy policy.",
    "باستخدامك لموقعنا، فإنك توافق على سياسة الخصوصية.",
  ),
  legal(
    "Modifications de la politique de confidentialité",
    "Changes to Privacy Policy",
    "التغييرات على سياسة الخصوصية",
    "Nous nous réservons le droit de mettre à jour cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page.",
    "We reserve the right to update this privacy policy at any time. Changes will be posted on this page.",
    "نحتفظ بالحق في تحديث سياسة الخصوصية هذه في أي وقت. تُنشر التغييرات على هذه الصفحة.",
  ),
  legal(
    "Coordonnées",
    "Contact Information",
    "معلومات الاتصال",
    "Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter à l’aide des informations fournies sur notre site.",
    "If there are any questions regarding this privacy policy, you may contact us using the information provided on our website.",
    "إذا كانت لديك أسئلة حول سياسة الخصوصية هذه، يمكنك الاتصال بنا باستخدام المعلومات الواردة في موقعنا.",
  ),
];

export const termsTitle = block(
  "Conditions générales de Maroc Selenite",
  "Terms & Conditions of Maroc Selenite",
  "الشروط والأحكام لماروك سيلينيت",
);
export const termsSections = [
  legal(
    "Introduction",
    "Introduction",
    "مقدمة",
    "Bienvenue chez Maroc Selenite. Ces conditions générales régissent l’utilisation de notre site et l’achat de produits.",
    "Welcome to Maroc Selenite. These Terms & Conditions govern your use of our website and purchase of products.",
    "مرحباً بك في ماروك سيلينيت. تحكم هذه الشروط والأحكام استخدامك لموقعنا وشراء المنتجات.",
  ),
  legal(
    "Descriptions des produits",
    "Product Descriptions",
    "وصف المنتجات",
    "Nous visons l’exactitude dans nos descriptions de produits. Nous ne pouvons toutefois pas garantir que toutes les descriptions sont parfaitement exactes, complètes ou exemptes d’erreurs.",
    "We strive for accuracy in our product descriptions, however, we cannot guarantee that all descriptions are completely accurate, complete, or error-free.",
    "نحرص على دقة وصف المنتجات، غير أننا لا نضمن أن تكون كل الأوصاف دقيقة تماماً أو كاملة أو خالية من الأخطاء.",
  ),
  legal(
    "Prix et paiement",
    "Pricing and Payment",
    "الأسعار والدفع",
    "Les prix de nos produits peuvent changer sans préavis. Nous acceptons les modes de paiement indiqués sur notre site.",
    "Prices for our products are subject to change without notice. We accept various forms of payment as listed on our site.",
    "أسعار منتجاتنا قابلة للتغيير دون إشعار. نقبل وسائل الدفع المذكورة في موقعنا.",
  ),
  legal(
    "Expédition et livraison",
    "Shipping and Delivery",
    "الشحن والتوصيل",
    "Les délais de livraison peuvent varier selon votre lieu. Nous ne sommes pas responsables des retards causés par les transporteurs.",
    "Shipping times may vary depending on your location. We are not responsible for any delays caused by shipping carriers.",
    "قد تختلف مدة التوصيل حسب مكانك. لسنا مسؤولين عن أي تأخير تسببه شركات النقل.",
  ),
  legal(
    "Retours et échanges",
    "Returns and Exchanges",
    "الإرجاع والاستبدال",
    "Nous proposons une politique de retour ou d’échange de [durée précise] pour les produits non utilisés et non endommagés.",
    "We offer a [specific time period] return/exchange policy for unused and undamaged products.",
    "نقدّم سياسة إرجاع أو استبدال لمدة [مدة محددة] للمنتجات غير المستخدمة وغير المتضررة.",
  ),
  legal(
    "Conduite des utilisateurs",
    "User Conduct",
    "سلوك المستخدم",
    "Les utilisateurs doivent utiliser notre site de manière licite. Toute activité frauduleuse ou inappropriée peut entraîner la fermeture de votre compte.",
    "Users are expected to use our website in a lawful manner. Any fraudulent or inappropriate activity may result in termination of your account.",
    "يُتوقع من المستخدمين استخدام موقعنا بطريقة مشروعة. أي نشاط احتيالي أو غير لائق قد يؤدي إلى إنهاء حسابك.",
  ),
  legal(
    "Propriété intellectuelle",
    "Intellectual Property",
    "الملكية الفكرية",
    "Tout le contenu de notre site, y compris les images, les dessins et les textes, est notre propriété et est protégé par les lois sur la propriété intellectuelle.",
    "All content on our website, including images, designs, and text, is our property and protected by intellectual property laws.",
    "كل المحتوى على موقعنا، بما في ذلك الصور والتصاميم والنصوص، ملك لنا ومحمي بقوانين الملكية الفكرية.",
  ),
  legal(
    "Limitation de responsabilité",
    "Limitation of Liability",
    "حدود المسؤولية",
    "Notre responsabilité est limitée dans la mesure maximale permise par la loi. Nous ne sommes pas responsables des dommages indirects résultant de l’utilisation de nos produits ou de notre site.",
    "Our liability is limited to the maximum extent permitted by law. We are not liable for any indirect damages resulting from your use of our products or website.",
    "تقتصر مسؤوليتنا على أقصى حد يسمح به القانون. لسنا مسؤولين عن أي أضرار غير مباشرة ناتجة عن استخدامك لمنتجاتنا أو موقعنا.",
  ),
  legal(
    "Politique de confidentialité",
    "Privacy Policy",
    "سياسة الخصوصية",
    "Notre politique de confidentialité décrit comment nous collectons et utilisons vos informations personnelles.",
    "Our Privacy Policy outlines how we collect and use your personal information.",
    "توضح سياسة الخصوصية كيف نجمع معلوماتك الشخصية ونستخدمها.",
  ),
  legal(
    "Modifications des conditions",
    "Changes to Terms & Conditions",
    "التغييرات على الشروط والأحكام",
    "Nous nous réservons le droit de modifier ces conditions à tout moment. La poursuite de l’utilisation de notre site et de nos services vaut acceptation de ces modifications.",
    "We reserve the right to modify these terms at any time. Continued use of our website and services constitutes acceptance of these changes.",
    "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. يُعد الاستمرار في استخدام موقعنا وخدماتنا قبولاً لهذه التغييرات.",
  ),
  legal(
    "Droit applicable",
    "Governing Law",
    "القانون الواجب التطبيق",
    "Ces conditions sont régies par [la loi du pays], sans égard à ses règles de conflit de lois.",
    "These terms are governed by [Your Country's Law] without regard to its conflict of law provisions.",
    "تخضع هذه الشروط لـ[قانون البلد]، دون اعتبار لأحكام تنازع القوانين.",
  ),
  legal(
    "Coordonnées",
    "Contact Information",
    "معلومات الاتصال",
    "Pour toute question concernant ces conditions, contactez-nous à [coordonnées].",
    "For any questions regarding these terms, please contact us at [Contact Information].",
    "لأي أسئلة حول هذه الشروط، يرجى الاتصال بنا على [معلومات الاتصال].",
  ),
];

export const faqItems: Record<Locale, [string, string][]> = {
  fr: [
    ["Comment passer une commande ?", "Choisissez vos pièces et envoyez une demande avec votre nom, votre e-mail, votre téléphone, votre ville et une note. Aucun paiement n’est pris en ligne. La boutique reçoit la demande et vous recontacte."],
    ["Dans quelle monnaie sont les prix ?", "Les prix affichés sont ceux du site d’origine, en dollars américains."],
    ["Livrez-vous ?", "La boutique annonce une livraison rapide. Les délais varient selon le lieu. La boutique n’est pas responsable des retards du transporteur."],
    ["Puis-je retourner une pièce ?", "La boutique annonce un retour gratuit pour les pièces non utilisées et non endommagées. La durée exacte n’est pas précisée dans les conditions actuelles."],
    ["Comment joindre la boutique ?", "Par téléphone au +212 6648015775, par e-mail à contact@marocselenite.com ou marocselenite@gmail.com, par WhatsApp, ou avec le formulaire de contact."],
  ],
  en: [
    ["How do I place an order?", "Choose your pieces and send a request with your name, email, phone, city and a note. No payment is taken online. The shop receives the request and contacts you."],
    ["Which currency are the prices in?", "The prices shown are the original shop prices, in US dollars."],
    ["Do you deliver?", "The shop states fast delivery. Shipping times vary by location. The shop is not responsible for delays caused by the carrier."],
    ["Can I return a piece?", "The shop states free returns for unused and undamaged pieces. The exact period is not specified in the current terms."],
    ["How do I reach the shop?", "By phone at +212 6648015775, by email at contact@marocselenite.com or marocselenite@gmail.com, by WhatsApp, or with the contact form."],
  ],
  ar: [
    ["كيف أرسل طلباً؟", "اختر القطع وأرسل طلباً باسمك وبريدك وهاتفك ومدينتك وملاحظة. لا يُؤخذ أي دفع عبر الموقع. يستلم المتجر الطلب ويتواصل معك."],
    ["بأي عملة الأسعار؟", "الأسعار المعروضة هي أسعار الموقع الأصلي، بالدولار الأمريكي."],
    ["هل توفّرون التوصيل؟", "يعلن المتجر عن توصيل سريع. تختلف المدة حسب المكان. المتجر غير مسؤول عن تأخير شركة النقل."],
    ["هل يمكن إرجاع قطعة؟", "يعلن المتجر عن إرجاع مجاني للقطع غير المستخدمة وغير المتضررة. المدة المحددة غير مذكورة في الشروط الحالية."],
    ["كيف أتواصل مع المتجر؟", "بالهاتف +212 6648015775، أو بالبريد contact@marocselenite.com و marocselenite@gmail.com، أو عبر واتساب، أو بنموذج الاتصال."],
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
      "Pour une question, écrivez à contact@marocselenite.com ou marocselenite@gmail.com, appelez le +212 6648015775, ou utilisez la page Contact.",
      "For a question, write to contact@marocselenite.com or marocselenite@gmail.com, call +212 6648015775, or use the Contact page.",
      "لسؤال، راسل contact@marocselenite.com أو marocselenite@gmail.com، أو اتصل على +212 6648015775، أو استخدم صفحة الاتصال.",
    ),
  },
};
