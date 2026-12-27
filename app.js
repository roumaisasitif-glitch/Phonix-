const W = "Adrar|أدرار;Chlef|الشلف;Laghouat|الأغواط;Oum El Bouaghi|أم البواقي;Batna|باتنة;Béjaïa|بجاية;Biskra|بسكرة;Béchar|بشار;Blida|البليدة;Bouira|البويرة;Tamanrasset|تمنراست;Tébessa|تبسة;Tlemcen|تلمسان;Tiaret|تيارت;Tizi Ouzou|تيزي وزو;Alger|الجزائر;Djelfa|الجلفة;Jijel|جيجل;Sétif|سطيف;Saïda|سعيدة;Skikda|سكيكدة;Sidi Bel Abbès|سيدي بلعباس;Annaba|عنابة;Guelma|قالمة;Constantine|قسنطينة;Médéa|المدية;Mostaganem|مستغانم;M'Sila|المسيلة;Mascara|معسكر;Ouargla|ورقلة;Oran|وهران;El Bayadh|البيض;Illizi|إليزي;Bordj Bou Arréridj|برج بوعريريج;Boumerdès|بومرداس;El Tarf|الطارف;Tindouf|تندوف;Tissemsilt|تيسمسيلت;El Oued|الوادي;Khenchela|خنشلة;Souk Ahras|سوق أهراس;Tipaza|تيبازة;Mila|ميلة;Aïn Defla|عين الدفلى;Naâma|النعامة;Aïn Témouchent|عين تموشنت;Ghardaïa|غرداية;Relizane|غليزان;Timimoun|تيميمون;Bordj Badji Mokhtar|برج باجي مختار;Ouled Djellal|أولاد جلال;Béni Abbès|بني عباس;In Salah|عين صالح;In Guezzam|عين قزام;Touggourt|تقرت;Djanet|جانت;El Mghair|المغير;El Menia|المنيعة;Aflou|أفلو;Barika|بريكة;El Kantara|القنطرة;Bir El Ater|بئر العاتر;El Aricha|العريشة;Ksar Chellala|قصر الشلالة;Aïn Ouessara|عين وسارة;Messaad|مسعد;Ksar El Boukhari|قصر البخاري;Bou Saâda|بوسعادة;El Abiodh Sidi Cheikh|الأبيض سيدي الشيخ".split(";").map((w) => w.split("|"));
const T = {
  ar: { home: "الرئيسية", sell: "بيع", me: "حسابي", search: "ابحث عن هاتف أو ولاية", brand: "الماركة", model: "الطراز", price: "السعر (دج)", city: "المدينة", phone: "الهاتف (05/06/07)", desc: "الوصف", photos: "الصور (1 إلى 3)", used: "مستعمل", new: "جديد", publish: "نشر", save: "حفظ", edit: "تعديل", del: "حذف", sure: "تأكيد حذف الإعلان؟", sold: "تم البيع", active: "إعادة عرض", call: "اتصال", login: "دخول", register: "إنشاء حساب", logout: "خروج", name: "الاسم", email: "البريد", password: "كلمة المرور (8 على الأقل)", empty: "لا توجد إعلانات", error: "تعذر تنفيذ العملية، تحقق من الحقول", da: "دج" },
  fr: { home: "Accueil", sell: "Vendre", me: "Compte", search: "Chercher un téléphone ou une wilaya", brand: "Marque", model: "Modèle", price: "Prix (DA)", city: "Ville", phone: "Téléphone (05/06/07)", desc: "Description", photos: "Photos (1 à 3)", used: "Occasion", new: "Neuf", publish: "Publier", save: "Enregistrer", edit: "Modifier", del: "Supprimer", sure: "Supprimer cette annonce ?", sold: "Vendu", active: "Réactiver", call: "Appeler", login: "Connexion", register: "Créer un compte", logout: "Déconnexion", name: "Nom", email: "E-mail", password: "Mot de passe (8 min.)", empty: "Aucune annonce", error: "Opération impossible, vérifiez les champs", da: "DA" },
};
let lang = localStorage.getItem("lang") || "ar", tab = "home", user = null, items = [], editing = null, q = "";
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const api = async (url, body) => {
  const r = await fetch("/api/" + url, body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};
const run = async (fn) => { $("note").textContent = ""; try { await fn(); } catch { $("note").textContent = T[lang].error; } };
const load = () => run(async () => { user = (await api("me")).user; items = await api("listings"); draw(); });
const shrink = async (file) => {
  const img = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(img.width, img.height));
  const c = el("canvas", { width: img.width * k, height: img.height * k });
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.7);
};
const field = (name, type = "text") => el("input", { name, type, placeholder: T[lang][name === "description" ? "desc" : name], value: editing?.[name] ?? "", required: true });
const select = (name, options) => { const s = el("select", { name }, ...options.map(([value, text]) => el("option", { value, textContent: text }))); if (editing) s.value = editing[name]; return s; };
const button = (text, onclick) => el("button", { type: "button", textContent: text, onclick });
const act = (l, action) => run(async () => { await api("action", { id: l.id, action }); await load(); });

function card(l) {
  const t = T[lang], w = W[l.wilaya - 1][lang === "ar" ? 1 : 0];
  return el("article", {},
    el("div", { className: "photos" }, ...l.images.map((src) => el("img", { src, alt: l.model }))),
    el("h2", { textContent: `${l.brand} ${l.model}` }),
    el("strong", { textContent: `${l.price.toLocaleString("fr-DZ")} ${t.da}` }),
    el("small", { textContent: `${t[l.condition]} · ${l.city} · ${w}${l.status === "sold" ? " · " + t.sold : ""}` }),
    el("p", { textContent: l.description }),
    el("a", { href: "tel:" + l.phone, textContent: t.call }),
    l.mine && button(t.edit, () => { editing = l; tab = "sell"; draw(); }),
    l.mine && button(l.status === "sold" ? t.active : t.sold, () => act(l, l.status === "sold" ? "active" : "sold")),
    l.mine && button(t.del, () => confirm(t.sure) && act(l, "delete")));
}
function authForm() {
  const t = T[lang];
  const form = el("form", {}, el("input", { name: "name", placeholder: t.name }), el("input", { name: "email", type: "email", placeholder: t.email }),
    el("input", { name: "password", type: "password", placeholder: t.password }));
  const send = (url) => run(async () => { await api(url, Object.fromEntries(new FormData(form))); tab = "me"; await load(); });
  form.append(button(t.login, () => send("login")), button(t.register, () => send("register")));
  return form;
}
function sellForm() {
  const t = T[lang];
  const files = el("input", { type: "file", accept: "image/*", multiple: true });
  const d = field("description"); d.required = false;
  const form = el("form", {}, el("label", { textContent: t.photos }, files), field("brand"), field("model"), field("price", "number"),
    select("condition", [["used", t.used], ["new", t.new]]), select("wilaya", W.map((w, i) => [i + 1, `${i + 1} - ${w[lang === "ar" ? 1 : 0]}`])),
    field("city"), field("phone", "tel"), d, el("button", { textContent: editing ? t.save : t.publish }));
  form.onsubmit = (e) => {
    e.preventDefault();
    run(async () => {
      const images = files.files.length ? await Promise.all([...files.files].slice(0, 3).map(shrink)) : editing?.images;
      await api("listings", { ...Object.fromEntries(new FormData(form)), images, id: editing?.id });
      editing = null; tab = "me"; await load();
    });
  };
  return form;
}
function list() {
  const box = el("div");
  const fill = () => {
    const found = items.filter((l) => (tab === "me" ? l.mine : l.status === "active") && `${l.brand} ${l.model} ${W[l.wilaya - 1].join(" ")}`.toLowerCase().includes(q.toLowerCase()));
    box.replaceChildren(...(found.length ? found.map(card) : [el("p", { textContent: T[lang].empty })]));
  };
  fill();
  return [tab === "home" && el("input", { placeholder: T[lang].search, value: q, oninput: (e) => { q = e.target.value; fill(); } }),
    tab === "me" && el("h2", { textContent: user.name }),
    tab === "me" && button(T[lang].logout, () => run(async () => { await api("logout", {}); tab = "home"; await load(); })), box].filter(Boolean);
}
function draw() {
  const t = T[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("lang").textContent = lang === "ar" ? "Français" : "العربية";
  $("view").replaceChildren(...(tab !== "home" && !user ? [authForm()] : tab === "sell" ? [sellForm()] : list()));
  $("nav").replaceChildren(...["home", "sell", "me"].map((k) => Object.assign(button(t[k], () => { tab = k; editing = null; draw(); }), { className: tab === k ? "on" : "" })));
}
$("lang").onclick = () => { lang = lang === "ar" ? "fr" : "ar"; localStorage.setItem("lang", lang); draw(); };
load();
