const express = require("express"), bcrypt = require("bcryptjs"), crypto = require("crypto"), path = require("path");
const { Pool } = require("pg");
const { DATABASE_URL, SESSION_SECRET, PORT = 3000 } = process.env;
if (!DATABASE_URL || !SESSION_SECRET || SESSION_SECRET.length < 24) throw new Error("Set DATABASE_URL and SESSION_SECRET (24+ characters)");
const db = new Pool({ connectionString: DATABASE_URL });
const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "2mb" }));

const sign = (v) => crypto.createHmac("sha256", SESSION_SECRET).update(v).digest("base64url");
const userId = (req) => {
  const m = /(?:^|; )px=(\d+)\.(\d+)\.([\w-]+)/.exec(req.headers.cookie || "");
  if (!m || Number(m[2]) < Date.now()) return 0;
  const good = Buffer.from(sign(`${m[1]}.${m[2]}`)), got = Buffer.from(m[3]);
  return good.length === got.length && crypto.timingSafeEqual(good, got) ? Number(m[1]) : 0;
};
const login = (req, res, id) => {
  const v = `${id}.${Date.now() + 30 * 864e5}`;
  res.cookie("px", `${v}.${sign(v)}`, { httpOnly: true, sameSite: "lax", secure: req.secure, maxAge: 30 * 864e5, encode: String });
};
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => { console.error(e); res.status(500).json({ error: "server" }); });
const auth = (fn) => wrap(async (req, res) => {
  req.uid = userId(req);
  return req.uid ? fn(req, res) : res.status(401).json({ error: "auth" });
});
const tries = new Map();
const limited = (req) => {
  const now = Date.now(), t = tries.get(req.ip);
  const n = t && t.until > now ? t : { c: 0, until: now + 9e5 };
  n.c++; tries.set(req.ip, n);
  return n.c > 20;
};

app.post("/api/register", wrap(async (req, res) => {
  if (limited(req)) return res.status(429).json({ error: "wait" });
  const { name = "", email = "", password = "" } = req.body;
  if (String(name).trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email) || String(password).length < 8) return res.status(400).json({ error: "invalid" });
  const r = await db.query("INSERT INTO users(name,email,password) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id",
    [String(name).trim().slice(0, 40), String(email).toLowerCase(), await bcrypt.hash(String(password), 12)]);
  if (!r.rows[0]) return res.status(409).json({ error: "exists" });
  login(req, res, r.rows[0].id); res.json({ ok: true });
}));
app.post("/api/login", wrap(async (req, res) => {
  if (limited(req)) return res.status(429).json({ error: "wait" });
  const r = await db.query("SELECT id,password FROM users WHERE email=$1", [String(req.body.email || "").toLowerCase()]);
  if (!r.rows[0] || !(await bcrypt.compare(String(req.body.password || ""), r.rows[0].password))) return res.status(401).json({ error: "wrong" });
  login(req, res, r.rows[0].id); res.json({ ok: true });
}));
app.post("/api/logout", (req, res) => { res.clearCookie("px"); res.json({ ok: true }); });
app.get("/api/me", wrap(async (req, res) => {
  const r = await db.query("SELECT name FROM users WHERE id=$1", [userId(req)]);
  res.json({ user: r.rows[0] || null });
}));

app.get("/api/listings", wrap(async (req, res) => {
  const r = await db.query(`SELECT l.id,title,category,brand,model,price,currency,condition,wilaya,city,phone,delivery,description,status,images,
    u.name AS seller, owner_id=$1 AS mine, EXISTS(SELECT 1 FROM favorites f WHERE f.listing_id=l.id AND f.user_id=$1) AS fav
    FROM listings l JOIN users u ON u.id=owner_id WHERE status='active' OR owner_id=$1 ORDER BY l.id DESC LIMIT 60`, [userId(req)]);
  res.json(r.rows);
}));
const COLS = "title,category,brand,model,price,currency,condition,wilaya,city,phone,delivery,description,images".split(",");
const clean = (b) => {
  const s = (v, n) => String(v || "").trim().slice(0, n);
  const d = { title: s(b.title, 80), category: Number(b.category), brand: s(b.brand, 30), model: s(b.model, 50), price: Number(b.price),
    currency: b.currency, condition: b.condition, wilaya: Number(b.wilaya) || 0, city: s(b.city, 60), phone: s(b.phone, 16),
    delivery: s(b.delivery, 120), description: s(b.description, 1000), images: b.images };
  const ok = d.title.length >= 3 && Number.isInteger(d.category) && d.category >= 0 && d.category <= 10 &&
    Number.isInteger(d.price) && d.price > 0 && d.price <= 100000000 && ["DZD", "EUR", "USD"].includes(d.currency) &&
    ["new", "likenew", "used"].includes(d.condition) && Number.isInteger(d.wilaya) && d.wilaya >= 0 && d.wilaya <= 69 &&
    d.city && /^\+?\d{8,15}$/.test(d.phone) && Array.isArray(d.images) && d.images.length >= 1 && d.images.length <= 3 &&
    d.images.every((i) => typeof i === "string" && i.length < 400000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i));
  if (ok) d.images = JSON.stringify(d.images);
  return ok ? COLS.map((k) => d[k]) : null;
};
app.post("/api/listings", auth(async (req, res) => {
  const d = clean(req.body);
  if (!d) return res.status(400).json({ error: "invalid" });
  const id = Number(req.body.id) || 0, n = COLS.length;
  const r = id
    ? await db.query(`UPDATE listings SET ${COLS.map((k, i) => `${k}=$${i + 1}`)} WHERE id=$${n + 1} AND owner_id=$${n + 2}`, [...d, id, req.uid])
    : await db.query(`INSERT INTO listings(${COLS},owner_id) VALUES(${[...COLS, 0].map((_, i) => "$" + (i + 1))})`, [...d, req.uid]);
  return r.rowCount ? res.json({ ok: true }) : res.status(403).json({ error: "forbidden" });
}));
app.post("/api/favorite", auth(async (req, res) => {
  const { id, on } = req.body;
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid" });
  await db.query(on ? "INSERT INTO favorites SELECT $1,id FROM listings WHERE id=$2 ON CONFLICT DO NOTHING"
    : "DELETE FROM favorites WHERE user_id=$1 AND listing_id=$2", [req.uid, id]);
  res.json({ ok: true });
}));
app.post("/api/report", auth(async (req, res) => {
  const { id, reason } = req.body;
  if (!Number.isInteger(id) || !String(reason || "").trim()) return res.status(400).json({ error: "invalid" });
  await db.query("INSERT INTO reports SELECT $1,id,$3 FROM listings WHERE id=$2 ON CONFLICT DO NOTHING",
    [req.uid, id, String(reason).trim().slice(0, 300)]);
  res.json({ ok: true });
}));
app.post("/api/action", auth(async (req, res) => {
  const { id, action } = req.body;
  if (!Number.isInteger(id) || !["delete", "sold", "active", "paused"].includes(action)) return res.status(400).json({ error: "invalid" });
  const r = action === "delete"
    ? await db.query("DELETE FROM listings WHERE id=$1 AND owner_id=$2", [id, req.uid])
    : await db.query("UPDATE listings SET status=$3 WHERE id=$1 AND owner_id=$2", [id, req.uid, action]);
  return r.rowCount ? res.json({ ok: true }) : res.status(403).json({ error: "forbidden" });
}));

// Proves to Android that the APK belongs to this site (hides the address bar). Public data.
app.get("/.well-known/assetlinks.json", (req, res) => res.json([{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"com.onrender.market_zone.twa","sha256_cert_fingerprints":["C0:92:2A:54:6B:9C:0D:0A:4B:8B:C8:31:D0:B3:61:2E:2D:49:8D:31:25:F7:0B:59:4B:B9:36:AB:5F:D3:CD:FF"]}}]));

for (const f of ["index.html", "app.js", "style.css", "manifest.webmanifest", "icon-192.png", "icon-512.png"])
  app.get(f === "index.html" ? "/" : "/" + f, (req, res) => res.sendFile(path.join(__dirname, f)));

db.query(`CREATE TABLE IF NOT EXISTS users(id serial PRIMARY KEY, name text NOT NULL, email text UNIQUE NOT NULL, password text NOT NULL);
CREATE TABLE IF NOT EXISTS listings(id serial PRIMARY KEY, owner_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  brand text NOT NULL, model text NOT NULL, price int NOT NULL, condition text NOT NULL, wilaya int NOT NULL, city text NOT NULL,
  phone text NOT NULL, description text NOT NULL, images jsonb NOT NULL, status text NOT NULL DEFAULT 'active');
ALTER TABLE listings ADD COLUMN IF NOT EXISTS title text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS category int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS currency text NOT NULL DEFAULT 'DZD', ADD COLUMN IF NOT EXISTS delivery text NOT NULL DEFAULT '';
UPDATE listings SET title=brand||' '||model WHERE title='';
CREATE TABLE IF NOT EXISTS favorites(user_id int REFERENCES users(id) ON DELETE CASCADE, listing_id int REFERENCES listings(id) ON DELETE CASCADE, PRIMARY KEY(user_id,listing_id));
CREATE TABLE IF NOT EXISTS reports(user_id int REFERENCES users(id) ON DELETE CASCADE, listing_id int REFERENCES listings(id) ON DELETE CASCADE, reason text NOT NULL, PRIMARY KEY(user_id,listing_id))`)
  .then(() => app.listen(PORT, () => console.log("Market Zone on " + PORT)))
  .catch((e) => { console.error(e); process.exit(1); });
