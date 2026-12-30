/* aGoldenReaction: find the perfect reaction GIF or picture fast.
 *
 * Search: the words you type go to several sources at once (Tenor's site, Bing Images, Reddit's reaction
 * communities, and Klipy / GIPHY when you add their free keys). With "Use Claude" on, Claude first turns what you
 * describe ("me when the build finally passes") into the right searches and meme names, then looks at the
 * candidates (their still frames and descriptions) and puts the real matches first, best first.
 * Then: save it to this device, keep it in Favorites, copy it for Discord (paste = upload, animated), share it to
 * Discord on the phone, or copy its link. */
"use strict";
const PHONE = NATIVE.kind === "a", DESK = NATIVE.kind === "e";
// A Claude key saved by 1.10 (Settings → "Claude API key", kept as aiKey) moves to where the AI settings read it, once,
// so it isn't asked for again (12-20). Only the key moves: who answers stays as chosen in Settings → AI/Internet.
try {
  const old = String(store.get("aiKey", "") || "").trim(), V = window.agVault;
  if (old && V && !V.get("agc.key.claude")) { V.set("agc.key.claude", old); if (V.get("agc.key.claude") === old) store.set("aiKey", ""); }
} catch (e) {}
// phone + tablet round (owner 12-19, pick B): the phone's width classes; text size zooms the page, and a page wider than the screen widens innerWidth, so the screen's width counts too
function rFit() { if (!PHONE) return; const z = parseFloat(document.documentElement.style.zoom) || 1, w = Math.min(innerWidth, screen.width || innerWidth) / z, c = document.documentElement.classList; c.toggle("rP", w < 700); c.toggle("rN", w < 360); c.toggle("rT", w >= 700); }
rFit(); addEventListener("resize", rFit); setTimeout(rFit, 500); new MutationObserver(rFit).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
if (DESK) { $("winCard").hidden = false; $("saveCard").hidden = false; }      // Settings → Window: the tray and start switches (Windows and Linux)
function toast(text, bad, ms) { const t = $("toast"); t.textContent = text; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), ms || 2600); }
const plain = (e) => (e && e.message) || String(e);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// other sites, read through the app (the phone's web view needs the app to fetch them; Windows reads them directly)
const viaApp = (u) => u;

/* ---------------------------------------------------------------- settings */
const DEF = { ai: false, kind: "any", safe: true, srcTenor: false, srcBing: false, srcReddit: false, srcKlipy: false, srcGiphy: false, autoplay: false, keepQ: false, moods: false, useCount: false, shrink: false, srcMine: false, limit: 10, size: "any", klipyKey: "", giphyKey: "" };
const OPT = Object.assign({}, DEF, store.get("opt", {}));
const saveOpt = () => store.set("opt", OPT);
const LIMIT = () => (+OPT.limit || 10) * 1048576;        // Settings → Discord: the biggest file your Discord account can post
const fits = (it) => !(it.size > LIMIT());                // unknown sizes count as fitting: only the ones known to be too heavy are left out
const aiOn = () => !!OPT.ai && AGC.ready();        // Settings → AI/Internet: who answers (or Off), and the ✦ AI search switch
const AI = () => AGC.name();      // who answers, in words

/* ---------------------------------------------------------------- favourites and recent searches (on this device) */
let FAV = store.get("fav", []);                 // [{ id, url, preview, still, title, page, src, kind, w, h, at, col (its collection), tags [], n (times used), last }]
let COLS = store.get("favCols", []);            // the collections' names, in the order they were made
const FV = { sort: store.get("favSort", "used"), kind: "any", open: "" };      // Favorites: the order, the kind, and the shelf shown in full
const favOf = (it) => FAV.find((f) => f.url === it.url);
const saveFav = () => store.set("fav", FAV);
/* Most used / Recently used: a favorite counts once each time it is copied, shared or saved (Settings → Favorites) */
function used(it) { const f = OPT.useCount && it && favOf(it); if (!f) return; f.n = (+f.n || 0) + 1; f.last = Date.now(); saveFav(); if (!$("tab-fav").hidden) drawFav(); }
let RECENT = store.get("recent", []);           // ["surprised pikachu", …]
const favHas = (it) => FAV.some((f) => f.url === it.url);
function favToggle(it) {
  if (favHas(it)) FAV = FAV.filter((f) => f.url !== it.url);
  else FAV.unshift(Object.assign({}, it, { at: Date.now() }));
  store.set("fav", FAV); drawFav();
  return favHas(it);
}
function remember(q) { q = q.trim(); if (!q || !OPT.keepQ) return; /* Settings → Remember my searches */ RECENT = [q].concat(RECENT.filter((x) => x.toLowerCase() !== q.toLowerCase())).slice(0, 20); store.set("recent", RECENT); drawRecent(); }

/* ---------------------------------------------------------------- the sources
   Each returns items: { id, url (the full GIF or picture), preview (small animated or still), still (a still frame
   for Claude), title, page (where it came from), src, kind: "gif"|"image", w, h } */
const SRC = {};
const getText = async (u) => { const r = await fetch(viaApp(u)); if (!r.ok) throw new Error(new URL(u).hostname + " answered " + r.status); return r.text(); };
const getJson = async (u) => JSON.parse(await getText(u));

// Tenor's own search page carries its results (the API is gone since June 2026, the site isn't)
SRC.tenor = async (q, kind, page) => {
  if (kind === "image" || page) return [];          // Tenor's page has one batch
  const html = await getText("https://tenor.com/search/" + encodeURIComponent(q.trim().replace(/\s+/g, "-")) + "-gifs");
  const m = /<script id="store-cache"[^>]*>([\s\S]*?)<\/script>/.exec(html); if (!m) return [];
  const j = JSON.parse(m[1]), groups = Object.values((j.universal && j.universal.search) || {});
  const out = [];
  for (const g of groups) for (const x of g.results || []) {
    const f = x.media_formats || {}, gif = f.gif || f.mediumgif, small = f.tinygif || f.nanogif || gif, still = f.gifpreview || f.tinygifpreview;
    if (!gif) continue;
    out.push({ id: "tenor:" + x.id, url: gif.url, preview: small.url, still: still ? still.url : small.url, title: x.content_description || x.h1_title || x.title || "", tags: (x.tags || []).join(", "),
      page: x.itemurl || "", share: x.itemurl || gif.url, src: "Tenor", kind: "gif", w: (gif.dims || [])[0], h: (gif.dims || [])[1], size: gif.size,
      lite: [f.mediumgif, f.tinygif].filter((v) => v && v.url && v.url !== gif.url).map((v) => ({ url: v.url, size: v.size }))[0] });
  }
  return out;
};

// Bing Images: GIFs or pictures from the whole web
SRC.bing = async (q, kind, page) => {
  const filt = kind === "gif" ? "+filterui:photo-animatedgif" : kind === "image" ? "+filterui:photo-photo" : "";
  const html = await getText("https://www.bing.com/images/async?q=" + encodeURIComponent(q) + "&first=" + (page || 0) * 40 + "&count=40&mmasync=1&adlt=" + (OPT.safe ? "strict" : "off") + (filt ? "&qft=" + encodeURIComponent(filt) : ""));
  const out = [], seen = new Set();
  const dec = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  for (const mm of html.matchAll(/\sm="(\{[^"]*\})"/g)) {
    let o; try { o = JSON.parse(dec(mm[1])); } catch (e) { continue; }
    if (!o.murl || seen.has(o.murl)) continue; seen.add(o.murl);
    const isGif = /\.gif(\?|$)/i.test(o.murl);
    if (kind === "gif" && !isGif) continue;
    out.push({ id: "bing:" + (o.md5 || o.murl), url: o.murl.replace(/^http:/, "https:"), preview: o.turl, still: o.turl, title: o.t || o.desc || "", page: o.purl || "", share: o.murl, src: "Web", kind: isGif ? "gif" : "image" });
  }
  return out;
};

// Reddit's reaction communities (pictures and GIFs people already use as reactions)
SRC.reddit = async (q, kind, page, cur) => {
  if (page && !(cur && cur.after)) return [];
  const subs = kind === "image" ? "reactionpics+memes" : kind === "gif" ? "reactiongifs+HighQualityGifs+gifs" : "reactiongifs+reactionpics+HighQualityGifs";
  const j = await getJson("https://www.reddit.com/r/" + subs + "/search.json?q=" + encodeURIComponent(q) + "&restrict_sr=1&sort=relevance&limit=40&raw_json=1" + (OPT.safe ? "&include_over_18=0" : "") + (page && cur && cur.after ? "&after=" + encodeURIComponent(cur.after) : ""));
  if (cur) cur.after = (j.data && j.data.after) || "";
  const out = [];
  for (const c of (j.data && j.data.children) || []) {
    const d = c.data || {}; if (OPT.safe && d.over_18) continue;
    let url = d.url_overridden_by_dest || d.url || "", kindOf = /\.gif(\?|$)/i.test(url) ? "gif" : /\.(jpe?g|png|webp)(\?|$)/i.test(url) ? "image" : "";
    const pv = d.preview && d.preview.images && d.preview.images[0];
    if (!kindOf && pv && pv.variants && pv.variants.gif) { url = pv.variants.gif.source.url; kindOf = "gif"; }
    if (!kindOf || (kind !== "any" && kind !== kindOf)) continue;
    const small = pv ? (pv.resolutions || []).slice(-2)[0] || pv.source : null;
    out.push({ id: "reddit:" + d.id, url, preview: kindOf === "gif" && pv && pv.variants && pv.variants.gif ? ((pv.variants.gif.resolutions || []).slice(-2)[0] || pv.variants.gif.source).url : small ? small.url : url,
      still: small ? small.url : url, title: d.title || "", page: "https://www.reddit.com" + (d.permalink || ""), share: url, src: "Reddit", kind: kindOf, w: pv && pv.source.width, h: pv && pv.source.height });
  }
  return out;
};

// Klipy (what Discord's own GIF picker uses): with your free key from klipy.com/developers
SRC.klipy = async (q, kind, page) => {
  if (!OPT.klipyKey || kind === "image") return [];
  const j = await getJson("https://api.klipy.com/api/v1/" + encodeURIComponent(OPT.klipyKey) + "/gifs/search?q=" + encodeURIComponent(q) + "&per_page=40&page=" + ((page || 0) + 1) + "&rating=" + (OPT.safe ? "pg-13" : "r"));
  const pick = (files, size, type) => files && files[size] && files[size][type];
  return ((j.data && j.data.data) || []).map((x) => {
    const f = x.files || x.file || {}, big = pick(f, "hd", "gif") || pick(f, "md", "gif"), small = pick(f, "sm", "gif") || pick(f, "xs", "gif") || big, still = pick(f, "sm", "jpg") || pick(f, "md", "jpg") || small;
    return big ? { id: "klipy:" + (x.id || x.slug), url: big.url, preview: small.url, still: still.url, title: x.title || "", page: x.slug ? "https://klipy.com/gifs/" + x.slug : "", share: big.url, src: "Klipy", kind: "gif", w: big.width, h: big.height, size: +big.size || 0,
      lite: [pick(f, "md", "gif"), pick(f, "sm", "gif")].filter((v) => v && v.url && v.url !== big.url).map((v) => ({ url: v.url, size: +v.size || 0 }))[0] } : null;
  }).filter(Boolean);
};

// GIPHY: with your free beta key from developers.giphy.com (100 searches an hour)
SRC.giphy = async (q, kind, page) => {
  if (!OPT.giphyKey || kind === "image") return [];
  const j = await getJson("https://api.giphy.com/v1/gifs/search?api_key=" + encodeURIComponent(OPT.giphyKey) + "&q=" + encodeURIComponent(q) + "&limit=40&offset=" + (page || 0) * 40 + "&rating=" + (OPT.safe ? "pg-13" : "r"));
  return (j.data || []).map((x) => { const i = x.images || {}, big = i.original || i.downsized; return big ? { id: "giphy:" + x.id, url: big.url, preview: (i.fixed_width || big).url, still: (i.fixed_width_still || i.original_still || big).url, title: x.title || "", page: x.url || "", share: x.url || big.url, src: "GIPHY", kind: "gif", w: +big.width, h: +big.height, size: +big.size || 0,
    lite: [i.downsized_medium, i.downsized, i.fixed_height].filter((v) => v && v.url && v.url !== big.url).map((v) => ({ url: v.url, size: +v.size || 0 }))[0] } : null; }).filter(Boolean);
};
const SOURCES = [["tenor", "srcTenor"], ["klipy", "srcKlipy"], ["giphy", "srcGiphy"], ["reddit", "srcReddit"], ["bing", "srcBing"]];

// every source for every phrase, at once; results mixed so the top of each source comes first
// page: 0 for a new search, 1, 2… for "More results" (the next batch from each source that's on); cursors keeps where
// a source that pages by token (Reddit) got to
async function gather(phrases, kind, onNote, page, cursors) {
  const jobs = []; page = page || 0; cursors = cursors || {};
  for (const p of phrases) for (const [name, opt] of SOURCES) if (OPT[opt]) jobs.push(SRC[name](p, kind, page, cursors[name + "|" + p] || (cursors[name + "|" + p] = {})).then((r) => ({ name, p, r }), (e) => { return { name, p, r: [], err: plain(e) }; }));
  const got = await Promise.all(jobs);
  const errs = got.filter((g) => g.err); if (errs.length && errs.length === got.length && onNote) onNote("No source answered: " + errs[0].err);
  const seen = new Set(), out = [];
  for (let i = 0; i < 50; i++) for (const g of got) { const x = g.r[i]; if (x && !seen.has(x.url)) { seen.add(x.url); out.push(x); } }
  return out;
}

/* ---------------------------------------------------------------- My folder (Settings → Sources): your own reaction pictures, matched by file name */
let MINE = { dir: "", files: [] };
async function loadMine(how) { if (!DESK || !window.native.myList) return; try { const r = await window.native[how || "myList"](); MINE = { dir: (r && r.dir) || "", files: (r && Array.isArray(r.files) && r.files) || [] }; } catch (e) {} drawMine(); }
function mineSearch(phrases, kind) {
  if (!OPT.srcMine || !MINE.files.length) return [];
  const words = [...new Set(phrases.join(" ").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1))]; if (!words.length) return [];
  return MINE.files.map((f) => { const n = f.name.toLowerCase().replace(/\.[^.]+$/, ""), isGif = /\.gif$/i.test(f.name); if (kind !== "any" && (kind === "gif") !== isGif) return null;
    const sc = words.filter((w) => n.includes(w)).length; return sc ? { sc, it: { id: "my:" + f.p, url: f.url, preview: f.url, still: f.url, title: f.name.replace(/\.[^.]+$/, "").replace(/[-_.]+/g, " ").trim(), page: "", share: "", src: "My folder", kind: isGif ? "gif" : "image", size: f.size, local: f.p } } : null; })
    .filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 60).map((x) => x.it);
}
function drawMine() { const s = $("myState"); if (!s) return; s.textContent = MINE.dir ? MINE.dir + " · " + MINE.files.length + (MINE.files.length === 1 ? " picture" : " pictures") : "No folder chosen yet."; $("myClear").hidden = !MINE.dir; }

/* ---------------------------------------------------------------- the AI (whoever is picked in Settings → AI/Internet) */
const claude = (body) => AGC.ask("agoldenreaction", body);
const claudeForm = (name, props) => ({ tools: [{ name, description: "Report the answer.", input_schema: { type: "object", properties: props, required: Object.keys(props) } }], tool_choice: { type: "auto" }, system: "Answer only by calling the " + name + " tool, with nothing else." });
function claudeJson(resp) {
  const parts = (resp && resp.content) || [], tool = parts.find((c) => c.type === "tool_use" && c.input);
  if (tool) return tool.input;
  const t = AGC.tool(resp); if (t) return t;
  throw new Error(resp && resp.stop_reason === "refusal" ? AI() + " declined this search." : AI() + "'s answer couldn't be read.");
}
// a still frame (first frame of a GIF), small, as base64 JPEG for Claude to look at
async function still64(url) {
  const r = await fetch(viaApp(url)); if (!r.ok) throw new Error("no picture");
  const im = await createImageBitmap(await r.blob()), k = Math.min(1, 160 / Math.max(im.width, im.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); if (im.close) im.close();
  return c.toDataURL("image/jpeg", 0.75).split(",")[1];
}
const img64 = (data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } });

// 1. what to search for
async function aiPlan(q, kind) {
  const a = claudeJson(await claude({ model: "claude-haiku-5-5", max_tokens: 600, ...claudeForm("search_plan", {
    phrases: { type: "array", items: { type: "string" }, description: "3 to 5 short search phrases (1 to 5 words) that GIF and reaction-picture sites will match. Include the exact name of a well-known meme or reaction when the description points to one (e.g. 'surprised pikachu', 'blinking white guy', 'this is fine dog')." },
    looks_like: { type: "string", description: "One sentence: what the perfect reaction shows (who or what, the expression or action, the mood)." },
  }), messages: [{ role: "user", content: "Someone wants a reaction " + (kind === "gif" ? "GIF" : kind === "image" ? "picture" : "GIF or picture") + " to post in a chat. What they asked for:\n\"" + q + "\"\nPlan the searches." }] }));
  const phrases = (Array.isArray(a.phrases) ? a.phrases : []).map((x) => String(x).trim().slice(0, 60)).filter(Boolean).slice(0, 5);
  return { phrases: phrases.length ? phrases : [q], looks: String(a.looks_like || "").slice(0, 300) };
}
// 2. Claude looks at the candidates and keeps the real matches, best first
async function aiRank(q, plan, items, onNote) {
  const pool = items.slice(0, 40), frames = new Array(pool.length).fill(null); let next = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { for (;;) { const i = next++; if (i >= pool.length) return; try { frames[i] = await still64(pool[i].still || pool[i].preview); } catch (e) {} } }));
  const content = [{ type: "text", text: "Request: \"" + q + "\"" + (plan.looks ? "\nThe perfect match shows: " + plan.looks : "") + "\nCandidates follow, each numbered with its title (first frame shown for GIFs)." }];
  pool.forEach((x, i) => { if (frames[i]) { content.push({ type: "text", text: "#" + i + " [" + x.kind + ", " + x.src + "] " + String(x.title || "").slice(0, 120) + (x.tags ? " (tags: " + x.tags.slice(0, 100) + ")" : "") }); content.push(img64(frames[i])); } });
  if (content.length < 3) return { order: [], why: {} };
  content.push({ type: "text", text: "Pick the candidates that really fit the request as a reaction, best first (at most 16). Leave out ones that don't fit, are unreadable, or are ads, watermarked stock photos or unrelated." });
  onNote && onNote(AI() + " is looking at " + frames.filter(Boolean).length + " candidates…");
  const a = claudeJson(await claude({ model: "claude-haiku-5-5", max_tokens: 1200, ...claudeForm("pick", {
    best: { type: "array", items: { type: "object", properties: { n: { type: "integer" }, why: { type: "string", description: "A few words on why it fits" } }, required: ["n", "why"] }, description: "Best first" },
  }), messages: [{ role: "user", content }] }));
  const order = [], why = {};
  for (const b of Array.isArray(a.best) ? a.best : []) { const n = parseInt(b.n, 10); if (n >= 0 && n < pool.length && frames[n] && !order.includes(n)) { order.push(n); why[pool[n].url] = String(b.why || "").slice(0, 120); } }
  return { order: order.map((n) => pool[n]), why };
}

/* ---------------------------------------------------------------- searching */
const R = { q: "", items: [], mine: [], picks: [], why: {}, busy: 0, note: "", page: 0, plan: null, cursors: {}, kind: "", more: false };
const CACHE = store.get("aiCache", {});           // AI answers kept a week: the same search again costs nothing
async function search(q) {
  q = (q || $("q").value).trim(); if (!q) return;
  if (!SOURCES.some(([, o]) => OPT[o])) { toast("Switch on at least one source first: Settings → Sources.", true, 7000); tab("set"); return; }
  if (!AGC.net()) { toast("Internet is off in this app (Settings → AI/Internet): a search goes to the sources.", true, 7000); return; }
  if (!$("view").hidden) closeItem();
  $("q").value = q; remember(q);
  const my = ++R.busy, kind = OPT.kind;
  Object.assign(R, { q, items: [], mine: [], picks: [], why: {}, note: "", page: 0, plan: null, cursors: {}, kind, more: false });
  setNote(aiOn() ? AI() + " is planning the search…" : "Searching…"); drawResults();
  const note = (t) => { if (my === R.busy) setNote(t); };
  let plan = { phrases: [q], looks: "" };
  const key = kind + "|" + q.toLowerCase(), kept = CACHE[key] && Date.now() - CACHE[key].at < 7 * 864e5 ? CACHE[key] : null;
  try {
    if (aiOn()) { try { plan = kept ? kept.plan : await aiPlan(q, kind); } catch (e) { note(AI() + " couldn't plan this one (" + plain(e) + "): plain search."); } }
    if (my !== R.busy) return;
    note("Searching " + plan.phrases.map((p) => "“" + p + "”").join(", ") + "…");
    const items = await gather(plan.phrases, kind, note, 0, R.cursors);
    if (my !== R.busy) return;
    R.items = items; R.mine = mineSearch([q].concat(plan.phrases), kind); R.plan = plan; R.more = items.length > 0; drawResults();
    if (!items.length) { note(R.mine.length ? "" : "Nothing found. Try other words."); return; }
    if (aiOn()) {
      if (kept && kept.picks) { R.picks = kept.picks; R.why = kept.why || {}; }
      else {
        try { const r = await aiRank(q, plan, items, note); if (my !== R.busy) return; R.picks = r.order; R.why = r.why; CACHE[key] = { at: Date.now(), plan, picks: r.order, why: r.why }; pruneCache(); }
        catch (e) { note(AI() + " couldn't sort these (" + plain(e) + "). Showing everything found."); drawResults(); return; }
      }
      note(R.picks.length ? "" : AI() + " didn't find a great match: here is everything found.");
    } else note("");
    drawResults();
  } catch (e) { note(plain(e)); }
}
/* "More results": the next batch from every source that's on, only when the button is pressed (added below the others) */
async function moreResults() {
  if (!R.plan || R.loadingMore) return;
  const my = R.busy; R.loadingMore = true; drawResults();
  try {
    const page = R.page + 1, got = await gather(R.plan.phrases, R.kind, (t) => setNote(t), page, R.cursors);
    if (my !== R.busy) return;
    const have = new Set(R.items.map((x) => x.url)), add = got.filter((x) => !have.has(x.url));
    R.page = page; R.items = R.items.concat(add); R.more = add.length > 0;
    setNote(add.length ? "" : "No more results from the sources that are on.");
  } catch (e) { setNote(plain(e)); }
  finally { R.loadingMore = false; if (my === R.busy) drawResults(); }
}
function pruneCache() { const ks = Object.keys(CACHE); if (ks.length > 120) ks.sort((a, b) => CACHE[a].at - CACHE[b].at).slice(0, ks.length - 120).forEach((k) => delete CACHE[k]); store.set("aiCache", CACHE); }
function setNote(t) { R.note = t; const n = $("note"); n.textContent = t; n.hidden = !t; }

/* ---------------------------------------------------------------- drawing */
function tile(it, why) {
  const b = el("button", "tile"); b.type = "button";
  const pv = el("div", "pv"), im = el("img"); im.loading = "lazy"; im.alt = it.title || ""; im.referrerPolicy = "no-referrer";
  im.src = OPT.autoplay || it.kind !== "gif" ? it.preview : it.still || it.preview;
  if (!OPT.autoplay && it.kind === "gif") { b.onmouseenter = () => (im.src = it.preview); b.onmouseleave = () => (im.src = it.still || it.preview); }
  const dead = () => { if (pv.classList.contains("dead")) return; pv.classList.add("dead"); im.remove(); pv.appendChild(el("span", "deadmsg", "Couldn't load")); b.title = "This picture couldn't be loaded from " + (it.src || "its site") + (it.page ? ". Open it to see its page." : "."); };
  // the 20 seconds count only once the tile is on screen (pictures further down load when you scroll to them)
  im.onerror = dead; im.onload = () => { clearTimeout(im._t); if (im._io) im._io.disconnect(); };
  im._io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { im._io.disconnect(); im._t = setTimeout(() => { if (!im.complete || !im.naturalWidth) dead(); }, 20000); } });
  im._io.observe(b);
  pv.appendChild(im); b.appendChild(pv);
  const tag = el("span", "kd", it.kind === "gif" ? "GIF" : "IMG"); b.appendChild(tag);
  if (favHas(it)) b.appendChild(el("span", "fv on", "★"));
  if (why) { b.title = why; if (it.title) b.appendChild(el("div", "cap", it.title)); b.appendChild(el("div", "why", why)); }
  b.dataset.u = it.url; if (cur && cur.url === it.url) b.classList.add("sel");
  b.onclick = () => openItem(it);
  return b;
}
function drawResults() {
  const top = $("picks"), rest = $("results"), mine = $("mine"), fit = OPT.size === "fit" ? fits : () => true;
  top.textContent = ""; rest.textContent = ""; mine.textContent = "";
  const picks = R.picks.filter(fit), mineL = R.mine.filter(fit);
  $("picksWrap").hidden = !picks.length;
  picks.forEach((it) => top.appendChild(tile(it, R.why[it.url])));
  $("mineWrap").hidden = !mineL.length; $("mineHead").textContent = "From my folder · " + mineL.length; mineL.forEach((it) => mine.appendChild(tile(it)));
  const inTop = new Set(R.picks.map((x) => x.url));
  const others = R.items.filter((x) => !inTop.has(x.url)).filter(fit);
  $("resultsHead").hidden = !others.length;
  others.forEach((it) => rest.appendChild(tile(it)));
  LIST.find = picks.concat(mineL, others);
  $("findMsg").hidden = !!(R.items.length || R.mine.length || R.note); $("resultsHead").firstChild.textContent = (picks.length || mineL.length ? "Everything else" : "Results") + " · " + others.length;
  const mb = $("moreBtn"); if (mb) { $("moreRow").hidden = !(R.items.length && (R.more || R.loadingMore)); mb.disabled = !!R.loadingMore; mb.textContent = R.loadingMore ? "Loading more…" : "More results"; }
}
function favTile(it, sub) {
  const t = tile(it); if (sub) t.appendChild(el("div", "why", sub));
  const x = el("button", "x", "✕"); x.type = "button"; x.title = "Remove from Favorites"; x.onclick = (e) => { e.stopPropagation(); favToggle(it); toast("Removed from Favorites"); }; t.appendChild(x);
  return t;
}
const nTimes = (n) => (n === 1 ? "used once" : "used " + n + " times");
/* Favorites as shelves: Most used, Recently used, one per collection, then the rest. "See all" shows one shelf in full;
   typing in the search box shows everything that matches (names, tags, collections) as one grid. */
function drawFav() {
  const g = $("fav"); if (!g) return; g.textContent = "";
  const f = ($("favQ").value || "").trim().toLowerCase(), kindOk = (x) => FV.kind === "any" || x.kind === FV.kind;
  const match = (x) => kindOk(x) && (!f || String(x.title || "").toLowerCase().includes(f) || (x.tags || []).some((t) => t.toLowerCase().includes(f)) || String(x.col || "").toLowerCase().includes(f));
  const order = { used: (a, b) => (b.n || 0) - (a.n || 0) || (b.at || 0) - (a.at || 0), new: (a, b) => (b.at || 0) - (a.at || 0), name: (a, b) => String(a.title || "").localeCompare(String(b.title || "")) }[FV.sort] || (() => 0);
  const all = FAV.filter(match).sort(order), inCol = (c) => all.filter((x) => x.col === c);
  const shelves = [];
  if (OPT.useCount) {
    shelves.push(["@most", "Most used", FAV.filter(kindOk).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 30), (x) => nTimes(x.n)]);
    shelves.push(["@recent", "Recently used", FAV.filter(kindOk).filter((x) => x.last > 0).sort((a, b) => b.last - a.last).slice(0, 30)]);
  }
  COLS.forEach((c) => shelves.push(["c:" + c, c, inCol(c)]));
  shelves.push(["@none", COLS.length ? "No collection" : "All favorites", all.filter((x) => !x.col || !COLS.includes(x.col))]);
  if (FV.open && !shelves.some((s) => s[0] === FV.open)) FV.open = "";
  const head = (title, n, btns) => { const h = el("div", "sh"); h.appendChild(el("h2", "", title + (n != null ? " · " + n : ""))); (btns || []).forEach(([label, fn, cls]) => { const b = el("button", "ghost small" + (cls ? " " + cls : ""), label); b.type = "button"; b.onclick = fn; h.appendChild(b); }); return h; };
  const grid = (list, one, sub) => { const d = el("div", "grid" + (one ? " one" : "")); list.forEach((it) => d.appendChild(favTile(it, sub ? sub(it) : ""))); return d; };
  if (f) {                                             // a search: one grid
    const s = el("div", "shelf"); s.appendChild(head(all.length ? "Found" : "Nothing found", all.length || null)); s.appendChild(grid(all)); g.appendChild(s); LIST.fav = all;
  } else if (FV.open) {                                // one shelf in full
    const sh = shelves.find((s) => s[0] === FV.open), col = sh[0].startsWith("c:") ? sh[1] : "";
    const s = el("div", "shelf"), btns = [["← All shelves", () => { FV.open = ""; drawFav(); }]];
    if (col) btns.push(["Rename", () => renameCol(col)], ["Delete collection", () => deleteCol(col)]);
    s.appendChild(head(sh[1], sh[2].length, btns));
    if (!sh[2].length) s.appendChild(el("div", "hint", col ? "Empty. Open a favorite and pick this collection under its buttons." : "Nothing here yet."));
    s.appendChild(grid(sh[2], false, sh[3])); g.appendChild(s); LIST.fav = sh[2];
  } else {                                             // the shelves
    shelves.forEach((sh) => { const col = sh[0].startsWith("c:"); if (!sh[2].length && !col) return;
      const s = el("div", "shelf"); s.appendChild(head(sh[1], sh[2].length, [["See all ›", () => { FV.open = sh[0]; drawFav(); }]]));
      if (!sh[2].length) s.appendChild(el("div", "hint", "Empty. Open a favorite and pick this collection under its buttons."));
      else s.appendChild(grid(sh[2], true, sh[3])); g.appendChild(s); });
    LIST.fav = all;
  }
  $("favMsg").hidden = !!FAV.length; $("favCount").textContent = FAV.length ? "(" + FAV.length + ")" : "";
  if (cur && favHas(cur)) drawFavRow();
}
/* a short text asked in the app's own look (a collection's name, a tag) */
function askText(title, value, okLabel) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;width:min(420px,90%)";
    d.appendChild(el("div", "", title)); const i = el("input"); i.type = "text"; i.value = value || ""; i.maxLength = 40; i.spellcheck = false; i.style.cssText = "width:100%;margin-top:10px;box-sizing:border-box"; d.appendChild(i);
    const row = el("div"); row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px";
    const fin = (v) => { d.close(); d.remove(); done(v); };
    const no = el("button", "ghost", "Cancel"); no.type = "button"; no.onclick = () => fin(""); const ok = el("button", "", okLabel || "Save"); ok.type = "button"; ok.onclick = () => fin(i.value.trim());
    i.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); fin(i.value.trim()); } e.stopPropagation(); };
    row.append(no, ok); d.addEventListener("cancel", () => { d.remove(); done(""); }); d.appendChild(row); document.body.appendChild(d); d.showModal(); i.focus(); i.select();
  });
}
const saveCols = () => store.set("favCols", COLS);
async function newCol(forItem) {
  const n = (await askText("Name of the new collection", "", "Create")).slice(0, 40); if (!n) return "";
  if (!COLS.some((c) => c.toLowerCase() === n.toLowerCase())) { COLS.push(n); saveCols(); }
  const name = COLS.find((c) => c.toLowerCase() === n.toLowerCase());
  if (forItem) { const f = favOf(forItem); if (f) { f.col = name; saveFav(); } }
  drawFav(); return name;
}
async function renameCol(c) {
  const n = (await askText("New name for “" + c + "”", c, "Rename")).slice(0, 40); if (!n || n === c) return;
  if (COLS.some((x) => x !== c && x.toLowerCase() === n.toLowerCase())) { toast("A collection already has that name.", true); return; }
  COLS = COLS.map((x) => (x === c ? n : x)); FAV.forEach((f) => { if (f.col === c) f.col = n; }); saveCols(); saveFav(); FV.open = "c:" + n; drawFav();
}
async function deleteCol(c) {
  if (!await ask("Delete the collection “" + c + "”? Its pictures stay in your favorites.", "Delete", "Keep")) return;
  COLS = COLS.filter((x) => x !== c); FAV.forEach((f) => { if (f.col === c) f.col = ""; }); saveCols(); saveFav(); FV.open = ""; drawFav(); toast("Collection deleted");
}
/* under the open favorite's buttons: its collection (one press moves it) and its tags */
function drawFavRow() {
  const row = $("vFavRow"), f = cur && favOf(cur); row.hidden = !f; if (!f) return;
  const cols = $("vCols"), tags = $("vTags"); cols.textContent = ""; tags.textContent = "";
  COLS.forEach((c) => { const b = el("button", f.col === c ? "on" : "", c); b.type = "button"; b.onclick = () => { f.col = f.col === c ? "" : c; saveFav(); drawFav(); }; cols.appendChild(b); });
  const nc = el("button", "add", "+ New"); nc.type = "button"; nc.onclick = () => newCol(cur); cols.appendChild(nc);
  (f.tags || []).forEach((t) => { const b = el("button", "on", t + " ✕"); b.type = "button"; b.title = "Remove this tag"; b.onclick = () => { f.tags = f.tags.filter((x) => x !== t); saveFav(); drawFav(); }; tags.appendChild(b); });
  const nt = el("button", "add", "+ tag"); nt.type = "button"; nt.onclick = async () => { const v = await askText("Tags for this one (several: separate them with commas)", "", "Add"); if (!v) return;
    const have = new Set((f.tags || []).map((x) => x.toLowerCase())); f.tags = (f.tags || []).concat(v.split(",").map((x) => x.trim().slice(0, 24)).filter((x) => x && !have.has(x.toLowerCase()) && have.add(x.toLowerCase()))).slice(0, 12); saveFav(); drawFav(); }; tags.appendChild(nt);
}
function drawRecent() {
  const r = $("recent"); r.textContent = "";
  (OPT.keepQ ? RECENT : []).slice(0, 10).forEach((q) => { const c = el("span", "rc"); const b = el("button", "", q); b.type = "button"; b.onclick = () => search(q); const x = el("button", "rx", "✕"); x.type = "button"; x.title = "Forget this search"; x.onclick = () => { RECENT = RECENT.filter((y) => y !== q); store.set("recent", RECENT); drawRecent(); }; c.append(b, x); r.appendChild(c); });
  if (RECENT.length) { const all = el("button", "link", "Clear all"); all.type = "button"; all.onclick = () => { RECENT = []; store.set("recent", RECENT); drawRecent(); }; r.appendChild(all); }
  $("recentRow").hidden = !RECENT.length || !OPT.keepQ; fit();
}
/* Quick moods (Settings → Search): one press searches that reaction */
const MOODS = ["Yes", "No", "Laugh", "Shocked", "Applause", "Thanks", "Sad", "Angry", "Confused", "Party", "Bye", "Thinking"];
function drawMoods() {
  const m = $("moods"); m.textContent = "";
  MOODS.forEach((x) => { const b = el("button", "", x); b.type = "button"; b.dataset.q = x.toLowerCase() + " reaction"; b.onclick = () => search(b.dataset.q); m.appendChild(b); });
  $("moodRow").hidden = !OPT.moods; fit();
}
/* Find and Favorites are as tall as the window (computer): the box of results scrolls, the page doesn't */
/* fit() used to run every 400 ms and look at every element on the page each time, even with nothing changing. Now it runs
   (once per burst of changes) only when something that can move the box changes: a bar or part of the page appearing, going,
   hiding or changing size, the page's class or style (text size, theme), scrolling. Same result, no work while idle. */
function fitWatch() {
  if (PHONE) return;
  let q = 0; const soon = () => { if (!q) q = setTimeout(() => { q = 0; fit(); }, 0); };
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(soon) : null, top = document.body;
  const watch = (e) => { if (ro && e.nodeType === 1) ro.observe(e); };
  for (const e of top.children) watch(e);
  new MutationObserver((rs) => {
    let go = false;
    for (const r of rs) {
      if (r.type === "childList") { if (r.target === top) { r.addedNodes.forEach(watch); if (ro) r.removedNodes.forEach((e) => { if (e.nodeType === 1) ro.unobserve(e); }); go = true; } }
      else if ((r.target === document.documentElement || r.target === top || r.target.parentNode === top) && r.oldValue !== r.target.getAttribute(r.attributeName)) go = true;      // the same value written again changes nothing
    }
    if (go) soon();
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["hidden", "class", "style"] });
  addEventListener("scroll", soon, { passive: true, capture: true });
}
function fit() {
  if (PHONE) return;
  const s = [$("tab-find"), $("tab-fav")].find((x) => !x.hidden); if (!s) return;
  const r = s.getBoundingClientRect(), k = s.offsetWidth ? r.width / s.offsetWidth : 1; let low = 0;
  for (const e of document.body.children) { if (e.hidden || e === s) continue; const c = getComputedStyle(e); if (c.position !== "fixed" || c.display === "none" || c.visibility === "hidden") continue; const q = e.getBoundingClientRect(); if (q.height > 0 && q.height < 140 && q.bottom >= innerHeight - 2 && q.top > innerHeight / 2) low = Math.max(low, innerHeight - q.top); }
  const h = Math.max(320, Math.floor((innerHeight - r.top - low - 12) / (k || 1)));
  if (s.style.getPropertyValue("--rxH") !== h + "px") s.style.setProperty("--rxH", h + "px");
}

/* ---------------------------------------------------------------- one GIF or picture: save, favourite, Discord */
let cur = null;
const LIST = { find: [], fav: [] };              // what ← → walk through: the results, or the favorites shown
const curTab = () => ($("tab-fav").hidden ? "find" : "fav");
/* A file name for each item. Every item gets its own: one without a title is "reaction-<tag>", and the copies made for
   dragging, Copy for Discord and aGoldenMeme (temp set) always carry the tag, a short code from the item's id, so a drag
   can never pick up another item's file of the same name (12-17 sweep). Saving keeps the plain title when there is one. */
const tagOf = (it) => { const s = String(it.id || it.url || ""); let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).padStart(6, "0").slice(-6); };
const fileName = (it, temp) => { const t = String(it.title || "").replace(/\b(gif|GIF)\b/g, "").replace(/[^\w\- ]+/g, " ").trim().replace(/\s+/g, "-").slice(0, 50); const ext = it.kind === "gif" ? "gif" : (/\.(png|webp|jpe?g)(\?|$)/i.exec(it.url) || [, "jpg"])[1].replace("jpeg", "jpg"); return (t || "reaction") + (!t || temp ? "-" + tagOf(it) : "") + (temp === "lite" ? "-small" : "") + "." + ext; };
const mimeOf = (it) => (it.kind === "gif" ? "image/gif" : /\.png/i.test(it.url) ? "image/png" : /\.webp/i.test(it.url) ? "image/webp" : "image/jpeg");
function openItem(it) {
  cur = it;
  $("vImg").src = it.url; $("vImg").alt = it.title || "";
  $("vTitle").textContent = it.title || (it.kind === "gif" ? "GIF" : "Picture");
  drawInfo();
  $("vFav").textContent = favHas(it) ? "★ In Favorites" : "☆ Favorite"; $("vFav").classList.toggle("on", favHas(it));
  $("vPage").hidden = !it.page; $("vMore").hidden = !String(it.title || "").trim();
  $("vSave").hidden = $("vLink").hidden = !!it.local; $("vShow").hidden = !it.local; if (it.local) it._file = it.local;
  $("vDiscord").textContent = PHONE ? "Share to Discord" : "Copy for Discord";
  drawFavRow();
  const list = LIST[curTab()], i = list.findIndex((x) => x.url === it.url);
  $("vPos").textContent = i >= 0 ? (i + 1) + " / " + list.length : ""; $("vPrev").disabled = i <= 0; $("vNext").disabled = i < 0 || i >= list.length - 1;
  if (!PHONE) { const sp = $(curTab() === "fav" ? "favSplit" : "findSplit"); if ($("view").parentNode !== sp) sp.appendChild($("view")); document.querySelectorAll(".split").forEach((x) => x.classList.toggle("open", x === sp)); }
  $("view").hidden = false; document.body.classList.add("viewing");
  document.querySelectorAll(".tile.sel").forEach((t) => t.classList.remove("sel"));
  document.querySelectorAll(".tile").forEach((t) => { if (t.dataset.u === it.url && !t.closest("[hidden]")) { t.classList.add("sel"); if (!PHONE) t.scrollIntoView({ block: "nearest" }); } });
  // the file is fetched once it has been open a moment, so it can be dragged straight into Discord (computer)
  clearTimeout(openItem.t); if (DESK && window.native.prepFile) openItem.t = setTimeout(async () => { if (cur !== it || it._file) return; try { const r = await window.native.prepFile(it.url, fileName(it, "tmp")); if (r && r.ok) { it._file = r.path; if (r.size && !it.size) { it.size = r.size; if (cur === it) drawInfo(); } } } catch (e) {} }, 500);
}
/* the line under the open one's name: where it is from, its size, and whether it fits Discord's limit (once its size is known) */
function drawInfo() { const it = cur; if (!it) return;
  $("vInfo").textContent = [it.src, it.kind === "gif" ? "GIF" : "", it.w && it.h ? it.w + "×" + it.h : "", it.size ? fmtSize(it.size) : "", it.size ? (fits(it) ? "fits Discord's limit" : "over Discord's limit (" + (+OPT.limit || 10) + " MB)") : ""].filter(Boolean).join(" · ");
  $("vShrink").hidden = !(it.size > LIMIT()) || !!it.local || PHONE; }
/* Shrink for Discord: the lighter copy its site offers, or its link when there is none */
async function shrinkCopy(it, size) {
  if (!it || !DESK || !window.native.copyFileFromUrl) return;
  if (it.lite && it.lite.url) { toast("Getting the lighter copy…"); const r = await window.native.copyFileFromUrl(it.lite.url, fileName(it, "lite"));
    if (r && r.ok && !r.linkOnly && !(r.size > LIMIT())) { toast("Too heavy for Discord (" + fmtSize(size) + "): the lighter copy its site offers is copied (" + fmtSize(r.size) + "). Paste it in Discord (Ctrl+V).", false, 6500); used(it); return; } }
  try { await window.native.copyText(it.share || it.url); toast("Too heavy for Discord (" + fmtSize(size) + ") and its site has no lighter copy: its link is copied instead. Discord shows most GIF links as the GIF.", false, 7500); used(it); }
  catch (e) { toast("Couldn't copy it", true); }
}
function step(d) { if ($("view").hidden || !cur) return; const list = LIST[curTab()], i = list.findIndex((x) => x.url === cur.url), n = list[i + d]; if (i >= 0 && n) openItem(n); }
function closeItem() { $("view").hidden = true; document.body.classList.remove("viewing"); $("vImg").removeAttribute("src"); cur = null; document.querySelectorAll(".split.open").forEach((x) => x.classList.remove("open")); document.querySelectorAll(".tile.sel").forEach((t) => t.classList.remove("sel")); }
/* More like this: a new search from this one's own name */
function moreLike() { const it = cur; if (!it) return; const q = String(it.title || "").replace(/\b(gif|sticker)\b/gi, " ").replace(/[^\p{L}\p{N}' -]+/gu, " ").replace(/\s+/g, " ").trim().split(" ").slice(0, 8).join(" "); if (!q) return; tab("find"); search(q); }
window.agBack = () => { if (!$("view").hidden) { closeItem(); return true; } return false; };      // the phone's Back closes the view first

async function saveCur() {
  const it = cur; if (!it) return;
  toast("Saving…");
  const r = await NATIVE.save(it.url, fileName(it), mimeOf(it));
  if (r && r.ok) { toast(r.browser ? "Downloading" : PHONE ? "Saved to Download/aGoldenReaction" : "Saved to " + (r.path ? r.path.replace(/[\\/][^\\/]*$/, "") : "your folder")); used(it); }
  else toast("Couldn't save it: " + ((r && r.error) || "no answer"), true, 5000);
}
async function discordCur() {
  const it = cur; if (!it) return;
  if (DESK && it.local) { const r = await window.native.myCopy(it.local); if (r && r.ok) { toast("Copied: paste it in Discord (Ctrl+V).", false, 4500); used(it); } else toast("Couldn't copy it: " + ((r && r.error) || "no answer"), true, 5000); return; }
  if (DESK && window.native.copyFileFromUrl) {
    toast("Getting it ready…");
    const r = await window.native.copyFileFromUrl(it.url, fileName(it, "tmp"));
    if (r && r.ok && r.size) { it.size = r.size; if (cur === it) drawInfo(); }
    if (r && r.ok && !r.linkOnly && OPT.shrink && r.size > LIMIT()) { await shrinkCopy(it, r.size); return; }
    if (r && r.ok && r.linkOnly) toast("Copied its link (to copy the file itself on Linux, install xclip or wl-clipboard). Paste it in Discord (Ctrl+V).", false, 6500);
    else if (r && r.ok) toast("Copied: paste it in Discord (Ctrl+V). " + (it.kind === "gif" ? "It stays animated." : ""), false, 4500);
    if (r && r.ok) used(it);
    else toast("Couldn't copy it: " + ((r && r.error) || "no answer"), true, 5000);
    return;
  }
  if (PHONE) {
    toast("Getting it ready…");
    const r = await NATIVE.save(it.url, fileName(it), mimeOf(it));
    if (!r || !r.ok) { toast("Couldn't get it: " + ((r && r.error) || "no answer"), true, 5000); return; }
    try { if (window.AndroidNative.shareTo) window.AndroidNative.shareTo(r.uri, mimeOf(it), "com.discord"); else NATIVE.share(r, mimeOf(it)); } catch (e) { NATIVE.share(r, mimeOf(it)); }
    used(it);
    return;
  }
  copyLink();
}
async function copyLink() {
  const it = cur; if (!it) return;
  // Discord shows Tenor, GIPHY and Klipy links as the moving GIF itself
  const link = it.share || it.url;
  try { if (DESK && window.native.copyText) await window.native.copyText(link); else if (PHONE && window.AndroidNative.copyText) window.AndroidNative.copyText(link); else await navigator.clipboard.writeText(link); toast("Link copied"); used(it); }
  catch (e) { toast("Couldn't copy the link", true); }
}

/* ---------------------------------------------------------------- a yes/no question in the app's own look */
function ask(text, yes, no) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:420px";
    d.appendChild(el("div", "", text)); const row = el("div"); row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px";
    const mk = (label, cls, v) => { const b = el("button", cls, label); b.type = "button"; b.onclick = () => { d.close(); d.remove(); done(v); }; row.appendChild(b); };
    mk(no, "ghost", false); mk(yes, "", true); d.addEventListener("cancel", () => { d.remove(); done(false); });
    d.appendChild(row); document.body.appendChild(d); d.showModal();
  });
}

/* ---------------------------------------------------------------- tabs, settings, start */
function tab(t) {
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
  if (!$("view").hidden) closeItem();
  ["find", "fav", "set"].forEach((x) => ($("tab-" + x).hidden = x !== t));
  if (t === "fav") drawFav();
  fit();
}
function drawSettings() {
  const sw = (id, key, inv) => { const i = $(id); if (!i) return; i.checked = inv ? !OPT[key] : !!OPT[key]; i.onchange = () => { OPT[key] = inv ? !i.checked : i.checked; saveOpt(); drawAi(); }; };
  $("oKeepQ").checked = !!OPT.keepQ;
  $("oKeepQ").onchange = async () => {
    OPT.keepQ = $("oKeepQ").checked; saveOpt();
    if (!OPT.keepQ && RECENT.length && await ask("Remembering searches is off now. Forget the " + RECENT.length + " search" + (RECENT.length === 1 ? "" : "es") + " already kept?", "Forget them", "Keep them")) { RECENT = []; store.set("recent", RECENT); toast("Searches forgotten"); }
    drawRecent();
  };
  $("oMoods").checked = !!OPT.moods; $("oMoods").onchange = () => { OPT.moods = $("oMoods").checked; saveOpt(); drawMoods(); };
  const seg = (id, attr, get, set) => $(id).querySelectorAll("button").forEach((b) => { b.classList.toggle("on", b.dataset[attr] === String(get())); b.onclick = () => { set(b.dataset[attr]); saveOpt(); $(id).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); drawResults(); if (cur) drawInfo(); }; });
  seg("limitSeg", "l", () => OPT.limit, (v) => { OPT.limit = +v; }); seg("sizeSeg", "z", () => OPT.size, (v) => { OPT.size = v; });
  sw("oShrink", "shrink"); sw("sMine", "srcMine");
  if (DESK && window.native.myList) { $("myRow").hidden = false; $("myPick").onclick = () => loadMine("myPick"); $("myClear").onclick = () => loadMine("myClear"); loadMine(); }
  $("oUse").checked = !!OPT.useCount; $("oUse").onchange = () => { OPT.useCount = $("oUse").checked; saveOpt(); drawFav(); };
  $("useClear").onclick = async () => { if (!await ask("Forget how often each favorite was used? The favorites themselves stay.", "Forget", "Keep")) return; FAV.forEach((f) => { delete f.n; delete f.last; }); saveFav(); drawFav(); toast("Counts forgotten"); };
  sw("oAi", "ai"); sw("oSafe", "safe", true); sw("oAuto", "autoplay"); sw("sTenor", "srcTenor"); sw("sBing", "srcBing"); sw("sReddit", "srcReddit"); sw("sKlipy", "srcKlipy"); sw("sGiphy", "srcGiphy");
  $("klipyKey").value = OPT.klipyKey; $("klipyKey").onchange = () => { OPT.klipyKey = $("klipyKey").value.trim(); saveOpt(); };
  $("giphyKey").value = OPT.giphyKey; $("giphyKey").onchange = () => { OPT.giphyKey = $("giphyKey").value.trim(); saveOpt(); };
  $("clearCache").onclick = () => { for (const k of Object.keys(CACHE)) delete CACHE[k]; store.set("aiCache", CACHE); toast("The AI's kept answers are cleared"); };
  drawAi();
}
function drawAi() { $("aiBadge").hidden = !aiOn(); $("picksSub").textContent = AI() + " looked at the candidates and put the real matches first"; }

function start() {
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
  $("go").onclick = () => search();
  $("q").onkeydown = (e) => { if (e.key === "Enter") search(); };
  const kinds = $("kinds");
  kinds.querySelectorAll("button").forEach((b) => { b.classList.toggle("on", b.dataset.k === OPT.kind); b.onclick = () => { OPT.kind = b.dataset.k; saveOpt(); kinds.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); if (R.q) search(R.q); }; });
  $("favQ").oninput = drawFav;
  if (!PHONE) document.body.classList.add("rxD");
  $("vClose").onclick = closeItem; $("view").onclick = (e) => { if (PHONE && e.target.id === "view") closeItem(); };
  $("vShrink").onclick = () => { if (cur) shrinkCopy(cur, cur.size); };
  $("vShow").onclick = () => { if (cur && cur.local) window.native.myShow(cur.local); };
  $("vPrev").onclick = () => step(-1); $("vNext").onclick = () => step(1); $("vMore").onclick = moreLike;
  // drag the picture straight into Discord (computer): the file itself is dragged once it has been fetched
  $("vImg").addEventListener("dragstart", (e) => { if (!DESK || !window.native.dragOut || !cur) return; e.preventDefault(); if (cur._file) window.native.dragOut(cur._file); else toast("Getting it ready: try again in a second."); });
  $("vSave").onclick = saveCur; $("vDiscord").onclick = discordCur; $("vLink").onclick = copyLink;
  $("vFav").onclick = () => { const on = favToggle(cur); $("vFav").textContent = on ? "★ In Favorites" : "☆ Favorite"; $("vFav").classList.toggle("on", on); toast(on ? "Added to Favorites" : "Removed from Favorites"); drawResults(); drawFavRow(); };
  const segs = (id, attr, get, set) => $(id).querySelectorAll("button").forEach((b) => { b.classList.toggle("on", b.dataset[attr] === get()); b.onclick = () => { set(b.dataset[attr]); $(id).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); drawFav(); }; });
  segs("favSort", "s", () => FV.sort, (v) => { FV.sort = v; store.set("favSort", v); }); segs("favKind", "k", () => FV.kind, (v) => { FV.kind = v; });
  $("favNewCol").onclick = () => newCol();
  $("moreBtn").onclick = moreResults;
  $("vPage").onclick = () => { if (cur && cur.page) window.open(cur.page, "_blank"); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("view").hidden) closeItem();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "") || document.querySelector("dialog[open]");
    if (!$("view").hidden && !typing && !e.ctrlKey && !e.altKey && !e.metaKey) { if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); step(1); } else if (e.key === "Enter" && (document.activeElement || {}).tagName !== "BUTTON") { e.preventDefault(); discordCur(); } } if (e.key === "/" && document.activeElement !== $("q") && $("view").hidden) { e.preventDefault(); $("q").focus(); } });
  drawSettings(); drawRecent(); drawMoods(); drawFav();
  AGC.mount($("agcBox"));
  AGC.aiUses(["✦ AI search: the AI turns what you describe into the right searches, then looks at the candidates and puts the real matches first"]);
  AGC.netUses(["Every search: your words go to the sources you switched on", "Showing the GIFs and pictures they answer with", "Copy for Discord, Save and dragging one out: that one file is downloaded", "Open its page"]);
  addEventListener("agclaude-change", drawAi); drawAi();
  addEventListener("resize", fit); fitWatch(); setTimeout(fit, 60); setTimeout(fit, 600);
  initUpdates();
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));

  // text shared to the app from another Android app ("Share → aGoldenReaction"): that's what it searches for
  window.__sharedText = (t) => { const w = String(t || "").replace(/https?:\/\/\S+/g, " ").replace(/\s+/g, " ").trim().slice(0, 200); if (!w) { toast("There are no words in what was shared.", true); return; } closeItem(); tab("find"); $("q").value = w; search(w); };
  if (PHONE) { const t = window.AndroidNative.sharedText ? window.AndroidNative.sharedText() : ""; if (t) window.__sharedText(t); }
  $("q").focus();
}
start();
