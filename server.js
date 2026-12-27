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
  const r = await db.query(`SELECT id,brand,model,price,condition,wilaya,city,phone,description,status,images,
    owner_id=$1 AS mine FROM listings WHERE status='active' OR owner_id=$1 ORDER BY id DESC LIMIT 60`, [userId(req)]);
  res.json(r.rows);
}));
const clean = (b) => {
  const s = (v, n) => String(v || "").trim().slice(0, n);
  const d = [s(b.brand, 30), s(b.model, 50), Number(b.price), b.condition, Number(b.wilaya), s(b.city, 40), s(b.phone, 10), s(b.description, 600), b.images];
  const ok = d[0] && d[1] && Number.isInteger(d[2]) && d[2] > 0 && d[2] <= 2000000 && ["new", "used"].includes(d[3]) &&
    Number.isInteger(d[4]) && d[4] >= 1 && d[4] <= 69 && d[5] && /^0[567]\d{8}$/.test(d[6]) &&
    Array.isArray(d[8]) && d[8].length >= 1 && d[8].length <= 3 &&
    d[8].every((i) => typeof i === "string" && i.length < 400000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i));
  if (ok) d[8] = JSON.stringify(d[8]);
  return ok ? d : null;
};
app.post("/api/listings", auth(async (req, res) => {
  const d = clean(req.body);
  if (!d) return res.status(400).json({ error: "invalid" });
  const id = Number(req.body.id) || 0;
  const r = id
    ? await db.query(`UPDATE listings SET brand=$1,model=$2,price=$3,condition=$4,wilaya=$5,city=$6,phone=$7,description=$8,images=$9
        WHERE id=$10 AND owner_id=$11`, [...d, id, req.uid])
    : await db.query(`INSERT INTO listings(brand,model,price,condition,wilaya,city,phone,description,images,owner_id)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`, [...d, req.uid]);
  return r.rowCount ? res.json({ ok: true }) : res.status(403).json({ error: "forbidden" });
}));
app.post("/api/action", auth(async (req, res) => {
  const { id, action } = req.body;
  if (!Number.isInteger(id) || !["delete", "sold", "active"].includes(action)) return res.status(400).json({ error: "invalid" });
  const r = action === "delete"
    ? await db.query("DELETE FROM listings WHERE id=$1 AND owner_id=$2", [id, req.uid])
    : await db.query("UPDATE listings SET status=$3 WHERE id=$1 AND owner_id=$2", [id, req.uid, action]);
  return r.rowCount ? res.json({ ok: true }) : res.status(403).json({ error: "forbidden" });
}));

for (const f of ["index.html", "app.js", "style.css", "manifest.webmanifest", "icon-192.png", "icon-512.png"])
  app.get(f === "index.html" ? "/" : "/" + f, (req, res) => res.sendFile(path.join(__dirname, f)));

db.query(`CREATE TABLE IF NOT EXISTS users(id serial PRIMARY KEY, name text NOT NULL, email text UNIQUE NOT NULL, password text NOT NULL);
CREATE TABLE IF NOT EXISTS listings(id serial PRIMARY KEY, owner_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  brand text NOT NULL, model text NOT NULL, price int NOT NULL, condition text NOT NULL, wilaya int NOT NULL, city text NOT NULL,
  phone text NOT NULL, description text NOT NULL, images jsonb NOT NULL, status text NOT NULL DEFAULT 'active')`)
  .then(() => app.listen(PORT, () => console.log("PhoneX on " + PORT)))
  .catch((e) => { console.error(e); process.exit(1); });
