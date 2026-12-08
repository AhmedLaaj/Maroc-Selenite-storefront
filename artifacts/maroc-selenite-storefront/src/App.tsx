import { createContext, useContext, useEffect, useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { Link, Route, Switch, Router as WouterRouter, useLocation, useParams, useSearch } from 'wouter';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/hooks/use-toast';
import { TooltipProvider } from '@/components/ui/tooltip';
import AdminApp from '@/admin/AdminApp';
import { aboutParagraphs, categoryDescriptions, defaultHeroHref, defaultHeroImage, defaultHeroTitle, faqItems, helperPages, mapFromQuery, privacySections, privacyTitle, promises, qualityText, qualityTitle, shopAddress, shopEmails, shopMapQuery, shopPhone, socialLinks, termsSections, termsTitle, whatsappHref } from '@/site-content';
import '@/index.css';

type Locale = 'fr' | 'en' | 'ar';
type Product = { id: string; slug: string; category: string; price: number; compareAt?: number | null; image: string; tone: string; dimensions?: string; title: Record<Locale,string>; subtitle: Record<Locale,string>; description: Record<Locale,string> };
type CartItem = { id: string; quantity: number };
type StoreContextValue = { locale: Locale; setLocale: (locale: Locale) => void; cart: CartItem[]; add: (id:string, quantity?:number) => void; change: (id:string, delta:number) => void; remove: (id:string) => void; clear: () => void; t: (key:string) => string };
const StoreContext = createContext<StoreContextValue | null>(null);
const localeLabels: Record<Locale,string> = { fr:'FR', en:'EN', ar:'عربي' };
const copy: Record<Locale,Record<string,string>> = {
  fr: {
    notice:'Aperçu de la boutique — contenus, visuels et prix présentés à titre illustratif. Aucun stock ni offre réelle n’est confirmé.', info:'Informations', heroKicker:'MARRAKECH · OBJETS & MATIÈRES', tileMaterial:'MATIÈRES', tileHome:'MAISON', tileTexture:'SCULPTURES', visualStudy:'ÉTUDE VISUELLE',
    home:'Accueil', collections:'Collections', story:'Notre histoire', contact:'Contact', search:'Recherche', cart:'Panier', all:'Tout voir', explore:'Explorer la collection', discover:'Découvrir les pièces', edit:'La matière, en toute simplicité', intro:'Objets de maison et minéraux choisis pour leur présence, leur texture et leur calme.', collectionsKicker:'La collection', collectionTitle:'Des formes qui laissent respirer.', collectionDesc:'Une sélection illustrative à parcourir. Chaque objet présenté ici est un aperçu, et non une confirmation de disponibilité.', pieces:'pièces', sort:'Trier', sortFeatured:'Sélection', sortLow:'Prix croissant', sortHigh:'Prix décroissant', sortAZ:'Nom A–Z', category:'Catégorie', allCategories:'Toutes les catégories', mineral:'Minéraux', homeObjects:'Objets de maison', textile:'Sculptures', add:'Envoyer une demande', preview:'Aperçu uniquement', sample:'Prix indicatif', productNote:'Cette fiche est une présentation de démonstration. La disponibilité, la provenance, les dimensions et les caractéristiques sont à confirmer par la boutique.', cartTitle:'Votre demande', cartEmpty:'Votre panier est encore vide.', cartEmptyHint:'Parcourez les pièces en aperçu pour commencer.', continue:'Continuer la découverte', qty:'Quantité', remove:'Retirer', subtotal:'Sous-total indicatif', shipping:'Livraison', notCalculated:'Non disponible dans cet aperçu', checkout:'Envoyer une demande', checkoutNotice:'Aucun paiement n’est effectué. La boutique reçoit votre demande et vous recontacte.', phone:'Téléphone', city:'Ville', note:'Message', requestSent:'Votre demande a été envoyée. La boutique vous recontactera.', requestError:'La demande n’a pas pu être envoyée. Réessayez dans un instant.', searchTitle:'Chercher une pièce', searchPlaceholder:'Minéraux, objets, matières…', searchResults:'résultats en aperçu', noResults:'Aucune pièce ne correspond à cette recherche.', searchTip:'Essayez « sélénite », « maison » ou « sculpture ».', ourStory:'Une maison de curiosités', storyLead:'Maroc Sélénite imagine une maison ouverte aux matières, aux gestes et aux objets qui invitent à ralentir.', storyText:'Née d’un regard tourné vers Marrakech, cette boutique en devenir rassemble des idées pour habiter les espaces avec plus de douceur. Les pièces présentées sur ce site sont des visuels de démonstration : elles ne décrivent pas une collection confirmée.', storySub:'Un projet en préparation', storyDetail:'Notre sélection, nos informations de provenance et nos services seront précisés par la boutique avant toute mise en vente. Cette expérience donne à voir une direction créative, pas une offre commerciale.', visit:'Écrire à la boutique', contactTitle:'Parlons ensemble', contactLead:'Pour une demande, une question ou une collaboration, les coordonnées officielles seront ajoutées ici par la boutique.', contactPlaceholder:'Coordonnées à renseigner par le propriétaire de la boutique.', name:'Nom', email:'E-mail', message:'Message', send:'Envoyer', formNoSend:'Aucun message n’a été envoyé. Les formulaires de contact ne sont pas encore connectés.', contactSent:'Votre message a été envoyé. La boutique vous répondra.', contactError:'Le message n’a pas pu être envoyé. Réessayez.', faqTitle:'Questions fréquentes', faqLead:'Les informations opérationnelles seront publiées par la boutique dès qu’elles seront confirmées.', shippingTitle:'Livraison & retours', privacyTitle:'Confidentialité', termsTitle:'Conditions d’utilisation', wholesaleTitle:'Pour les professionnels', wholesaleLead:'Vous êtes architecte, décorateur ou concept-store ? L’espace professionnel est en préparation.', placeholderTitle:'Informations à confirmer', placeholderCopy:'Cette rubrique est en préparation. Les informations et conditions réelles seront renseignées par le propriétaire de la boutique. Aucun engagement de livraison, de paiement, de retour ou de service n’est communiqué dans cet aperçu.', newsletter:'Des nouvelles, à votre rythme.', newsletterText:'La lettre de la boutique sera bientôt disponible.', subscribe:'S’inscrire', emailPlaceholder:'Votre adresse e-mail', footerLine:'Objets et matières, depuis Marrakech.', footerLegal:'Aperçu de démonstration — aucune vente en ligne.', language:'Langue', empty:'Rien à afficher pour le moment.', sortLabel:'Ordre d’affichage', homeMinerals:'Minéraux & matières', homeObjectsTitle:'Objets de maison', homeTextiles:'Formes sculptées', homeEditorial:'Une invitation à regarder autrement', homeEditorialText:'Textures naturelles, lignes sobres, lumière changeante. Une proposition éditoriale autour de la maison et des matières — conçue comme un premier regard.', noticeTiny:'Visuels générés à titre illustratif. Les pièces ne représentent pas un stock réel.', categorySelenite:'Sélénite', categoryVessels:'Vases & coupes', categoryObjects:'Objets décoratifs', categoryTextiles:'Sculptures', demoPrice:'Total', clickSearch:'Lancer la recherche', notFound:'Cette page n’existe pas', notFoundHint:'Le lien ne correspond à aucune page de la boutique.', backHome:'Retour à l’accueil'
  },
  en: {
    notice:'Store preview — content, imagery and prices are illustrative. No stock or real offer is confirmed.', info:'Information', heroKicker:'MARRAKECH · OBJECTS & MATERIALS', tileMaterial:'MATERIALS', tileHome:'HOME', tileTexture:'SCULPTURE', visualStudy:'VISUAL STUDY',
    home:'Home', collections:'Collections', story:'Our story', contact:'Contact', search:'Search', cart:'Bag', all:'View all', explore:'Explore the collection', discover:'Discover the pieces', edit:'Material, considered simply', intro:'Home objects and minerals selected for their presence, texture and quiet.', collectionsKicker:'The collection', collectionTitle:'Forms that leave room to breathe.', collectionDesc:'An illustrative selection to explore. Every object shown here is a preview, not a confirmation of availability.', pieces:'pieces', sort:'Sort', sortFeatured:'Featured', sortLow:'Price: low to high', sortHigh:'Price: high to low', sortAZ:'Name A–Z', category:'Category', allCategories:'All categories', mineral:'Minerals', homeObjects:'Home objects', textile:'Sculptures', add:'Send a request', preview:'Preview only', sample:'Sample price', productNote:'This product page is for demonstration. Availability, provenance, dimensions and attributes must be confirmed by the shop.', cartTitle:'Your order request', cartEmpty:'Your bag is still empty.', cartEmptyHint:'Explore the preview pieces to begin.', continue:'Continue exploring', qty:'Quantity', remove:'Remove', subtotal:'Indicative subtotal', shipping:'Shipping', notCalculated:'Not available in this preview', checkout:'Send an order request', checkoutNotice:'No payment is taken. The shop receives your request and contacts you.', phone:'Phone', city:'City', note:'Note', requestSent:'Your request was sent. The shop will contact you.', requestError:'The request could not be sent. Please try again.', searchTitle:'Find a piece', searchPlaceholder:'Minerals, objects, materials…', searchResults:'preview results', noResults:'No pieces match this search.', searchTip:'Try “selenite”, “home” or “sculpture”.', ourStory:'A house of curiosities', storyLead:'Maroc Sélénite imagines a home open to materials, gestures and objects that invite a slower pace.', storyText:'With a gaze turned toward Marrakech, this future boutique brings together ideas for living with a little more softness. The pieces shown on this site are demonstration visuals: they do not describe a confirmed collection.', storySub:'A project in the making', storyDetail:'Our selection, provenance information and services will be specified by the shop before anything is offered for sale. This experience shares a creative direction, not a commercial offer.', visit:'Write to the shop', contactTitle:'Let’s talk', contactLead:'For an enquiry, a question or a collaboration, official contact details will be added here by the shop.', contactPlaceholder:'Contact details to be supplied by the shop owner.', name:'Name', email:'Email', message:'Message', send:'Send', formNoSend:'No message was sent. Contact forms are not connected yet.', contactSent:'Your message has been sent. The shop will reply.', contactError:'The message could not be sent. Please try again.', faqTitle:'Frequently asked questions', faqLead:'Operational information will be published by the shop once confirmed.', shippingTitle:'Shipping & returns', privacyTitle:'Privacy', termsTitle:'Terms of use', wholesaleTitle:'For professionals', wholesaleLead:'Are you an architect, interior designer or concept store? Our trade area is in preparation.', placeholderTitle:'Details to be confirmed', placeholderCopy:'This section is being prepared. Real information and terms will be supplied by the shop owner. No shipping, payment, returns or service commitments are stated in this preview.', newsletter:'Notes from the shop, in time.', newsletterText:'The shop letter will be available soon.', subscribe:'Sign up', emailPlaceholder:'Your email address', footerLine:'Objects and materials, from Marrakech.', footerLegal:'Demonstration preview — online sales are not available.', language:'Language', empty:'Nothing to show just yet.', sortLabel:'Display order', homeMinerals:'Minerals & materials', homeObjectsTitle:'Objects for home', homeTextiles:'Sculptural forms', homeEditorial:'An invitation to look again', homeEditorialText:'Natural textures, unhurried lines, shifting light. An editorial thought about home and material — offered as a first glimpse.', noticeTiny:'Images are generated illustrations. The pieces do not represent real stock.', categorySelenite:'Selenite', categoryVessels:'Vessels & bowls', categoryObjects:'Decorative objects', categoryTextiles:'Sculptures', demoPrice:'Total', clickSearch:'Search', notFound:'This page does not exist', notFoundHint:'This link does not match a page in the shop.', backHome:'Back to the shop'
  },
  ar: {
    notice:'معاينة المتجر — المحتوى والصور والأسعار توضيحية. لا يوجد مخزون أو عرض حقيقي مؤكد.', info:'معلومات', heroKicker:'مراكش · أغراض ومواد', tileMaterial:'مواد', tileHome:'المنزل', tileTexture:'منحوتات', visualStudy:'دراسة بصرية',
    home:'الرئيسية', collections:'المجموعات', story:'قصتنا', contact:'اتصل بنا', search:'بحث', cart:'الحقيبة', all:'عرض الكل', explore:'استكشف المجموعة', discover:'اكتشف القطع', edit:'المادة ببساطة مدروسة', intro:'قطع منزلية ومعادن مختارة لحضورها وملمسها وهدوئها.', collectionsKicker:'المجموعة', collectionTitle:'أشكال تترك مجالاً للتنفس.', collectionDesc:'مجموعة توضيحية للاستكشاف. كل قطعة معروضة هنا معاينة وليست تأكيداً للتوفر.', pieces:'قطع', sort:'ترتيب', sortFeatured:'مختارة', sortLow:'السعر: من الأقل', sortHigh:'السعر: من الأعلى', sortAZ:'الاسم أ–ي', category:'الفئة', allCategories:'كل الفئات', mineral:'معادن', homeObjects:'أغراض منزلية', textile:'منحوتات', add:'إرسال طلب', preview:'للمعاينة فقط', sample:'سعر افتراضي', productNote:'صفحة المنتج هذه للعرض التوضيحي. يجب تأكيد التوفر والمنشأ والأبعاد والخصائص من المتجر.', cartTitle:'طلبك', cartEmpty:'حقيبتك فارغة حالياً.', cartEmptyHint:'استكشف القطع المعروضة للبدء.', continue:'تابع الاستكشاف', qty:'الكمية', remove:'إزالة', subtotal:'المجموع التقريبي', shipping:'الشحن', notCalculated:'غير متاح في هذه المعاينة', checkout:'إرسال طلب', checkoutNotice:'لا يتم أي دفع. يستلم المتجر طلبك ويتواصل معك.', phone:'الهاتف', city:'المدينة', note:'ملاحظة', requestSent:'أُرسل طلبك. سيتواصل المتجر معك.', requestError:'تعذر إرسال الطلب. أعد المحاولة بعد قليل.', searchTitle:'ابحث عن قطعة', searchPlaceholder:'معادن، أغراض، مواد…', searchResults:'نتائج للمعاينة', noResults:'لا توجد قطع تطابق هذا البحث.', searchTip:'جرّب «سيلينيت» أو «منزل» أو «منحوتات».', ourStory:'دار من الفضول', storyLead:'يتخيل ماروك سيلينيت منزلاً منفتحاً على المواد واللمسات والأغراض التي تدعو إلى التمهل.', storyText:'من منظور يتجه نحو مراكش، يجمع هذا المتجر المرتقب أفكاراً للسكن بمزيد من الهدوء. القطع المعروضة هنا صور توضيحية ولا تصف مجموعة مؤكدة.', storySub:'مشروع قيد التحضير', storyDetail:'سيحدد المتجر اختياراته ومعلومات المنشأ والخدمات قبل عرض أي شيء للبيع. تقدم هذه التجربة اتجاهاً إبداعياً لا عرضاً تجارياً.', visit:'راسل المتجر', contactTitle:'لنتحدث', contactLead:'ستُضاف بيانات التواصل الرسمية هنا من قبل المتجر للاستفسارات والأسئلة والتعاون.', contactPlaceholder:'بيانات التواصل يضيفها مالك المتجر.', name:'الاسم', email:'البريد الإلكتروني', message:'الرسالة', send:'إرسال', formNoSend:'لم تُرسل أي رسالة. نموذج التواصل غير متصل حالياً.', contactSent:'تم إرسال رسالتك. سيرد المتجر عليك.', contactError:'تعذر إرسال الرسالة. أعد المحاولة.', faqTitle:'الأسئلة الشائعة', faqLead:'سينشر المتجر المعلومات التشغيلية بعد تأكيدها.', shippingTitle:'الشحن والإرجاع', privacyTitle:'الخصوصية', termsTitle:'شروط الاستخدام', wholesaleTitle:'للمهنيين', wholesaleLead:'هل أنت مهندس معماري أو مصمم داخلي أو متجر متخصص؟ قسم المهنيين قيد الإعداد.', placeholderTitle:'معلومات بانتظار التأكيد', placeholderCopy:'يجري إعداد هذا القسم. سيضيف مالك المتجر المعلومات والشروط الحقيقية. لا تتضمن هذه المعاينة وعوداً بالشحن أو الدفع أو الإرجاع أو الخدمة.', newsletter:'ملاحظات من المتجر، حين يحين وقتها.', newsletterText:'ستتوفر رسالة المتجر قريباً.', subscribe:'التسجيل', emailPlaceholder:'بريدك الإلكتروني', footerLine:'أغراض ومواد من مراكش.', footerLegal:'معاينة توضيحية — البيع عبر الإنترنت غير متاح.', language:'اللغة', empty:'لا شيء للعرض حالياً.', sortLabel:'طريقة العرض', homeMinerals:'معادن ومواد', homeObjectsTitle:'أغراض للمنزل', homeTextiles:'أشكال منحوتة', homeEditorial:'دعوة إلى النظر من جديد', homeEditorialText:'ملامس طبيعية وخطوط هادئة وضوء متغير. تصور تحريري للمنزل والمواد — لمحة أولى فحسب.', noticeTiny:'صور مولّدة لأغراض توضيحية. القطع لا تمثل مخزوناً حقيقياً.', categorySelenite:'سيلينيت', categoryVessels:'أوانٍ وأوعية', categoryObjects:'أغراض للزينة', categoryTextiles:'منحوتات', demoPrice:'المجموع', clickSearch:'بحث', notFound:'هذه الصفحة غير موجودة', notFoundHint:'هذا الرابط لا يطابق أي صفحة في المتجر.', backHome:'العودة إلى المتجر'
  }
};

const demoProducts: Product[] = [
  { id:'sel-bowl', slug:'coupe-selenite', category:'selenite', price:680, compareAt:null, image:'/selenite-bowl.png', tone:'mineral', title:{fr:'Coupe sélénite',en:'Selenite bowl',ar:'وعاء سيلينيت'}, subtitle:{fr:'Minéral · pièce de démonstration',en:'Mineral · demonstration piece',ar:'معدن · قطعة توضيحية'}, description:{fr:'Une forme douce imaginée autour de la translucidité et des strates minérales.',en:'A quiet form imagined around translucency and mineral striations.',ar:'شكل هادئ مستوحى من الشفافية والطبقات المعدنية.'} },
  { id:'sel-tower', slug:'forme-minerale', category:'selenite', price:420, image:'/atelier-hero.png', tone:'sand', title:{fr:'Forme minérale',en:'Mineral form',ar:'تشكيل معدني'}, subtitle:{fr:'Minéral · étude visuelle',en:'Mineral · visual study',ar:'معدن · دراسة بصرية'}, description:{fr:'Une silhouette sculpturale qui capte la lumière, présentée comme une étude de matière.',en:'A sculptural silhouette that catches the light, shown as a material study.',ar:'هيئة نحتية تلتقط الضوء، معروضة كدراسة للمواد.'} },
  { id:'vase-argile', slug:'vase-argile', category:'vessels', price:560, image:'/atelier-hero.png', tone:'clay', title:{fr:'Vase aux lignes libres',en:'Vase, free lines',ar:'مزهرية بخطوط حرة'}, subtitle:{fr:'Objet de maison · illustration',en:'Home object · illustration',ar:'غرض منزلي · رسم توضيحي'}, description:{fr:'Un volume aux contours simples, imaginé dans une palette pierre et ivoire.',en:'A simple outlined volume, imagined in a palette of stone and ivory.',ar:'حجم بخطوط بسيطة، متخيّل بألوان الحجر والعاج.'} },
  { id:'bol-ivoire', slug:'bol-ivoire', category:'vessels', price:390, image:'/selenite-bowl.png', tone:'ivory', title:{fr:'Bol ivoire',en:'Ivory bowl',ar:'وعاء عاجي'}, subtitle:{fr:'Objet de maison · aperçu',en:'Home object · preview',ar:'غرض منزلي · معاينة'}, description:{fr:'Un objet de table aux courbes épurées, proposé ici comme aperçu éditorial.',en:'A tabletop object with pared-back curves, offered here as an editorial preview.',ar:'غرض للطاولة بمنحنيات هادئة، معروض كمعاينة تحريرية.'} },
  { id:'objet-ligne', slug:'objet-ligne', category:'objects', price:310, image:'/atelier-hero.png', tone:'stone', title:{fr:'Objet ligne',en:'Line object',ar:'قطعة خطية'}, subtitle:{fr:'Objet décoratif · visuel généré',en:'Decorative object · generated visual',ar:'غرض زخرفي · صورة مولّدة'}, description:{fr:'Une composition abstraite autour de la ligne, du rythme et de la lumière.',en:'An abstract composition around line, rhythm and light.',ar:'تكوين تجريدي حول الخط والإيقاع والضوء.'} },
  { id:'sculpture-stele', slug:'stele-minerale', category:'sculptures', price:450, image:'/atelier-hero.png', tone:'navy', title:{fr:'Stèle minérale',en:'Mineral stele',ar:'مسلة معدنية'}, subtitle:{fr:'Sculpture · étude visuelle',en:'Sculpture · visual study',ar:'منحوتة · دراسة بصرية'}, description:{fr:'Une étude imaginaire de hauteur, de ligne et de lumière, présentée uniquement comme aperçu.',en:'An imagined study in height, line and light, shown only as a preview.',ar:'دراسة تخيلية للارتفاع والخط والضوء، معروضة للمعاينة فقط.'} },
];
const fmt = (n:number, _locale:Locale) => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' }).format(n);
type HomePromise = { title: Record<Locale,string>; text: Record<Locale,string> };
type HomeContent = { layout?: string; announcement?: Record<Locale,string>; heroTitle?: Record<Locale,string>; heroImage?: string; heroHref?: string; promises?: HomePromise[]; about?: Record<Locale,string>[]; newCollectionIds?: string[]; popularIds?: string[]; location?: { line1?: string; line2?: string; mapQuery?: string } };

function liveHome(home: HomeContent | null) {
  const live = home?.layout === 'live' ? home : null;
  const heroTitle = live?.heroTitle && (live.heroTitle.fr || live.heroTitle.en || live.heroTitle.ar) ? live.heroTitle : defaultHeroTitle;
  return {
    heroTitle,
    heroImage: live?.heroImage || defaultHeroImage,
    heroHref: live?.heroHref || defaultHeroHref,
    promises: live?.promises?.length === 3 ? live.promises : promises,
    about: live?.about?.length ? live.about : aboutParagraphs,
    newCollectionIds: live?.newCollectionIds || [],
    popularIds: live?.popularIds || [],
    location: {
      line1: live?.location?.line1 || shopAddress[0],
      line2: live?.location?.line2 || shopAddress[1],
      mapQuery: live?.location?.mapQuery || shopMapQuery,
    },
  };
}

function pickedProducts(ids: string[], products: Product[], fallback: Product[]) {
  if (!ids.length) return fallback;
  const chosen = ids.map((id) => products.find((product) => product.id === id)).filter((product): product is Product => !!product).slice(0, 4);
  return chosen.length ? chosen : fallback;
}
type ShopCategory = { id: string; parentId: string | null; slug: string; name: Record<Locale,string>; description: Record<Locale,string> };
type CatalogValue = { products: Product[]; home: HomeContent | null; categories: ShopCategory[]; previewNotice: boolean; ready: boolean };
const CatalogContext = createContext<CatalogValue>({ products: demoProducts, home: null, categories: [], previewNotice: true, ready: false });
const useStore = () => { const value = useContext(StoreContext); if (!value) throw new Error('Store context missing'); return value; };
const useCatalog = () => useContext(CatalogContext);

function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<CatalogValue>({ products: demoProducts, home: null, categories: [], previewNotice: true, ready: false });
  useEffect(() => {
    let cancelled = false;
    fetch('/api/store', { credentials: 'include' }).then((response) => response.ok ? response.json() : Promise.reject(new Error('store'))).then((data) => {
      if (cancelled) return;
      const products: Product[] = (data.products || []).map((product: { id: string; slug: string; categoryId?: string | null; price: number; compareAtPrice?: number | null; dimensions?: string; tone?: string; title: Product['title']; subtitle: Product['subtitle']; description: Product['description']; images?: { url: string }[] }) => ({
        id: product.id, slug: product.slug, category: product.categoryId || '', price: product.price, compareAt: product.compareAtPrice ?? null, dimensions: product.dimensions || '', image: product.images?.[0]?.url || '', tone: product.tone || 'mineral', title: product.title, subtitle: product.subtitle, description: product.description,
      }));
      setCatalog({ products, home: data.home ?? null, categories: (data.categories || []).map((category: ShopCategory) => ({ ...category, description: category.description || { fr:'', en:'', ar:'' } })), previewNotice: Boolean(data.settings?.previewNotice), ready: true });
    }).catch(() => undefined);
    return () => { cancelled = true; };
  }, []);
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}
const copyProduct = (product:Product, locale:Locale) => product.title[locale];

function SocialIcon({ id }: { id: string }) {
  if (id === "facebook") return <svg className="social-glyph" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.1 8.5h-2.2V7.1c0-.5.3-.7.8-.7H15V4.2h-2.2C10.4 4.2 9.6 5.8 9.6 7.3v1.2H7.8V11h1.8v8.2h2.7V11h2.2l.6-2.5z"/></svg>;
  if (id === "email") return <svg className="social-glyph" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"/></svg>;
  return <svg className="social-glyph" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/><path fill="currentColor" d="M17.4 3.6H6.6A3 3 0 0 0 3.6 6.6v10.8a3 3 0 0 0 3 3h10.8a3 3 0 0 0 3-3V6.6a3 3 0 0 0-3-3zm1.4 13.8a1.4 1.4 0 0 1-1.4 1.4H6.6a1.4 1.4 0 0 1-1.4-1.4V6.6a1.4 1.4 0 0 1 1.4-1.4h10.8a1.4 1.4 0 0 1 1.4 1.4v10.8z"/><circle cx="17.2" cy="6.7" r="1" fill="currentColor"/></svg>;
}

function SocialIcons() {
  return <div className="social-icons">{socialLinks.map((item) => {
    const external = item.href.startsWith("http");
    return <a key={item.id} className={`social-icon social-${item.id}`} href={item.href || "#"} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={item.label} onClick={item.href ? undefined : (event) => event.preventDefault()}><SocialIcon id={item.id}/></a>;
  })}</div>;
}

function WhatsAppIcon() {
  return <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>;
}

function Brand({ mark = false }: { mark?: boolean }) {
  return <Link href="/" className="brand" data-testid={mark ? "link-brand" : undefined}><img className="brand-mark" src={mark ? "/logo-mark.png" : "/logo-mark-light.png"} alt="" /><img className="brand-word" src={mark ? "/logo-word.png" : "/logo-word-light.png"} alt="Sélénite Artisanat" /></Link>;
}

function Header() {
  const { locale, setLocale, cart, t } = useStore();
  const { previewNotice, home, ready, categories } = useCatalog();
  const [menuOpen, setMenuOpen] = useState(false);
  const [, setLocation] = useLocation();
  const lang = (event: ChangeEvent<HTMLSelectElement>) => setLocale(event.target.value as Locale);
  const navigateSearch = () => setLocation('/search');
  const notice = ready && home?.announcement?.[locale] ? home.announcement[locale] : t('notice');
  const count = cart.reduce((n, item) => n + item.quantity, 0);
  const links = categories.length ? categories : [];
  return <div className="site-head">
    {(!ready || previewNotice) && <div className="announcement" data-testid="text-demo-notice">{notice}</div>}
    <div className="topbar">
      <SocialIcons/>
      <nav className="topbar-links" aria-label="Shop information">
        <Link href="/privacy">{locale === 'fr' ? 'Confidentialité' : locale === 'ar' ? 'الخصوصية' : 'Privacy Policy'}</Link>
        <Link href="/terms">{locale === 'fr' ? 'Conditions' : locale === 'ar' ? 'الشروط' : 'Terms & Conditions'}</Link>
        <Link href="/faq">FAQs</Link>
        <Link href="/contact">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}</Link>
        <button className="icon-button" aria-label={t('search')} data-testid="button-open-search" onClick={navigateSearch}><Search size={16}/></button>
        <Link href="/cart" className="icon-button" aria-label={t('cart')} data-testid="link-cart"><ShoppingBag size={16}/>{count > 0 && <span className="cart-count" data-testid="text-cart-count">{count}</span>}</Link>
      </nav>
    </div>
    <header className="header">
      <div className="header-inner">
        <button className="icon-button mobile-menu" aria-label={locale==='fr'?'Ouvrir le menu':locale==='ar'?'فتح القائمة':'Open menu'} data-testid="button-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19}/> : <Menu size={20}/>}</button>
        <Brand mark/>
        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((category) => <Link key={category.id} href={`/collections/${category.slug}`}>{category.name[locale]}</Link>)}
        </nav>
        <div className="header-tools">
          <label className="sr-only" htmlFor="language-select">{t('language')}</label>
          <select id="language-select" value={locale} onChange={lang} className="lang-select" aria-label={t('language')} data-testid="select-language">
            <option value="fr">FR</option><option value="en">EN</option><option value="ar">عربي</option>
          </select>
        </div>
      </div>
      {menuOpen && <nav className="mobile-nav">
        {links.map((category) => <Link key={category.id} href={`/collections/${category.slug}`} onClick={() => setMenuOpen(false)}>{category.name[locale]}</Link>)}
        <Link href="/about" onClick={()=>setMenuOpen(false)}>{locale === 'fr' ? 'À propos' : locale === 'ar' ? 'من نحن' : 'About'}</Link>
        <Link href="/contact" onClick={()=>setMenuOpen(false)}>{t('contact')}</Link>
        <Link href="/search" onClick={()=>setMenuOpen(false)}>{t('search')}</Link>
      </nav>}
    </header>
  </div>;
}

function Footer() {
  const { locale } = useStore();
  const general = locale === 'fr' ? 'Informations générales' : locale === 'ar' ? 'معلومات عامة' : 'General Information';
  const help = locale === 'fr' ? 'Aide' : locale === 'ar' ? 'مساعدة' : 'Help & Information';
  return <footer className="footer">
    <div className="footer-grid">
      <div className="footer-brand">
        <Brand/>
        <p><a href={`tel:${shopPhone}`}>{shopPhone}</a></p>
        {shopEmails.map((email) => <p key={email}><a href={`mailto:${email}`}>{email}</a></p>)}
      </div>
      <div className="footer-column"><h4>{general}</h4><Link href="/terms">{locale === 'fr' ? 'Conditions' : locale === 'ar' ? 'الشروط' : 'Terms & Conditions'}</Link><Link href="/privacy">{locale === 'fr' ? 'Confidentialité' : locale === 'ar' ? 'الخصوصية' : 'Privacy Policy'}</Link><Link href="/cookies">{locale === 'fr' ? 'Cookies' : locale === 'ar' ? 'ملفات تعريف الارتباط' : 'Cookies Informations'}</Link></div>
      <div className="footer-column"><h4>{help}</h4><Link href="/delivery">{locale === 'fr' ? 'Livraison' : locale === 'ar' ? 'التوصيل' : 'Delivery Informations'}</Link><Link href="/returns">{locale === 'fr' ? 'Retours' : locale === 'ar' ? 'الإرجاع' : 'Returns'}</Link><Link href="/customer-service">{locale === 'fr' ? 'Service client' : locale === 'ar' ? 'خدمة الزبائن' : 'Customer Services'}</Link></div>
      <div className="footer-column"><h4>{locale === 'fr' ? 'Liens' : locale === 'ar' ? 'روابط' : 'Social links'}</h4><Link href="/about">{locale === 'fr' ? 'À propos' : locale === 'ar' ? 'من نحن' : 'About us'}</Link><Link href="/faq">FAQs</Link><Link href="/contact">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact us'}</Link></div>
    </div>
    <div className="footer-bottom"><span>Maroc Selenite Copyright@2024</span></div>
    <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon/></a>
  </footer>;
}

function dimensionLabel(locale: Locale) {
  return locale === 'ar' ? 'الأبعاد' : 'Dimensions';
}

function Dimensions({ product, locale }: { product: Product; locale: Locale }) {
  const size = product.dimensions?.trim();
  if (!size) return null;
  return <p className="product-dimensions"><span>{dimensionLabel(locale)}</span> {size}</p>;
}

function PriceTag({ product, locale }: { product: Product; locale: Locale }) {
  const sale = product.compareAt && product.compareAt > product.price;
  return <span className="price">{sale && <s>{fmt(product.compareAt || 0, locale)}</s>} {fmt(product.price, locale)}</span>;
}

function ProductCard({ product }: { product:Product }) {
  const { locale } = useStore();
  return <Link href={`/products/${product.slug}`} className="product-card" data-testid={`card-product-${product.id}`}>
    <div className={`product-image tone-${product.tone}`}>{product.image && <img src={product.image} alt={copyProduct(product,locale)} loading="lazy"/>}</div>
    <div className="product-meta"><div><h3>{copyProduct(product,locale)}</h3>{product.subtitle[locale] && product.subtitle[locale] !== product.title[locale] && <p>{product.subtitle[locale]}</p>}<Dimensions product={product} locale={locale}/></div><PriceTag product={product} locale={locale}/></div>
  </Link>;
}

function ProductGrid({ items }: { items:Product[] }) {
  const { t } = useStore();
  if (!items.length) return <div className="notice-box" data-testid="text-empty-results">{t('empty')}</div>;
  return <div className="products-grid">{items.map(product=><ProductCard key={product.id} product={product}/>)}</div>;
}

function productsIn(products: Product[], categories: ShopCategory[], slug: string) {
  const category = categories.find((item) => item.slug === slug);
  return category ? products.filter((product) => product.category === category.id) : [];
}

function pieceLabel(count: number, locale: Locale) {
  if (locale === 'ar') return `${count} ${count === 1 ? 'قطعة' : 'قطع'}`;
  if (locale === 'fr') return `${count} ${count > 1 ? 'pièces' : 'pièce'}`;
  return `${count} ${count === 1 ? 'product' : 'products'}`;
}

function useStep(length: number, autoMs = 0) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'previous'>('next');
  useEffect(() => { setIndex(0); }, [length]);
  useEffect(() => {
    if (!autoMs || length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setDirection('next');
      setIndex((current) => (current + 1) % length);
    }, autoMs);
    return () => window.clearInterval(timer);
  }, [autoMs, length]);
  const step = (delta: number) => {
    setDirection(delta < 0 ? 'previous' : 'next');
    setIndex((current) => (current + delta + length) % length);
  };
  return { index, step, direction };
}

function ArrowButton({ direction, label, onClick }: { direction: 'previous' | 'next'; label: string; onClick: () => void }) {
  return <button type="button" className={`slider-arrow slider-arrow-${direction}`} aria-label={label} onClick={onClick}>{direction === 'previous' ? <ChevronLeft size={18}/> : <ChevronRight size={18}/>}</button>;
}

function HeroSlider({ categories, products, image }: { categories: ShopCategory[]; products: Product[]; image: string }) {
  const { locale } = useStore();
  const { index, step, direction } = useStep(categories.length, 4000);
  if (!categories.length) return null;
  const category = categories[index];
  const count = products.filter((product) => product.category === category.id).length;
  const photo = products.find((product) => product.category === category.id && product.image)?.image || image;
  const previous = locale === 'fr' ? 'Catégorie précédente' : locale === 'ar' ? 'الفئة السابقة' : 'Previous category';
  const next = locale === 'fr' ? 'Catégorie suivante' : locale === 'ar' ? 'الفئة التالية' : 'Next category';
  const view = locale === 'fr' ? 'Voir la catégorie' : locale === 'ar' ? 'عرض الفئة' : 'View the category';
  return <section className="hero-slider" aria-roledescription="carousel" data-testid="hero-slider">
    <img key={category.id} className={`slide-${direction}`} src={photo} alt=""/>
    <div key={`${category.id}-copy`} className={`hero-slider-copy slide-${direction}`}>
      <p className="hero-slider-index">{String(index + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}</p>
      <h1>{category.name[locale]}</h1>
      <p className="hero-slider-count">{pieceLabel(count, locale)}</p>
      <Link href={`/collections/${category.slug}`} className="button-light" data-testid="link-explore">{view}</Link>
    </div>
    <ArrowButton direction="previous" label={previous} onClick={() => step(-1)}/>
    <ArrowButton direction="next" label={next} onClick={() => step(1)}/>
  </section>;
}

function CategoryWindow({ categories, products }: { categories: ShopCategory[]; products: Product[] }) {
  const { locale } = useStore();
  const pageCount = Math.max(1, Math.ceil(categories.length / 4));
  const { index, step, direction } = useStep(pageCount);
  const visible = categories.slice(index * 4, index * 4 + 4);
  const previous = locale === 'fr' ? 'Catégories précédentes' : locale === 'ar' ? 'الفئات السابقة' : 'Previous categories';
  const next = locale === 'fr' ? 'Catégories suivantes' : locale === 'ar' ? 'الفئات التالية' : 'Next categories';
  return <section className="category-window">
    <ArrowButton direction="previous" label={previous} onClick={() => step(-1)}/>
    <div className="slide-stage">
    <div key={index} className={`category-row category-row-home slide-${direction}`}>
      {visible.map((category) => {
        const count = products.filter((product) => product.category === category.id).length;
        const image = products.find((product) => product.category === category.id && product.image)?.image;
        return <Link key={category.id} href={`/collections/${category.slug}`} className="category-card">
          <span className="category-card-image">{image && <img src={image} alt=""/>}</span>
          <strong>{category.name[locale]}</strong>
          <small>{pieceLabel(count, locale)}</small>
        </Link>;
      })}
    </div>
    </div>
    <ArrowButton direction="next" label={next} onClick={() => step(1)}/>
  </section>;
}

function railProducts(ids: string[], products: Product[], pool: Product[]) {
  const picked = ids.map((id) => products.find((product) => product.id === id)).filter((product): product is Product => !!product);
  const extra = pool.filter((product) => !picked.some((item) => item.id === product.id));
  const list = [...picked, ...extra];
  return (list.length ? list : pool).slice(0, 12);
}

function ProductRail({ title, items }: { title: string; items: Product[] }) {
  const { locale, add } = useStore();
  const { index, step, direction } = useStep(items.length);
  const visible = items.length ? Array.from({ length: Math.min(4, items.length) }, (_, offset) => items[(index + offset) % items.length]) : [];
  const previous = locale === 'fr' ? 'Pièces précédentes' : locale === 'ar' ? 'القطع السابقة' : 'Previous pieces';
  const next = locale === 'fr' ? 'Pièces suivantes' : locale === 'ar' ? 'القطع التالية' : 'Next pieces';
  const addLabel = locale === 'fr' ? 'Ajouter au panier' : locale === 'ar' ? 'أضف إلى الحقيبة' : 'Add to bag';
  if (!items.length) return null;
  return <section className="page-wrap section home-rail">
    <div className="section-heading home-rail-heading">
      <h2>{title}</h2>
      <div className="home-rail-arrows">
        <ArrowButton direction="previous" label={previous} onClick={() => step(-1)}/>
        <ArrowButton direction="next" label={next} onClick={() => step(1)}/>
      </div>
    </div>
    <div className="slide-stage">
    <div key={index} className={`home-rail-grid slide-${direction}`}>
      {visible.map((product) => <article className="rail-card" key={`${title}-${product.id}`}>
        <Link href={`/products/${product.slug}`} className="product-card">
          <div className={`product-image tone-${product.tone}`}>{product.image && <img src={product.image} alt={copyProduct(product, locale)} loading="lazy"/>}</div>
          <div className="product-meta"><div><h3>{copyProduct(product, locale)}</h3></div><PriceTag product={product} locale={locale}/></div>
        </Link>
        <button type="button" className="button-primary rail-add" onClick={() => add(product.id)}>{addLabel}</button>
      </article>)}
    </div>
    </div>
  </section>;
}

function Home() {
  const { locale } = useStore();
  const { products, categories, home } = useCatalog();
  const page = liveHome(home);
  const collectionsLabel = locale === 'fr' ? 'Nos collections' : locale === 'ar' ? 'مجموعاتنا' : 'Our Collections';
  const roots = categories.filter((item) => !item.parentId);
  const newest = railProducts(page.newCollectionIds, products, [...productsIn(products, categories, 'book-ends'), ...productsIn(products, categories, 'bowls-and-trays')]);
  const popular = railProducts(page.popularIds, products, productsIn(products, categories, 'candle-holders'));
  return <main>
    {roots.length ? <HeroSlider categories={roots} products={products} image={page.heroImage}/> : <section className="hero-banner"><img src={page.heroImage} alt=""/><div className="hero-banner-copy"><h1>{page.heroTitle[locale] || page.heroTitle.en}</h1></div></section>}
    <section className="promise-row">
      {page.promises.map((item, index) => <article key={index}><span>0{index + 1}.</span><div><h2>{item.title[locale] || item.title.en}</h2><p>{item.text[locale] || item.text.en}</p></div></article>)}
    </section>
    {!!roots.length && <CategoryWindow categories={roots} products={products}/>}
    <section className="about-story">
      <div className="about-story-visual">
        <img src="/selenite-bowl.png" alt=""/>
        <p><span>2020</span><small>{locale === 'ar' ? 'المغرب' : 'Morocco'}</small></p>
      </div>
      <div className="about-story-copy">
        <p className="eyebrow">MAROC SELENITE</p>
        <h2>{locale === 'fr' ? 'À propos de Maroc Selenite' : locale === 'ar' ? 'عن ماروك سيلينيت' : 'About Maroc Selenite'}</h2>
        {page.about[0] && <p className="about-story-lead">{page.about[0][locale] || page.about[0].en}</p>}
        <div className="about-story-points">
          {page.about.slice(1).map((paragraph, index) => <p key={index}><span>0{index + 2}</span>{paragraph[locale] || paragraph.en}</p>)}
        </div>
        <div className="about-actions">
          <Link href="/collections/candle-holders" className="button-primary">{collectionsLabel}</Link>
          <Link href="/contact" className="button-outline">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}</Link>
        </div>
      </div>
    </section>
    <ProductRail title={locale === 'fr' ? 'Notre nouvelle collection' : locale === 'ar' ? 'مجموعتنا الجديدة' : 'Our New Collection'} items={newest}/>
    <section className="quality-band">
      <img src="/atelier-hero.png" alt=""/>
      <div>
        <h2>{qualityTitle[locale]}</h2>
        <p>{qualityText[locale]}</p>
        <div className="about-actions">
          <Link href="/collections/bowls-and-trays" className="button-light">{collectionsLabel}</Link>
          <Link href="/contact" className="button-outline light">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}</Link>
        </div>
      </div>
    </section>
    <ProductRail title={locale === 'fr' ? 'Pièces appréciées' : locale === 'ar' ? 'قطع رائجة' : 'Popular Products'} items={popular}/>
  </main>;
}

function Collection() {
  const params = useParams<{slug:string}>();
  const { t, locale } = useStore();
  const { products, categories } = useCatalog();
  const fromSlug = (slug?: string) => categories.find((item) => item.slug === slug)?.id || 'all';
  const [category,setCategory] = useState(fromSlug(params.slug));
  const [sort,setSort] = useState('featured');
  useEffect(()=>setCategory(fromSlug(params.slug)),[params.slug, categories]);
  const filtered = useMemo(()=>{
    const childIds = new Set(categories.filter((item) => item.parentId === category).map((item) => item.id));
    let result = category==='all' ? [...products] : products.filter(product=>product.category===category || childIds.has(product.category));
    if(sort==='low') result.sort((a,b)=>a.price-b.price);
    if(sort==='high') result.sort((a,b)=>b.price-a.price);
    if(sort==='az') result.sort((a,b)=>a.title.en.localeCompare(b.title.en));
    return result;
  },[category,sort,products,categories]);
  const current = categories.find((item) => item.id === category);
  const description = (current && (current.description?.[locale] || categoryDescriptions[current.slug]?.[locale])) || '';
  return <main className="page-wrap">
    <header className="page-header"><h1>{current ? current.name[locale] : t('allCategories')}</h1>{description && <p className="category-description">{description}</p>}</header>
    <div className="catalog-controls"><div className="category-chips" aria-label={t('category')}>
      {categories.map((item) => <Link className={`chip ${category===item.id?'active':''}`} key={item.id} href={`/collections/${item.slug}`} data-testid={`button-filter-${item.id}`}>{item.name[locale]}</Link>)}
    </div><label className="sort-label"><span className="sr-only">{t('sortLabel')}</span><select value={sort} onChange={e=>setSort(e.target.value)} className="sort-select" data-testid="select-sort"><option value="featured">{t('sortFeatured')}</option><option value="low">{t('sortLow')}</option><option value="high">{t('sortHigh')}</option><option value="az">{t('sortAZ')}</option></select></label></div>
    <p className="results-count" data-testid="text-product-count">{filtered.length} · {t('pieces')}</p><ProductGrid items={filtered}/>
  </main>;
}

function Missing() {
  const { t } = useStore();
  return <main className="page-wrap" style={{ minHeight:'50vh', display:'grid', alignContent:'center', gap:16 }}><h1>{t('notFound')}</h1><p>{t('notFoundHint')}</p><Link href="/" className="button-outline">{t('backHome')}</Link></main>;
}

function ProductDetail() {
  const { slug } = useParams<{slug:string}>();
  const { locale,t,add } = useStore();
  const { products, categories, ready } = useCatalog();
  const product = products.find(item=>item.slug===slug);
  const [quantity,setQuantity] = useState(1);
  if(!product && !ready) return <main className="page-wrap"><p>{t('empty')}</p></main>;
  if(!product) return <Missing/>;
  return <main className="page-wrap">
    <div className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={copyProduct(product,locale)}/></div>
      <div className="detail-copy"><div className="eyebrow">{product.subtitle[locale]}</div><h1>{copyProduct(product,locale)}</h1><PriceTag product={product} locale={locale}/><Dimensions product={product} locale={locale}/>{product.description[locale] && <p>{product.description[locale]}</p>}
        <div className="detail-note">{t('checkoutNotice')}</div>
        <div className="detail-actions"><div className="quantity"><button aria-label={locale==='fr'?'Diminuer la quantité':locale==='ar'?'تقليل الكمية':'Decrease quantity'} onClick={()=>setQuantity(Math.max(1,quantity-1))} data-testid="button-quantity-minus"><Minus size={14}/></button><span data-testid="text-quantity">{quantity}</span><button aria-label={locale==='fr'?'Augmenter la quantité':locale==='ar'?'زيادة الكمية':'Increase quantity'} onClick={()=>setQuantity(quantity+1)} data-testid="button-quantity-plus"><Plus size={14}/></button></div><button className="button-primary" onClick={()=>add(product.id,quantity)} data-testid="button-add-cart">{t('add')} <ShoppingBag size={14}/></button></div>
        <Link href={`/collections/${categories.find((item) => item.id === product.category)?.slug || 'candle-holders'}`} className="continue-link"><ArrowLeft size={14}/> {t('continue')}</Link>
      </div>
    </div>
    <section className="section"><div className="section-heading"><div><div className="eyebrow">{t('preview')}</div><h2>{t('discover')}</h2></div></div><ProductGrid items={products.filter(item=>item.id!==product.id).slice(0,4)}/></section>
  </main>;
}

function SearchPage() {
  const { t,locale } = useStore();
  const { products } = useCatalog();
  const [location,setLocation] = useLocation();
  const search = useSearch();
  const query = new URLSearchParams(search).get('q') || '';
  const [value,setValue] = useState(query);
  useEffect(()=>setValue(query),[query]);
  const results = useMemo(()=>products.filter(product=>(product.title[locale]+' '+product.subtitle[locale]+' '+product.description[locale]).toLocaleLowerCase().includes(query.toLocaleLowerCase())),[query,locale,products]);
  const submit = (event:FormEvent<HTMLFormElement>)=>{event.preventDefault();setLocation(`/search?q=${encodeURIComponent(value.trim())}`);};
  return <main className="page-wrap"><header className="page-header"><div className="eyebrow">{t('collections')}</div><h1>{t('searchTitle')}</h1><p>{t('searchTip')}</p></header>
    <form className="search-form" onSubmit={submit}><input value={value} onChange={e=>setValue(e.target.value)} autoFocus placeholder={t('searchPlaceholder')} aria-label={t('search')} data-testid="input-search"/><button aria-label={t('clickSearch')} data-testid="button-search"><Search size={20}/></button></form>
    {query ? <><p className="results-count">{results.length} {t('searchResults')} · “{query}”</p>{results.length ? <ProductGrid items={results}/> : <div className="notice-box" data-testid="text-no-results">{t('noResults')}</div>}</> : <p className="results-count">{t('searchTip')}</p>}
  </main>;
}

function Cart() {
  const { t,locale,cart,change,remove,clear } = useStore();
  const { products } = useCatalog();
  const [sent, setSent] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [pending, setPending] = useState(false);
  const entries = cart.map(item=>({item,product:products.find(product=>product.id===item.id)})).filter((entry):entry is {item:CartItem;product:Product}=>!!entry.product);
  const total = entries.reduce((sum,entry)=>sum+entry.product.price*entry.item.quantity,0);
  return <main className="page-wrap">
    <header className="page-header"><div className="eyebrow">{t('preview')}</div><h1>{t('cartTitle')}</h1></header>
    {!entries.length ? <div className="cart-empty"><ShoppingBag size={25} strokeWidth={1}/><h2>{sent ? t('requestSent') : t('cartEmpty')}</h2><p>{sent ? '' : t('cartEmptyHint')}</p><Link href="/collections/candle-holders" className="button-primary">{t('continue')} <ArrowRight size={14}/></Link></div> :
      <div className="cart-layout"><div>{entries.map(({item,product})=><article className="cart-row" key={item.id} data-testid={`row-cart-${item.id}`}><Link href={`/products/${product.slug}`}><img src={product.image} alt={product.title[locale]}/></Link><div><Link href={`/products/${product.slug}`} className="utility-link"><h3>{product.title[locale]}</h3></Link><p>{product.subtitle[locale]}</p><Dimensions product={product} locale={locale}/><div className="quantity"><button aria-label={locale==='fr'?'Diminuer la quantité':locale==='ar'?'تقليل الكمية':'Decrease quantity'} onClick={()=>change(item.id,-1)} data-testid={`button-qty-minus-${item.id}`}><Minus size={12}/></button><span>{item.quantity}</span><button aria-label={locale==='fr'?'Augmenter la quantité':locale==='ar'?'زيادة الكمية':'Increase quantity'} onClick={()=>change(item.id,1)} data-testid={`button-qty-plus-${item.id}`}><Plus size={12}/></button></div><button className="cart-remove" onClick={()=>remove(item.id)} data-testid={`button-remove-${item.id}`}>{t('remove')}</button></div><span className="price">{fmt(product.price*item.quantity,locale)}</span></article>)}</div>
      <aside className="cart-summary"><h2>{t('cartTitle')}</h2><div className="summary-line"><span>{t('subtotal')}</span><span>{fmt(total,locale)}</span></div><div className="summary-line"><span>{t('shipping')}</span><span>{t('notCalculated')}</span></div><div className="summary-line total"><span>{t('demoPrice')}</span><span>{fmt(total,locale)}</span></div><div className="notice-box">{t('checkoutNotice')}</div><form onSubmit={async (event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setPending(true); setRequestError(''); try { const response = await fetch('/api/order-requests', { method:'POST', credentials:'include', headers:{'content-type':'application/json'}, body: JSON.stringify({ name: data.get('name'), email: data.get('email'), phone: data.get('phone'), city: data.get('city'), note: data.get('note') || '', lines: entries.map(({item}) => ({ productId: item.id, quantity: item.quantity })) }) }); if (!response.ok) throw new Error('request'); clear(); setSent(true); } catch { setRequestError(t('requestError')); } finally { setPending(false); } }}><div className="form-field"><label htmlFor="order-name">{t('name')}</label><input required id="order-name" name="name" data-testid="input-order-name"/></div><div className="form-field"><label htmlFor="order-email">{t('email')}</label><input required type="email" id="order-email" name="email" data-testid="input-order-email"/></div><div className="form-field"><label htmlFor="order-phone">{t('phone')}</label><input required id="order-phone" name="phone" data-testid="input-order-phone"/></div><div className="form-field"><label htmlFor="order-city">{t('city')}</label><input required id="order-city" name="city" data-testid="input-order-city"/></div><div className="form-field"><label htmlFor="order-note">{t('note')}</label><textarea id="order-note" name="note" data-testid="input-order-note"/></div>{requestError && <p className="admin-error">{requestError}</p>}<button className="button-primary" style={{width:'100%',marginTop:16}} disabled={pending} data-testid="button-checkout">{t('checkout')} <ArrowRight size={14}/></button></form></aside></div>}
  </main>;
}

function AboutPage() {
  const { locale } = useStore();
  const { home } = useCatalog();
  const page = liveHome(home);
  return <main className="content-page about-page">
    <h1>{locale === 'fr' ? 'À propos de Maroc Selenite' : locale === 'ar' ? 'عن ماروك سيلينيت' : 'About Maroc Selenite'}</h1>
    {page.about.map((paragraph, index) => <p key={index}>{paragraph[locale] || paragraph.en}</p>)}
    <h2>{qualityTitle[locale]}</h2>
    <p>{qualityText[locale]}</p>
    <Link href="/contact" className="button-outline">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact Us'} <ArrowUpRight size={14}/></Link>
  </main>;
}

function LegalPage({ title, sections }: { title: Record<Locale, string>; sections: { heading: Record<Locale, string>; body: Record<Locale, string> }[] }) {
  const { locale } = useStore();
  return <main className="content-page legal-page"><h1>{title[locale]}</h1>{sections.map((section) => <section key={section.heading.en}><h2>{section.heading[locale]}</h2><p>{section.body[locale]}</p></section>)}</main>;
}

function HelperPage({ page }: { page: keyof typeof helperPages }) {
  const { locale } = useStore();
  const item = helperPages[page];
  return <main className="content-page"><h1>{item.title[locale]}</h1><p>{item.body[locale]}</p><Link href="/contact" className="button-outline">{locale === 'fr' ? 'Contact' : locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}</Link></main>;
}

function FAQ() {
  const { locale } = useStore();
  const [open, setOpen] = useState<number | null>(0);
  return <main className="content-page"><h1>{locale === 'fr' ? 'Questions fréquentes' : locale === 'ar' ? 'الأسئلة الشائعة' : 'FAQs'}</h1><div style={{ marginTop: 28 }}>{faqItems[locale].map(([question, answer], index) => <div className="faq-item" key={question}><button className="faq-question" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} data-testid={`button-faq-${index}`}>{question}{open === index ? <Minus size={15}/> : <Plus size={15}/>}</button>{open === index && <div className="faq-answer" data-testid={`text-faq-answer-${index}`}>{answer}</div>}</div>)}</div></main>;
}

function Contact() {
  const { t, locale } = useStore();
  const { home } = useCatalog();
  const place = liveHome(home).location;
  const map = mapFromQuery(place.mapQuery);
  const [sent,setSent]=useState(false);
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const submit=async (event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    setPending(true);
    setError('');
    try {
      const response=await fetch('/api/contact-messages',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({name:data.get('name'),email:data.get('email'),message:data.get('message')})});
      if(!response.ok) throw new Error('request');
      setSent(true);
    } catch {
      setError(t('contactError'));
    } finally {
      setPending(false);
    }
  };
  const visitTitle = locale === 'fr' ? 'Visiter l’atelier' : locale === 'ar' ? 'زيارة الورشة' : 'Visit the workshop';
  const writeTitle = locale === 'fr' ? 'Écrire à la boutique' : locale === 'ar' ? 'راسل المتجر' : 'Write to the shop';
  return <main>
    <section className="visit-band" id="visit">
      <div className="visit-copy">
        <p className="eyebrow">MARRAKECH</p>
        <h1>{visitTitle}</h1>
        <address><span>{place.line1}</span><span>{place.line2}</span></address>
        <p><a href={`tel:${shopPhone}`}>{shopPhone}</a></p>
        {shopEmails.map((email) => <p key={email}><a href={`mailto:${email}`}>{email}</a></p>)}
        <div className="about-actions">
          <a className="button-primary" href={map.link} target="_blank" rel="noreferrer">{locale === 'fr' ? 'Ouvrir la carte' : locale === 'ar' ? 'افتح الخريطة' : 'Open the map'}</a>
        </div>
      </div>
      <div className="visit-map">
        <iframe title={visitTitle} src={map.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
    <section className="content-page"><h2>{writeTitle}</h2><div className="contact-grid"><div className="notice-box"><p><a href={`tel:${shopPhone}`}>{shopPhone}</a></p>{shopEmails.map((email) => <p key={email}><a href={`mailto:${email}`}>{email}</a></p>)}<p><a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a></p></div><div>{sent?<div className="success-message" data-testid="text-contact-sent">{t('contactSent')}</div>:<form onSubmit={submit}><div className="form-field"><label htmlFor="contact-name">{t('name')}</label><input required id="contact-name" name="name" data-testid="input-contact-name"/></div><div className="form-field"><label htmlFor="contact-email">{t('email')}</label><input required type="email" id="contact-email" name="email" data-testid="input-contact-email"/></div><div className="form-field"><label htmlFor="contact-message">{t('message')}</label><textarea required id="contact-message" name="message" data-testid="input-contact-message"/></div>{error&&<p className="form-error" data-testid="text-contact-error">{error}</p>}<button className="button-primary" disabled={pending} data-testid="button-contact-submit">{t('send')} <ArrowRight size={14}/></button></form>}</div></div></section>
  </main>;
}

function SearchResultRoute() { return <SearchPage/>; }

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function AppShell() {
  const {locale}=useStore();
  const {products}=useCatalog();
  const [location] = useLocation();
  useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';},[locale]);
  useEffect(()=>{
    const apply=()=>{
      const path=location.split('?')[0];
      const productSlug=path.match(/^\/products\/([^/]+)/)?.[1];
      const product=products.find(item=>item.slug===productSlug);
      const pageHeading=product?.title[locale] || document.querySelector('main h1')?.textContent?.replace(/\s+/g,' ').trim() || 'Maroc Sélénite';
      const description=product?.description[locale] || `${pageHeading}. ${copy[locale].noticeTiny}`;
      document.title=`${pageHeading} — Maroc Sélénite`;
      const descriptionTag=document.querySelector<HTMLMetaElement>('meta[name="description"]');
      const ogTitle=document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
      const ogDescription=document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
      if(descriptionTag) descriptionTag.content=description;
      if(ogTitle) ogTitle.content=document.title;
      if(ogDescription) ogDescription.content=description;
    };
    apply();
    const observer=new MutationObserver(apply);
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    return ()=>observer.disconnect();
  },[location,locale,products]);
  if (location.split('?')[0].startsWith('/admin')) return <AdminApp/>;
  return <div className="site-shell"><Header/><RoutedErrorBoundary><Switch>
   <Route path="/" component={Home}/>
    <Route path="/collections/:slug" component={Collection}/>
    <Route path="/products/:slug" component={ProductDetail}/>
    <Route path="/search" component={SearchResultRoute}/>
    <Route path="/cart" component={Cart}/>
    <Route path="/about" component={AboutPage}/>
    <Route path="/our-story" component={AboutPage}/>
    <Route path="/contact" component={Contact}/>
    <Route path="/faq" component={FAQ}/>
    <Route path="/delivery">{() => <HelperPage page="delivery"/>}</Route>
    <Route path="/returns">{() => <HelperPage page="returns"/>}</Route>
    <Route path="/cookies">{() => <HelperPage page="cookies"/>}</Route>
    <Route path="/customer-service">{() => <HelperPage page="service"/>}</Route>
    <Route path="/shipping-returns">{() => <HelperPage page="delivery"/>}</Route>
    <Route path="/privacy">{() => <LegalPage title={privacyTitle} sections={privacySections}/>}</Route>
    <Route path="/terms">{() => <LegalPage title={termsTitle} sections={termsSections}/>}</Route>
    <Route component={Missing}/>
  </Switch></RoutedErrorBoundary><Footer/></div>;
}

const queryClient = new QueryClient();
function App() {
  const [locale,setLocaleState] = useState<Locale>(()=>{ const stored=localStorage.getItem('maroc-locale'); return stored==='en'||stored==='ar'?stored:'fr'; });
  const [cart,setCart] = useState<CartItem[]>(()=>{try{return JSON.parse(localStorage.getItem('maroc-cart')||'[]') as CartItem[];}catch{return [];}});
  useEffect(()=>{localStorage.setItem('maroc-locale',locale);},[locale]);
  useEffect(()=>{localStorage.setItem('maroc-cart',JSON.stringify(cart));},[cart]);
  const add=(id:string,quantity=1)=>{
    setCart(current=>current.some(item=>item.id===id)?current.map(item=>item.id===id?{...item,quantity:item.quantity+quantity}:item):[...current,{id,quantity}]);
    toast({ title: locale==='fr' ? 'Ajouté au panier' : locale==='ar' ? 'أُضيف إلى الحقيبة' : 'Added to bag' });
  };
  const change=(id:string,delta:number)=>setCart(current=>current.map(item=>item.id===id?{...item,quantity:item.quantity+delta}:item).filter(item=>item.quantity>0));
  const remove=(id:string)=>setCart(current=>current.filter(item=>item.id!==id));
  const clear=()=>setCart([]);
  const value:StoreContextValue={locale,setLocale:setLocaleState,cart,add,change,remove,clear,t:(key)=>copy[locale][key]??key};
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/,'')}><StoreContext.Provider value={value}><CatalogProvider><AppShell/></CatalogProvider></StoreContext.Provider></WouterRouter><Toaster/></TooltipProvider></QueryClientProvider>;
}

export default App;
