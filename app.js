const W = "Adrar|أدرار;Chlef|الشلف;Laghouat|الأغواط;Oum El Bouaghi|أم البواقي;Batna|باتنة;Béjaïa|بجاية;Biskra|بسكرة;Béchar|بشار;Blida|البليدة;Bouira|البويرة;Tamanrasset|تمنراست;Tébessa|تبسة;Tlemcen|تلمسان;Tiaret|تيارت;Tizi Ouzou|تيزي وزو;Alger|الجزائر;Djelfa|الجلفة;Jijel|جيجل;Sétif|سطيف;Saïda|سعيدة;Skikda|سكيكدة;Sidi Bel Abbès|سيدي بلعباس;Annaba|عنابة;Guelma|قالمة;Constantine|قسنطينة;Médéa|المدية;Mostaganem|مستغانم;M'Sila|المسيلة;Mascara|معسكر;Ouargla|ورقلة;Oran|وهران;El Bayadh|البيض;Illizi|إليزي;Bordj Bou Arréridj|برج بوعريريج;Boumerdès|بومرداس;El Tarf|الطارف;Tindouf|تندوف;Tissemsilt|تيسمسيلت;El Oued|الوادي;Khenchela|خنشلة;Souk Ahras|سوق أهراس;Tipaza|تيبازة;Mila|ميلة;Aïn Defla|عين الدفلى;Naâma|النعامة;Aïn Témouchent|عين تموشنت;Ghardaïa|غرداية;Relizane|غليزان;Timimoun|تيميمون;Bordj Badji Mokhtar|برج باجي مختار;Ouled Djellal|أولاد جلال;Béni Abbès|بني عباس;In Salah|عين صالح;In Guezzam|عين قزام;Touggourt|تقرت;Djanet|جانت;El Mghair|المغير;El Menia|المنيعة;Aflou|أفلو;Barika|بريكة;El Kantara|القنطرة;Bir El Ater|بئر العاتر;El Aricha|العريشة;Ksar Chellala|قصر الشلالة;Aïn Ouessara|عين وسارة;Messaad|مسعد;Ksar El Boukhari|قصر البخاري;Bou Saâda|بوسعادة;El Abiodh Sidi Cheikh|الأبيض سيدي الشيخ".split(";").map((w) => w.split("|"));
const L = ["ar", "fr", "en"];
const CATS = ["الهواتف الذكية|Smartphones|Smartphones", "الحواسيب|Ordinateurs|Computers", "قطع الحاسوب|Composants PC|PC components", "لوحات المفاتيح والفأرة|Claviers et souris|Keyboards and mice", "السماعات|Casques et écouteurs|Headphones", "الساعات الذكية|Montres connectées|Smartwatches", "الشواحن والكابلات|Chargeurs et câbles|Chargers and cables", "إكسسوارات الهاتف|Accessoires téléphone|Phone accessories", "السكوترات الكهربائية|Trottinettes électriques|Electric scooters", "إكسسوارات الألعاب|Accessoires gaming|Gaming accessories", "إلكترونيات أخرى|Autre électronique|Other electronics"].map((c) => c.split("|"));
const S = `home|الرئيسية|Accueil|Home
cats|الفئات|Catégories|Categories
sell|أضف|Ajouter|Add
favs|المفضلة|Favoris|Favorites
me|حسابي|Profil|Profile
search|ابحث بالاسم أو الماركة أو المكان|Nom, marque ou lieu|Name, brand or place
title|عنوان الإعلان|Titre|Title
category|الفئة|Catégorie|Category
brand|الماركة|Marque|Brand
model|الطراز|Modèle|Model
price|السعر|Prix|Price
city|المدينة والبلد|Ville et pays|City and country
wilaya|الولاية (للجزائر)|Wilaya (Algérie)|Wilaya (Algeria)
phone|رقم الهاتف|Téléphone|Phone
delivery|التوصيل (اختياري)|Livraison (facultatif)|Delivery (optional)
description|الوصف|Description|Description
photos|الصور (1 إلى 3)|Photos (1 à 3)|Photos (1 to 3)
new|جديد|Neuf|New
likenew|كالجديد|Comme neuf|Like new
used|مستعمل|Occasion|Used
publish|حفظ ونشر|Publier|Publish
edit|تعديل|Modifier|Edit
del|حذف|Supprimer|Delete
sure|تأكيد الحذف النهائي؟|Supprimer définitivement ?|Delete permanently?
sold|تم البيع|Vendu|Sold
paused|متوقف|En pause|Paused
pause|إيقاف|Pause|Pause
active|إعادة عرض|Réactiver|Reactivate
call|اتصال|Appeler|Call
fav|مفضلة|Favori|Favorite
report|إبلاغ|Signaler|Report
why|سبب البلاغ|Motif du signalement|Reason for report
sent|تم إرسال البلاغ|Signalement envoyé|Report sent
min|أدنى سعر|Prix min|Min price
max|أعلى سعر|Prix max|Max price
newest|الأحدث|Plus récents|Newest
cheap|الأرخص|Moins chers|Cheapest
dear|الأغلى|Plus chers|Most expensive
all|الكل|Tout|All
clear|مسح الفلاتر|Effacer les filtres|Clear filters
login|دخول|Connexion|Log in
register|إنشاء حساب|Créer un compte|Sign up
logout|خروج|Déconnexion|Log out
name|الاسم|Nom|Name
email|البريد|E-mail|Email
password|كلمة المرور (8 على الأقل)|Mot de passe (8 min.)|Password (8+)
empty|لا توجد إعلانات|Aucune annonce|No listings
error|تعذر تنفيذ العملية، تحقق من الحقول|Échec, vérifiez les champs|Failed, check the fields
about|Market Zone منصة تربط البائعين بالمشترين، ولا تملك المنتجات ولا تتحقق من البائعين.|Market Zone met en relation acheteurs et vendeurs. Elle ne possède pas les produits et ne vérifie pas les vendeurs.|Market Zone connects buyers and sellers. It does not own the products or verify sellers.`.split("\n").map((r) => r.split("|"));
let lang = localStorage.getItem("lang") || "ar", tab = "home", user = null, items = [], editing = null, f = {}, open = +new URLSearchParams(location.search).get("ad") || 0, chat = null, msgs = [], reports = [];
const tr = (s) => s.split("|")[L.indexOf(lang)];
const T = () => Object.fromEntries(S.map((r) => [r[0], r[L.indexOf(lang) + 1]]));
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const api = async (url, body) => {
  const r = await fetch("/api/" + url, body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};
const run = async (fn) => { $("note").textContent = ""; try { await fn(); } catch { $("note").textContent = T().error; } };
const load = () => run(async () => { user = (await api("me")).user; items = await api("listings"); draw(); });
const send = (url, body) => run(async () => { await api(url, body); await load(); });
const shrink = async (file) => {
  const img = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(img.width, img.height));
  const c = el("canvas", { width: img.width * k, height: img.height * k });
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.7);
};
const button = (text, onclick) => el("button", { type: "button", textContent: text, onclick });
const select = (name, options, value) => { const s = el("select", { name, ariaLabel: name }, ...options.map(([v, t]) => el("option", { value: v, textContent: t }))); if (value !== undefined) s.value = value; return s; };
const input = (name, type, value = "", required = true) => el("input", { name, type, placeholder: T()[name], value, required });
const catOptions = () => CATS.map((c, i) => [i, c[L.indexOf(lang)]]);
const wOptions = () => W.map((w, i) => [i + 1, `${i + 1} - ${w[lang === "ar" ? 1 : 0]}`]);
const place = (l) => [l.city, l.wilaya ? W[l.wilaya - 1][lang === "ar" ? 1 : 0] : ""].filter(Boolean).join(" · ");

function card(l) {
  return el("article", { className: "mini", onclick: () => { open = l.id; draw(); scrollTo(0, 0); } },
    el("img", { src: l.images[0], alt: l.title, loading: "lazy" }), el("h3", { textContent: l.title }),
    el("strong", { textContent: `${l.price.toLocaleString("fr-FR")} ${l.currency}` }), el("small", { textContent: place(l) }));
}
function whatsapp(l) {
  const p = l.phone.startsWith("+") ? l.phone.slice(1) : l.phone.startsWith("0") && l.currency === "DZD" ? "213" + l.phone.slice(1) : "";
  return p && el("a", { href: `https://wa.me/${p}?text=${encodeURIComponent("Market Zone: " + l.title)}`, target: "_blank", rel: "noopener", textContent: "WhatsApp" });
}
const share = async (l) => {
  const url = `${location.origin}/?ad=${l.id}`;
  try { if (navigator.share) await navigator.share({ title: l.title, url }); else { await navigator.clipboard.writeText(url); $("note").textContent = url; } } catch {}
};
function detail(l) {
  const t = T();
  return el("article", {},
    el("div", { className: "photos" }, ...l.images.map((src) => el("img", { src, alt: l.title, loading: "lazy" }))),
    el("h2", { textContent: l.title }),
    el("strong", { textContent: `${l.price.toLocaleString("fr-FR")} ${l.currency}` }),
    el("small", { textContent: [CATS[l.category][L.indexOf(lang)], t[l.condition], place(l), l.seller, l.status !== "active" && t[l.status]].filter(Boolean).join(" · ") }),
    el("p", { textContent: [l.brand, l.model, l.description, l.delivery].filter(Boolean).join(" — ") }),
    el("a", { href: "tel:" + l.phone, textContent: t.call }), whatsapp(l),
    !l.mine && button(tr("مراسلة البائع|Écrire au vendeur|Message seller"), () => { if (!user) { open = 0; return go("me"); } chat = { listing: l.id, title: l.title }; openChat(); }),
    l.status === "active" && button(tr("مشاركة|Partager|Share"), () => share(l)),
    button((l.fav ? "♥ " : "♡ ") + t.fav, () => user ? send("favorite", { id: l.id, on: !l.fav }) : go("me")),
    !l.mine && button(t.report, () => { if (!user) return go("me"); const reason = prompt(t.why); if (reason) run(async () => { await api("report", { id: l.id, reason }); $("note").textContent = t.sent; }); }),
    l.mine && button(t.edit, () => { editing = l; open = 0; tab = "sell"; draw(); }),
    l.mine && button(l.status === "active" ? t.pause : t.active, () => send("action", { id: l.id, action: l.status === "active" ? "paused" : "active" })),
    l.mine && l.status !== "sold" && button(t.sold, () => send("action", { id: l.id, action: "sold" })),
    l.mine && button(t.del, () => confirm(t.sure) && send("action", { id: l.id, action: "delete" })));
}
function authForm() {
  const t = T();
  const form = el("form", {}, input("name", "text", "", false), input("email", "email"), input("password", "password"));
  const go2 = (url) => run(async () => { await api(url, Object.fromEntries(new FormData(form))); await load(); });
  const forgot = button(tr("نسيت كلمة السر؟|Mot de passe oublié ?|Forgot password?"), () => run(async () => {
    const email = form.elements.email.value;
    if (!email) return form.elements.email.focus();
    await api("forgot", { email });
    const code = prompt(tr("الرمز الذي وصل إلى بريدك|Code reçu par e-mail|Code from your email"));
    const password = code && prompt(t.password);
    if (password) { await api("reset", { email, code, password }); $("note").textContent = "✓"; }
  }));
  form.append(button(t.login, () => go2("login")), button(t.register, () => go2("register")), forgot);
  return form;
}
function sellForm() {
  const t = T(), e = editing || {};
  const files = el("input", { type: "file", accept: "image/*", multiple: true });
  const form = el("form", {}, el("label", { textContent: t.photos }, files), input("title", "text", e.title), select("category", catOptions(), e.category),
    input("brand", "text", e.brand, false), input("model", "text", e.model, false), input("price", "number", e.price),
    select("currency", ["DZD", "EUR", "USD"].map((c) => [c, c]), e.currency), select("condition", ["new", "likenew", "used"].map((c) => [c, t[c]]), e.condition),
    select("wilaya", [[0, t.wilaya], ...wOptions()], e.wilaya), input("city", "text", e.city), input("phone", "tel", e.phone),
    input("delivery", "text", e.delivery, false), el("textarea", { name: "description", placeholder: t.description, value: e.description || "" }), el("button", { textContent: t.publish }));
  const A = { ar: ["✨ تحليل بالذكاء الاصطناعي", "اختر صورة أولًا", "جارٍ التحليل…", "تعذر التحليل، حاول لاحقًا", "تُرسل الصور إلى Google لتحليلها. راجع النتيجة، فقد تخطئ."],
    fr: ["✨ Analyser avec l’IA", "Choisissez d’abord une photo", "Analyse…", "Analyse impossible, réessayez plus tard", "Les photos sont envoyées à Google. Vérifiez le résultat, il peut être faux."],
    en: ["✨ Analyse with AI", "Choose a photo first", "Analysing…", "Analysis failed, try later", "Photos are sent to Google. Check the result, it can be wrong."] }[lang];
  const result = el("p", { textContent: A[4] });
  const ai = button(A[0], async () => {
    const images = files.files.length ? await Promise.all([...files.files].slice(0, 3).map(shrink)) : editing?.images;
    if (!images) { result.textContent = A[1]; return; }
    ai.disabled = true; result.textContent = A[2];
    try {
      const x = form.elements;
      const out = await api("analyze", { images, lang, title: x.title.value, brand: x.brand.value, model: x.model.value });
      if (!x.title.value) { x.title.value = out.title; x.category.value = out.category; }
      if (!x.description.value) x.description.value = out.description;
      result.textContent = [out.description, ...out.checks.map((c) => "• " + c), A[4]].join("\n");
    } catch { result.textContent = A[3]; }
    ai.disabled = false;
  });
  result.style.whiteSpace = "pre-line";
  files.parentNode.after(ai, result);
  form.onsubmit = (ev) => {
    ev.preventDefault();
    run(async () => {
      const images = files.files.length ? await Promise.all([...files.files].slice(0, 3).map(shrink)) : editing?.images;
      await api("listings", { ...Object.fromEntries(new FormData(form)), images, id: editing?.id });
      editing = null; tab = "me"; await load();
    });
  };
  return form;
}
function list() {
  const t = T(), box = el("div", { className: "grid" });
  const fill = () => {
    let found = items.filter((l) => (tab === "me" ? l.mine : l.status === "active") && (tab !== "favs" || l.fav));
    if (tab === "home") {
      const q = (f.q || "").toLowerCase();
      found = found.filter((l) => `${l.title} ${l.brand} ${l.model} ${l.city} ${l.wilaya ? W[l.wilaya - 1].join(" ") : ""}`.toLowerCase().includes(q) &&
        ["category", "condition", "currency", "wilaya"].every((k) => !f[k] || String(l[k]) === f[k]) &&
        (!f.min || l.price >= +f.min) && (!f.max || l.price <= +f.max));
      if (f.sort) found.sort((a, b) => (f.sort === "cheap" ? a.price - b.price : b.price - a.price));
    }
    box.replaceChildren(...(found.length ? found.map(card) : [el("p", { textContent: t.empty })]));
  };
  fill();
  const bind = (node, key) => { node.value = f[key] || ""; node.oninput = () => { f[key] = node.value; fill(); }; return node; };
  const any = (label) => [["", label]];
  const filters = tab === "home" && el("div", { className: "filters" },
    bind(el("input", { placeholder: t.search }), "q"), bind(select("category", [...any(t.category), ...catOptions()]), "category"),
    bind(select("condition", [...any(t.all), ...["new", "likenew", "used"].map((c) => [c, t[c]])]), "condition"),
    bind(select("wilaya", [...any(t.wilaya), ...wOptions()]), "wilaya"), bind(select("currency", [...any(t.price), ["DZD", "DZD"], ["EUR", "EUR"], ["USD", "USD"]]), "currency"),
    bind(el("input", { type: "number", placeholder: t.min }), "min"), bind(el("input", { type: "number", placeholder: t.max }), "max"),
    bind(select("sort", [...any(t.newest), ["cheap", t.cheap], ["dear", t.dear]]), "sort"), button(t.clear, () => { f = {}; draw(); }));
  return [filters, tab === "me" && el("h2", { textContent: user.name }),
    tab === "me" && button(tr("الرسائل|Messages|Messages"), () => { chat = null; openChat(); }),
    tab === "me" && user.admin && button(tr("الإدارة (البلاغات)|Administration|Admin reports"), openAdmin),
    tab === "me" && button(t.logout, () => run(async () => { await api("logout", {}); tab = "home"; await load(); })), box,
    tab === "home" && el("small", { textContent: t.about })].filter(Boolean);
}
function go(k) { tab = k; editing = null; open = 0; draw(); }
const openChat = () => run(async () => { msgs = await api("messages"); tab = "chat"; open = 0; draw(); });
const openAdmin = () => run(async () => { reports = await api("admin"); tab = "admin"; draw(); });
const same = (a, b) => a.listing_id === b.listing && (!b.other || a.other === b.other);
function chatView() {
  if (!chat) {
    const last = new Map(msgs.map((m) => [m.listing_id + ":" + m.other, m]));
    return [...last.values()].reverse().map((m) => button(`${m.name} · ${m.title}: ${m.body.slice(0, 30)}`, () => { chat = { listing: m.listing_id, other: m.other, title: m.title }; draw(); }));
  }
  const box = el("div", { className: "chat" });
  const fill = () => box.replaceChildren(...msgs.filter((m) => same(m, chat)).map((m) => el("p", { className: m.mine ? "mine" : "", textContent: m.body, title: new Date(m.at).toLocaleString() })));
  const text = el("input", { placeholder: tr("اكتب رسالة|Votre message|Your message"), maxLength: 500, required: true });
  const form = el("form", {}, text, el("button", { textContent: tr("إرسال|Envoyer|Send") }));
  form.onsubmit = (e) => { e.preventDefault(); run(async () => { await api("messages", { listing: chat.listing, to: chat.other, body: text.value }); text.value = ""; msgs = await api("messages"); fill(); }); };
  fill();
  const timer = setInterval(async () => { if (!box.isConnected) return clearInterval(timer); try { msgs = await api("messages"); fill(); } catch {} }, 5000);
  return [el("h2", { textContent: chat.title }), box, form];
}
const adminView = () => reports.length ? reports.map((r) => el("article", {}, el("h3", { textContent: r.title }), el("p", { textContent: r.reasons }),
  button(T().del, () => confirm(T().sure) && run(async () => { await api("admin", { id: r.id, action: "delete" }); await openAdmin(); })),
  button(tr("تجاهل|Ignorer|Dismiss"), () => run(async () => { await api("admin", { id: r.id, action: "dismiss" }); await openAdmin(); })))) : [el("p", { textContent: "—" })];
function detailView() {
  const box = el("div");
  const show = (l) => box.replaceChildren(l ? detail(l) : el("p", { textContent: T().empty }));
  const l = items.find((x) => x.id === open);
  if (l) show(l); else run(async () => show((await api("listings?id=" + open))[0]));
  return [button("← " + T().home, () => { open = 0; history.replaceState(null, "", "/"); draw(); }), box];
}
function draw() {
  const t = T();
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("lang").textContent = { ar: "Français", fr: "English", en: "العربية" }[lang];
  const view = tab === "cats" ? CATS.map((c, i) => button(c[L.indexOf(lang)], () => { f = { category: String(i) }; go("home"); }))
    : ["sell", "favs", "me"].includes(tab) && !user ? [authForm()] : tab === "sell" ? [sellForm()] : list();
  $("view").replaceChildren(...(open ? detailView() : tab === "chat" ? chatView() : tab === "admin" ? adminView() : view));
  $("nav").replaceChildren(...["home", "cats", "sell", "favs", "me"].map((k) => Object.assign(button(t[k], () => go(k)), { className: (tab === k ? "on " : "") + k })));
}
$("lang").onclick = () => { lang = L[(L.indexOf(lang) + 1) % 3]; localStorage.setItem("lang", lang); draw(); };
load();
