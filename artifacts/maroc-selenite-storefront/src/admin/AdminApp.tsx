import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "@/hooks/use-toast";
import { aboutParagraphs, defaultHeroHref, defaultHeroImage, defaultHeroTitle, promises, shopAddress, shopMapQuery } from "@/site-content";
import "./admin.css";

type Localized = { fr: string; en: string; ar: string };
type Category = { id: string; parentId: string | null; slug: string; name: Localized; description: Localized; sortOrder: number };
type ProductImage = { id: string; original: string; published: string };
type Product = {
  id: string; slug: string; categoryId: string | null; price: number; compareAtPrice: number | null; published: boolean; sortOrder: number; tone: string;
  title: Localized; subtitle: Localized; description: Localized; dimensions: string; images: ProductImage[];
};
type HomePromise = { title: Localized; text: Localized };
type HomeContent = {
  layout?: string;
  announcement?: Localized;
  heroTitle?: Localized;
  heroImage?: string;
  heroHref?: string;
  promises?: HomePromise[];
  about?: Localized[];
  newCollectionIds?: string[];
  popularIds?: string[];
  location?: { line1?: string; line2?: string; mapQuery?: string };
};
type LiveHome = {
  layout: "live";
  announcement: Localized;
  heroTitle: Localized;
  heroImage: string;
  heroHref: string;
  promises: HomePromise[];
  about: Localized[];
  newCollectionIds: string[];
  popularIds: string[];
  location: { line1: string; line2: string; mapQuery: string };
};
type Store = {
  settings: { previewNotice: boolean; watermarkUrl: string | null; watermarkCorner: string; watermarkOpacity: number };
  home: HomeContent | null;
  categories: Category[];
  products: Product[];
};
type Order = {
  id: string; name: string; email: string; phone: string; city: string; note: string; status: string; createdAt: string;
  lines: { id: string; title: string; quantity: number; unitPrice: number; dimensions?: string }[];
};
type ContactMessage = { id: string; name: string; email: string; message: string; status: string; createdAt: string };

const emptyText = (): Localized => ({ fr: "", en: "", ar: "" });
const corners = [
  ["bottom-right", "Bas droite"],
  ["bottom-left", "Bas gauche"],
  ["top-right", "Haut droite"],
  ["top-left", "Haut gauche"],
  ["center", "Centre"],
] as const;

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !(init.body instanceof FormData) && !headers.has("content-type")) headers.set("content-type", "application/json");
  const response = await fetch(path, { ...init, headers, credentials: "include" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error((data as { message?: string }).message || "Action impossible");
  return data as T;
}

const languageFields = [
  ["fr", "Français"],
  ["en", "English"],
  ["ar", "العربية"],
] as const;

function TextFields({ label, value, onChange }: { label: string; value: Localized; onChange: (value: Localized) => void }) {
  return <div className="form-field">
    <label>{label}</label>
    <div className="lang-grid">
      {languageFields.map(([locale, name]) => <label key={locale} className="lang-field">
        <span>{name}</span>
        <textarea dir={locale === "ar" ? "rtl" : "ltr"} aria-label={`${label} ${name}`} value={value[locale]} onChange={(event) => onChange({ ...value, [locale]: event.target.value })} />
      </label>)}
    </div>
  </div>;
}

export default function AdminApp() {
  const [location, setLocation] = useLocation();
  const parts = location.split("?")[0].split("/").filter(Boolean);
  const section = parts[1] || "home";
  const id = parts[2];
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [store, setStore] = useState<Store | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  async function load() {
    const [nextStore, nextOrders, nextMessages] = await Promise.all([
      api<Store>("/api/admin/store"),
      api<Order[]>("/api/admin/orders"),
      api<ContactMessage[]>("/api/admin/messages"),
    ]);
    setStore(nextStore);
    setOrders(nextOrders);
    setMessages(nextMessages);
  }

  useEffect(() => {
    api("/api/admin/session").then(() => setAuthed(true)).catch(() => setAuthed(false)).finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (authed) load().catch((reason: Error) => toast({ title: reason.message, variant: "destructive" }));
  }, [authed]);

  async function run(work: () => Promise<void | string>, success = "Enregistré") {
    try {
      const next = await work();
      toast({ title: success });
      await load();
      if (next) setLocation(next);
    } catch (reason) {
      toast({ title: reason instanceof Error ? reason.message : "Action impossible", variant: "destructive" });
    }
  }

  if (!ready) return <main className="admin-login"><p>Chargement…</p></main>;
  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;

  return <div className="admin-shell">
    <aside className="admin-nav">
      <Link href="/" className="brand"><span className="brand-main">MAROC SÉLÉNITE</span><span className="brand-sub">BACKOFFICE</span></Link>
      {[["home", "Accueil"], ["categories", "Catégories"], ["products", "Produits"], ["watermark", "Filigrane"], ["orders", "Demandes"], ["messages", "Messages"]].map(([key, label]) =>
        <Link key={key} href={`/admin/${key}`} className={section === key ? "active" : ""}>{label}</Link>)}
      <button className="linkish" onClick={() => api("/api/admin/logout", { method: "POST" }).finally(() => setAuthed(false))}>Quitter</button>
    </aside>
    <main className="admin-main">
      {store && section === "home" && <HomeEditor store={store} onSave={(home, previewNotice) => run(async () => { await api("/api/admin/home", { method: "PUT", body: JSON.stringify(home) }); await api("/api/admin/settings", { method: "PUT", body: JSON.stringify({ previewNotice, watermarkCorner: store.settings.watermarkCorner, watermarkOpacity: store.settings.watermarkOpacity }) }); })} onUpload={async (file) => {
        const body = new FormData();
        body.append("file", file);
        try {
          const uploaded = await api<{ url: string }>("/api/admin/media", { method: "POST", body });
          toast({ title: "Image ajoutée" });
          return uploaded;
        } catch (reason) {
          toast({ title: reason instanceof Error ? reason.message : "Action impossible", variant: "destructive" });
          throw reason;
        }
      }} />}
      {store && section === "categories" && <CategoriesEditor store={store} onCreate={(body) => run(async () => { await api("/api/admin/categories", { method: "POST", body: JSON.stringify(body) }); })} onUpdate={(categoryId, body) => run(async () => { await api(`/api/admin/categories/${categoryId}`, { method: "PUT", body: JSON.stringify(body) }); })} onDelete={(categoryId) => run(async () => { await api(`/api/admin/categories/${categoryId}`, { method: "DELETE" }); }, "Supprimé")} />}
      {store && section === "products" && <ProductsEditor store={store} id={id} open={(productId) => setLocation(productId ? `/admin/products/${productId}` : "/admin/products")} onCreate={(body) => run(async () => { const created = await api<{ id: string }>("/api/admin/products", { method: "POST", body: JSON.stringify(body) }); return `/admin/products/${created.id}`; })} onUpdate={(productId, body) => run(async () => { await api(`/api/admin/products/${productId}`, { method: "PUT", body: JSON.stringify(body) }); })} onDelete={(productId) => run(async () => { await api(`/api/admin/products/${productId}`, { method: "DELETE" }); return "/admin/products"; }, "Supprimé")} onUpload={async (productId, file) => { try { const body = new FormData(); body.append("file", file); await api(`/api/admin/products/${productId}/images`, { method: "POST", body }); toast({ title: "Photo ajoutée" }); await load(); } catch (reason) { toast({ title: reason instanceof Error ? reason.message : "Action impossible", variant: "destructive" }); } }} onDeleteImage={(imageId) => run(async () => { await api(`/api/admin/images/${imageId}`, { method: "DELETE" }); }, "Photo retirée")} />}
      {store && section === "watermark" && <WatermarkEditor store={store} onSave={(body) => run(() => api("/api/admin/settings", { method: "PUT", body: JSON.stringify(body) }).then(() => undefined))} onUpload={(file) => run(async () => { const body = new FormData(); body.append("file", file); await api("/api/admin/watermark", { method: "POST", body }); }, "Logo ajouté")} />}
      {section === "orders" && <OrdersEditor orders={orders} onStatus={(orderId, status) => run(async () => { await api(`/api/admin/orders/${orderId}`, { method: "PATCH", body: JSON.stringify({ status }) }); }, "Statut mis à jour")} />}
      {section === "messages" && <MessagesEditor messages={messages} onStatus={(messageId, status) => run(async () => { await api(`/api/admin/messages/${messageId}`, { method: "PATCH", body: JSON.stringify({ status }) }); }, "Statut mis à jour")} />}
    </main>
  </div>;
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [error, setError] = useState("");
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const password = new FormData(event.currentTarget).get("password");
    try {
      await api("/api/admin/login", { method: "POST", body: JSON.stringify({ password }) });
      onSuccess();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Connexion impossible");
    }
  };
  return <main className="admin-login"><form onSubmit={submit}><div className="eyebrow">MAROC SÉLÉNITE</div><h1>Backoffice</h1><div className="form-field"><label htmlFor="admin-password">Mot de passe</label><input id="admin-password" name="password" type="password" required data-testid="input-admin-password" /></div>{error && <p className="admin-error">{error}</p>}<button className="button-primary" data-testid="button-admin-login">Entrer</button></form></main>;
}

function copyText(value: Localized): Localized {
  return { fr: value.fr, en: value.en, ar: value.ar };
}

function asLive(stored: HomeContent | null): LiveHome {
  const live = stored?.layout === "live" ? stored : null;
  return {
    layout: "live",
    announcement: stored?.announcement ? copyText(stored.announcement) : emptyText(),
    heroTitle: live?.heroTitle ? copyText(live.heroTitle) : copyText(defaultHeroTitle),
    heroImage: live?.heroImage || stored?.heroImage || defaultHeroImage,
    heroHref: live?.heroHref || defaultHeroHref,
    promises: live?.promises?.length === 3
      ? live.promises.map((item) => ({ title: copyText(item.title), text: copyText(item.text) }))
      : promises.map((item) => ({ title: copyText(item.title), text: copyText(item.text) })),
    about: live?.about?.length ? live.about.map(copyText) : aboutParagraphs.map(copyText),
    newCollectionIds: [...(live?.newCollectionIds || [])],
    popularIds: [...(live?.popularIds || [])],
    location: {
      line1: live?.location?.line1 || shopAddress[0],
      line2: live?.location?.line2 || shopAddress[1],
      mapQuery: live?.location?.mapQuery || shopMapQuery,
    },
  };
}

function ProductPicks({ label, ids, products, categories, onChange }: { label: string; ids: string[]; products: Product[]; categories: Category[]; onChange: (ids: string[]) => void }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const published = products.filter((product) => product.published);
  const chosen = ids.map((id) => published.find((product) => product.id === id)).filter((product): product is Product => !!product);
  const needle = query.trim().toLocaleLowerCase();
  const matches = published.filter((product) => {
    if (ids.includes(product.id)) return false;
    if (categoryId !== "all" && product.categoryId !== categoryId) return false;
    return !needle || `${product.title.fr} ${product.slug}`.toLocaleLowerCase().includes(needle);
  }).slice(0, 12);
  const categoryName = (id: string | null) => categories.find((category) => category.id === id)?.name.fr || "Sans catégorie";
  return <div className="home-picks">
    <label>{label}</label>
    <p className="home-hint">{chosen.length} / 4. Sans choix, la page d’accueil complète la rangée automatiquement.</p>
    <div className="pick-chosen">
      {chosen.map((product, index) => <button type="button" key={product.id} onClick={() => onChange(ids.filter((id) => id !== product.id))}>
        <span>0{index + 1}</span><strong>{product.title.fr}</strong><small>{product.price} USD · Retirer</small>
      </button>)}
    </div>
    <div className="product-filters">
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Chercher une pièce" aria-label={`Chercher pour ${label}`} />
      <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} aria-label="Catégorie des pièces"><option value="all">Toutes les catégories</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name.fr}</option>)}</select>
    </div>
    {!matches.length ? <p>Aucune pièce à ajouter.</p> : <div className="product-list">{matches.map((product) => <button type="button" key={product.id} className="product-list-item" disabled={ids.length >= 4} onClick={() => onChange([...ids, product.id])}>
      <span className="product-list-photo">{product.images[0] ? <img src={product.images[0].published} alt="" /> : null}</span>
      <span className="product-list-copy"><strong>{product.title.fr}</strong><small>{categoryName(product.categoryId)} · {product.slug}</small></span>
      <span className="product-list-price">{product.price} USD</span>
    </button>)}</div>}
  </div>;
}

function HomeEditor({ store, onSave, onUpload }: { store: Store; onSave: (home: LiveHome, previewNotice: boolean) => void; onUpload: (file: File) => Promise<{ url: string }> }) {
  const [previewNotice, setPreviewNotice] = useState(store.settings.previewNotice);
  const [home, setHome] = useState<LiveHome>(() => asLive(store.home));
  const [panel, setPanel] = useState<null | "notice" | "hero" | "promises" | "about" | "new" | "popular" | "place">(null);
  useEffect(() => { setHome(asLive(store.home)); setPreviewNotice(store.settings.previewNotice); }, [store.home, store.settings.previewNotice]);
  const uploadInto = async (file: File | undefined) => {
    if (!file) return;
    try {
      const uploaded = await onUpload(file);
      setHome((current) => ({ ...current, heroImage: uploaded.url }));
    } catch {
      return;
    }
  };
  const setPromise = (index: number, patch: Partial<HomePromise>) => setHome((current) => ({
    ...current,
    promises: current.promises.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item),
  }));
  const save = (event: FormEvent) => { event.preventDefault(); onSave(home, previewNotice); };
  if (!panel) return <section className="home-studio">
    <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Accueil</h1>
    <p className="home-hint">Choisissez une partie de la page. Chaque carte ouvre uniquement ce qu’il faut modifier.</p>
    <div className="home-studio-grid">
      <button type="button" className="home-studio-card" onClick={() => setPanel("notice")}><span>01</span><strong>Annonce</strong><p>{previewNotice ? "Visible" : "Masquée"} · {home.announcement.fr}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("hero")}><span>02</span><strong>Image du hero</strong><p>{home.heroImage ? "Une image de fond est en place." : "Aucune image."}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("promises")}><span>03</span><strong>Promesses</strong><p>{home.promises.map((item) => item.title.fr).join(" · ")}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("about")}><span>04</span><strong>À propos</strong><p>{home.about[0]?.fr || "Texte à rédiger."}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("new")}><span>05</span><strong>Nouvelle collection</strong><p>{home.newCollectionIds.length ? `${home.newCollectionIds.length} pièce${home.newCollectionIds.length > 1 ? "s" : ""} choisie${home.newCollectionIds.length > 1 ? "s" : ""}` : "Sélection automatique"}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("popular")}><span>06</span><strong>Pièces appréciées</strong><p>{home.popularIds.length ? `${home.popularIds.length} pièce${home.popularIds.length > 1 ? "s" : ""} choisie${home.popularIds.length > 1 ? "s" : ""}` : "Sélection automatique"}</p></button>
      <button type="button" className="home-studio-card" onClick={() => setPanel("place")}><span>07</span><strong>Lieu</strong><p>{home.location.line1}</p></button>
    </div>
  </section>;
  return <form onSubmit={save}>
    <button type="button" className="button-outline admin-back-button" onClick={() => setPanel(null)}>Retour à l’accueil</button>
    {panel === "notice" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Annonce</h1>
      <label className="admin-row"><span>Afficher l’annonce d’aperçu</span><input type="checkbox" checked={previewNotice} onChange={(event) => setPreviewNotice(event.target.checked)} data-testid="input-preview-notice" /></label>
      <TextFields label="Annonce" value={home.announcement} onChange={(announcement) => setHome({ ...home, announcement })} />
    </>}
    {panel === "hero" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Image du hero</h1>
      <p className="home-hint">Le diaporama affiche les catégories. Cette image sert de fond lorsqu’une catégorie n’a pas encore de photo.</p>
      {home.heroImage && <img className="home-hero-preview" src={home.heroImage} alt="" />}
      <div className="form-field"><label>Image</label><input type="file" accept="image/*" onChange={(event) => uploadInto(event.target.files?.[0])} /></div>
      <TextFields label="Titre de repli" value={home.heroTitle} onChange={(heroTitle) => setHome({ ...home, heroTitle })} />
      <div className="form-field"><label htmlFor="hero-link">Lien du bouton</label><select id="hero-link" value={home.heroHref} onChange={(event) => setHome({ ...home, heroHref: event.target.value })}>{store.categories.map((category) => <option key={category.id} value={`/collections/${category.slug}`}>{category.name.fr}</option>)}</select></div>
    </>}
    {panel === "promises" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Promesses</h1>
      {home.promises.map((item, index) => <div className="admin-card" key={index}>
        <h2>0{index + 1}</h2>
        <TextFields label="Titre" value={item.title} onChange={(title) => setPromise(index, { title })} />
        <TextFields label="Texte" value={item.text} onChange={(text) => setPromise(index, { text })} />
      </div>)}
    </>}
    {panel === "about" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>À propos</h1>
      {home.about.map((paragraph, index) => <TextFields key={index} label={`Paragraphe ${index + 1}`} value={paragraph} onChange={(next) => setHome({ ...home, about: home.about.map((item, itemIndex) => itemIndex === index ? next : item) })} />)}
    </>}
    {panel === "new" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Nouvelle collection</h1>
      <ProductPicks label="Pièces mises en avant" ids={home.newCollectionIds} products={store.products} categories={store.categories} onChange={(newCollectionIds) => setHome((current) => ({ ...current, newCollectionIds }))} />
    </>}
    {panel === "place" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Lieu</h1>
      <p className="home-hint">Ces textes apparaissent sur la page Contact. La recherche Google Maps place l’épingle et le bouton « Ouvrir la carte ».</p>
      <div className="form-field"><label htmlFor="place-line-1">Adresse, ligne 1</label><input id="place-line-1" value={home.location.line1} onChange={(event) => setHome((current) => ({ ...current, location: { ...current.location, line1: event.target.value } }))} /></div>
      <div className="form-field"><label htmlFor="place-line-2">Adresse, ligne 2</label><input id="place-line-2" value={home.location.line2} onChange={(event) => setHome((current) => ({ ...current, location: { ...current.location, line2: event.target.value } }))} /></div>
      <div className="form-field"><label htmlFor="place-map">Recherche Google Maps</label><input id="place-map" value={home.location.mapQuery} onChange={(event) => setHome((current) => ({ ...current, location: { ...current.location, mapQuery: event.target.value } }))} /></div>
    </>}
    {panel === "popular" && <>
      <div className="eyebrow">PAGE D’ACCUEIL</div><h1>Pièces appréciées</h1>
      <ProductPicks label="Pièces mises en avant" ids={home.popularIds} products={store.products} categories={store.categories} onChange={(popularIds) => setHome((current) => ({ ...current, popularIds }))} />
    </>}
    <div className="admin-actions"><button type="button" className="button-outline" onClick={() => setPanel(null)}>Retour à l’accueil</button><button className="button-primary" data-testid="button-save-home">Enregistrer</button></div>
  </form>;
}

function CategoriesEditor({ store, onCreate, onUpdate, onDelete }: { store: Store; onCreate: (body: Omit<Category, "id">) => void; onUpdate: (id: string, body: Omit<Category, "id">) => void; onDelete: (id: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Omit<Category, "id">>({ parentId: null, slug: "", name: emptyText(), description: emptyText(), sortOrder: store.categories.length + 1 });
  const category = store.categories.find((item) => item.id === selected);
  const leave = () => { setSelected(null); setCreating(false); };
  const back = <button type="button" className="button-outline admin-back-button" onClick={leave}>Retour aux catégories</button>;
  if (creating) return <section>
    {back}
    <form className="admin-card" onSubmit={(event) => { event.preventDefault(); onCreate(draft); setDraft({ parentId: null, slug: "", name: emptyText(), description: emptyText(), sortOrder: store.categories.length + 1 }); setCreating(false); }}>
      <div className="eyebrow">CATALOGUE</div><h1>Nouvelle catégorie</h1>
      <CategoryFields value={draft} categories={store.categories} selfId="" onChange={setDraft} />
      <div className="admin-actions"><button type="button" className="button-outline" onClick={leave}>Retour aux catégories</button><button className="button-primary">Ajouter</button></div>
    </form>
  </section>;
  if (category) return <section>
    {back}
    <CategoryForm category={category} categories={store.categories} onUpdate={onUpdate} onBack={leave} onDelete={(id) => { onDelete(id); setSelected(null); }} />
  </section>;
  const needle = query.trim().toLocaleLowerCase();
  const visible = [...store.categories].sort((a, b) => a.sortOrder - b.sortOrder).filter((item) => {
    const haystack = `${item.name.fr} ${item.name.en} ${item.name.ar} ${item.slug}`.toLocaleLowerCase();
    return !needle || haystack.includes(needle);
  });
  return <section className="category-browser">
    <div className="product-browser-head">
      <div><div className="eyebrow">CATALOGUE</div><h1>Catégories</h1><p>{visible.length} sur {store.categories.length}</p></div>
      <button className="button-primary" onClick={() => setCreating(true)}>Nouvelle catégorie</button>
    </div>
    <div className="product-filters category-filters">
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Chercher une catégorie" aria-label="Chercher une catégorie" />
    </div>
    {!visible.length ? <p>Aucune catégorie ne correspond.</p> : <div className="admin-category-grid">{visible.map((item) => {
      const count = store.products.filter((product) => product.categoryId === item.id).length;
      const cover = store.products.find((product) => product.categoryId === item.id && product.images[0])?.images[0]?.published;
      const parent = store.categories.find((parentCategory) => parentCategory.id === item.parentId)?.name.fr;
      return <button key={item.id} type="button" className="admin-category-card" onClick={() => setSelected(item.id)}>
        <span className="admin-category-photo">{cover ? <img src={cover} alt="" /> : null}</span>
        <span className="admin-category-body">
          <span>{String(item.sortOrder).padStart(2, "0")}</span>
          <strong>{item.name.fr}</strong>
          <small>{item.name.en}{parent ? ` · ${parent}` : ""}</small>
          <em>{count} {count > 1 ? "produits" : "produit"}</em>
        </span>
      </button>;
    })}</div>}
  </section>;
}

function CategoryForm({ category, categories, onUpdate, onBack, onDelete }: { category: Category; categories: Category[]; onUpdate: (id: string, body: Omit<Category, "id">) => void; onBack: () => void; onDelete: (id: string) => void }) {
  const [value, setValue] = useState<Omit<Category, "id">>(category);
  useEffect(() => setValue(category), [category]);
  return <form className="admin-card" onSubmit={(event) => { event.preventDefault(); onUpdate(category.id, value); }}>
    <div className="eyebrow">CATALOGUE</div><h1>{category.name.fr}</h1>
    <CategoryFields value={value} categories={categories} selfId={category.id} onChange={setValue} />
    <div className="admin-actions"><button type="button" className="button-outline" onClick={onBack}>Retour aux catégories</button><button className="button-primary">Enregistrer</button><button type="button" className="button-outline" onClick={() => onDelete(category.id)}>Supprimer</button></div>
  </form>;
}

function CategoryFields({ value, categories, selfId, onChange }: { value: Omit<Category, "id">; categories: Category[]; selfId: string; onChange: (value: Omit<Category, "id">) => void }) {
  return <>
    <TextFields label="Nom" value={value.name} onChange={(name) => onChange({ ...value, name })} />
    <TextFields label="Description" value={value.description || emptyText()} onChange={(description) => onChange({ ...value, description })} />
    <div className="lang-grid">
      <div className="form-field"><label>Slug</label><input value={value.slug} onChange={(event) => onChange({ ...value, slug: event.target.value })} required /></div>
      <div className="form-field"><label>Parent</label><select value={value.parentId || ""} onChange={(event) => onChange({ ...value, parentId: event.target.value || null })}><option value="">Aucun</option>{categories.filter((item) => item.id !== selfId).map((item) => <option key={item.id} value={item.id}>{item.name.fr}</option>)}</select></div>
      <div className="form-field"><label>Ordre</label><input type="number" value={value.sortOrder} onChange={(event) => onChange({ ...value, sortOrder: Number(event.target.value) })} /></div>
    </div>
  </>;
}

function ProductsEditor({ store, id, open, onCreate, onUpdate, onDelete, onUpload, onDeleteImage }: {
  store: Store; id?: string; open: (id?: string) => void;
  onCreate: (body: Omit<Product, "id" | "images">) => void;
  onUpdate: (id: string, body: Omit<Product, "id" | "images">) => void;
  onDelete: (id: string) => void;
  onUpload: (id: string, file: File) => Promise<void>;
  onDeleteImage: (id: string) => void;
}) {
  const product = store.products.find((item) => item.id === id);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(0);
  useEffect(() => { setPage(0); }, [query, categoryId, status]);
  if (!id) {
    const categoryOrder = new Map(store.categories.map((category) => [category.id, category.sortOrder]));
    const categoryName = (category: string | null) => store.categories.find((item) => item.id === category)?.name.fr || "Sans catégorie";
    const needle = query.trim().toLocaleLowerCase();
    const filtered = store.products.filter((item) => {
      const haystack = `${item.title.fr} ${item.title.en} ${item.slug}`.toLocaleLowerCase();
      if (needle && !haystack.includes(needle)) return false;
      if (categoryId !== "all" && item.categoryId !== categoryId) return false;
      if (status === "published" && !item.published) return false;
      if (status === "hidden" && item.published) return false;
      return true;
    }).sort((a, b) => {
      const left = categoryOrder.get(a.categoryId || "") ?? 999;
      const right = categoryOrder.get(b.categoryId || "") ?? 999;
      if (left !== right) return left - right;
      return a.sortOrder - b.sortOrder || a.title.fr.localeCompare(b.title.fr);
    });
    const pageSize = 24;
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const safePage = Math.min(page, pages - 1);
    const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);
    return <section className="product-browser">
      <div className="product-browser-head">
        <div><div className="eyebrow">CATALOGUE</div><h1>Produits</h1><p>{filtered.length} sur {store.products.length}</p></div>
        <button className="button-primary" onClick={() => open("new")}>Nouveau produit</button>
      </div>
      <div className="product-filters">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Chercher un titre ou un slug" aria-label="Chercher un produit" />
        <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} aria-label="Filtrer par catégorie"><option value="all">Toutes les catégories</option>{store.categories.map((category) => <option key={category.id} value={category.id}>{category.parentId ? "— " : ""}{category.name.fr}</option>)}</select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filtrer par statut"><option value="all">Tous les statuts</option><option value="published">Publiés</option><option value="hidden">Masqués</option></select>
      </div>
      {!visible.length ? <p>Aucun produit ne correspond.</p> : <div className="product-list">{visible.map((item) => <button key={item.id} type="button" className="product-list-item" onClick={() => open(item.id)}>
        <span className="product-list-photo">{item.images[0] ? <img src={item.images[0].published} alt="" /> : null}</span>
        <span className="product-list-copy"><strong>{item.title.fr || item.slug}</strong><small>{categoryName(item.categoryId)} · {item.slug}</small></span>
        <span className="product-list-price">{item.compareAtPrice != null && item.compareAtPrice > item.price ? <s>{item.compareAtPrice}</s> : null}{item.price} USD</span>
        <span className={`admin-status${item.published ? " is-on" : ""}`}>{item.published ? "publié" : "masqué"}</span>
      </button>)}</div>}
      <div className="product-pager">
        <button type="button" className="button-outline" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>Précédent</button>
        <span>{safePage + 1} / {pages}</span>
        <button type="button" className="button-outline" disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)}>Suivant</button>
      </div>
    </section>;
  }
  if (id !== "new" && !product) return <section><h1>Produit introuvable</h1><Link href="/admin/products" className="button-outline admin-back-button">Retour aux produits</Link></section>;
  return <ProductForm product={product ?? null} categories={store.categories} onCreate={onCreate} onUpdate={onUpdate} onDelete={onDelete} onUpload={onUpload} onDeleteImage={onDeleteImage} />;
}

function ProductForm({ product, categories, onCreate, onUpdate, onDelete, onUpload, onDeleteImage }: {
  product: Product | null; categories: Category[];
  onCreate: (body: Omit<Product, "id" | "images">) => void;
  onUpdate: (id: string, body: Omit<Product, "id" | "images">) => void;
  onDelete: (id: string) => void;
  onUpload: (id: string, file: File) => Promise<void>;
  onDeleteImage: (id: string) => void;
}) {
  const [value, setValue] = useState<Omit<Product, "id" | "images">>(() => product ? (({ id: _id, images: _images, ...rest }) => rest)(product) : { slug: "", categoryId: null, price: 0, compareAtPrice: null, published: false, sortOrder: 0, tone: "mineral", title: emptyText(), subtitle: emptyText(), description: emptyText(), dimensions: "" });
  useEffect(() => { if (product) setValue((({ id: _id, images: _images, ...rest }) => rest)(product)); }, [product]);
  const save = (event: FormEvent) => { event.preventDefault(); if (product) onUpdate(product.id, value); else onCreate(value); };
  return <form onSubmit={save}>
    <Link href="/admin/products" className="button-outline admin-back-button">Retour aux produits</Link>
    <div className="eyebrow">PRODUIT</div><h1>{product ? product.title.fr : "Nouveau produit"}</h1>
    <TextFields label="Titre" value={value.title} onChange={(title) => setValue({ ...value, title })} />
    <TextFields label="Sous-titre" value={value.subtitle} onChange={(subtitle) => setValue({ ...value, subtitle })} />
    <TextFields label="Description" value={value.description} onChange={(description) => setValue({ ...value, description })} />
    <div className="lang-grid">
      <div className="form-field"><label>Slug</label><input value={value.slug} required onChange={(event) => setValue({ ...value, slug: event.target.value })} /></div>
      <div className="form-field"><label>Prix USD</label><input type="number" min={0} value={value.price} onChange={(event) => setValue({ ...value, price: Number(event.target.value) })} /></div>
      <div className="form-field"><label htmlFor="product-dimensions">Dimensions</label><input id="product-dimensions" value={value.dimensions || ""} placeholder="12 × 8 × 4 cm" onChange={(event) => setValue({ ...value, dimensions: event.target.value })} /></div>
      <div className="form-field"><label>Ancien prix USD</label><input type="number" min={0} value={value.compareAtPrice ?? ""} onChange={(event) => setValue({ ...value, compareAtPrice: event.target.value === "" ? null : Number(event.target.value) })} /></div>
      <div className="form-field"><label>Catégorie</label><select value={value.categoryId || ""} onChange={(event) => setValue({ ...value, categoryId: event.target.value || null })}><option value="">Aucune</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.parentId ? "— " : ""}{category.name.fr}</option>)}</select></div>
      <div className="form-field"><label>Ordre</label><input type="number" value={value.sortOrder} onChange={(event) => setValue({ ...value, sortOrder: Number(event.target.value) })} /></div>
      <div className="form-field"><label>Ton</label><select value={value.tone} onChange={(event) => setValue({ ...value, tone: event.target.value })}>{["mineral", "sand", "clay", "ivory", "stone", "navy"].map((tone) => <option key={tone}>{tone}</option>)}</select></div>
      <label className="admin-row"><span>Publié</span><input type="checkbox" checked={value.published} onChange={(event) => setValue({ ...value, published: event.target.checked })} /></label>
    </div>
    {product && <div className="admin-photos">{product.images.map((image) => <figure key={image.id}><img src={image.published} alt="" /><button type="button" onClick={() => onDeleteImage(image.id)}>Retirer</button></figure>)}<label className="button-outline">Ajouter une photo<input type="file" accept="image/*" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) onUpload(product.id, file); }} /></label></div>}
    <div className="admin-actions"><Link href="/admin/products" className="button-outline">Retour aux produits</Link><button className="button-primary" data-testid="button-save-product">Enregistrer</button>{product && <button type="button" className="button-outline" onClick={() => onDelete(product.id)}>Supprimer</button>}</div>
  </form>;
}

function WatermarkEditor({ store, onSave, onUpload }: { store: Store; onSave: (body: { previewNotice: boolean; watermarkCorner: string; watermarkOpacity: number }) => void; onUpload: (file: File) => void }) {
  const [corner, setCorner] = useState(store.settings.watermarkCorner);
  const [opacity, setOpacity] = useState(store.settings.watermarkOpacity);
  useEffect(() => { setCorner(store.settings.watermarkCorner); setOpacity(store.settings.watermarkOpacity); }, [store.settings]);
  const sample = store.products.find((product) => product.images.length)?.images[0]?.published;
  return <section>
    <div className="eyebrow">PHOTOS</div><h1>Filigrane</h1>
    <p>Le logo ou la signature est appliqué aux photos produit. Les images de l’accueil restent sans filigrane.</p>
    {store.settings.watermarkUrl && <img src={store.settings.watermarkUrl} alt="Logo ou signature" style={{ maxWidth: 180, background: "#fff", padding: 8 }} />}
    <div className="form-field"><label>Logo ou signature</label><input type="file" accept="image/*" data-testid="input-watermark" onChange={(event) => { const file = event.target.files?.[0]; if (file) onUpload(file); }} /></div>
    <form onSubmit={(event) => { event.preventDefault(); onSave({ previewNotice: store.settings.previewNotice, watermarkCorner: corner, watermarkOpacity: opacity }); }}>
      <div className="form-field"><label>Coin</label><select value={corner} onChange={(event) => setCorner(event.target.value)}>{corners.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
      <div className="form-field"><label>Opacité {Math.round(opacity * 100)}%</label><input type="range" min={0.15} max={1} step={0.01} value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} /></div>
      <button className="button-primary">Appliquer le placement</button>
    </form>
    <div className="watermark-sample admin-card">{sample ? <img src={`${sample}?v=${encodeURIComponent(store.settings.watermarkUrl || "")}`} alt="Exemple de photo produit" /> : <p>Ajoutez un produit avec une photo pour voir un exemple.</p>}</div>
  </section>;
}

function MessagesEditor({ messages, onStatus }: { messages: ContactMessage[]; onStatus: (id: string, status: string) => void }) {
  const labels: Record<string, string> = { new: "Nouveau", contacted: "Contacté", closed: "Fermé" };
  const when = (value: string) => new Date(value).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
  return <section>
    <div className="eyebrow">BOUTIQUE</div><h1>Messages</h1>
    <p>Les messages envoyés depuis la page Contact.</p>
    {!messages.length && <p>Aucun message pour le moment.</p>}
    {messages.map((item) => <article className="admin-card" key={item.id} data-testid={`message-${item.id}`}>
      <div className="admin-row"><strong>{item.name}</strong><span className="admin-status">{labels[item.status] || item.status}</span></div>
      <p>{item.email} · {when(item.createdAt)}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{item.message}</p>
      <div className="admin-actions">
        <button type="button" className="button-outline" onClick={() => onStatus(item.id, "contacted")}>Marquer contacté</button>
        <button type="button" className="button-outline" onClick={() => onStatus(item.id, "closed")}>Fermer</button>
      </div>
    </article>)}
  </section>;
}

function OrdersEditor({ orders, onStatus }: { orders: Order[]; onStatus: (id: string, status: string) => void }) {
  const labels: Record<string, string> = { new: "Nouvelle", contacted: "Contactée", closed: "Fermée" };
  return <section>
    <div className="eyebrow">BOUTIQUE</div><h1>Demandes</h1>
    {!orders.length && <p>Aucune demande pour le moment.</p>}
    {orders.map((order) => <article className="admin-card" key={order.id} data-testid={`order-${order.id}`}>
      <div className="admin-row"><strong>{order.name}</strong><span className="admin-status">{labels[order.status] || order.status}</span></div>
      <p>{order.email} · {order.phone} · {order.city}</p>
      {order.note && <p>{order.note}</p>}
      <ul>{order.lines.map((line) => <li key={line.id}>{line.quantity} × {line.title}{line.dimensions ? ` · ${line.dimensions}` : ""} — {line.unitPrice} USD</li>)}</ul>
      <div className="admin-actions">
        <button type="button" className="button-outline" onClick={() => onStatus(order.id, "contacted")}>Marquer contactée</button>
        <button type="button" className="button-outline" onClick={() => onStatus(order.id, "closed")}>Fermer</button>
      </div>
    </article>)}
  </section>;
}
