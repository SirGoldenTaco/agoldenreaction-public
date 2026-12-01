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
if (DESK) { $("winCard").hidden = false; $("saveCard").hidden = false; }      // Settings → Window: the tray and start switches (Windows and Linux)
function toast(text, bad, ms) { const t = $("toast"); t.textContent = text; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), ms || 2600); }
const plain = (e) => (e && e.message) || String(e);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// other sites, read through the app (the phone's web view needs the app to fetch them; Windows reads them directly)
const viaApp = (u) => u;

/* ---------------------------------------------------------------- settings */
const DEF = { ai: false, aiModel: "claude-haiku-5-5", kind: "any", safe: true, srcTenor: false, srcBing: false, srcReddit: false, srcKlipy: false, srcGiphy: false, autoplay: false, keepQ: false, klipyKey: "", giphyKey: "" };
const OPT = Object.assign({}, DEF, store.get("opt", {}));
const saveOpt = () => store.set("opt", OPT);
const aiKey = () => String(store.get("aiKey", "") || "").trim();
const aiOn = () => !!OPT.ai && !!aiKey();

/* ---------------------------------------------------------------- favourites and recent searches (on this device) */
let FAV = store.get("fav", []);                 // [{ id, url, preview, still, title, page, src, kind, w, h, at }]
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
      page: x.itemurl || "", share: x.itemurl || gif.url, src: "Tenor", kind: "gif", w: (gif.dims || [])[0], h: (gif.dims || [])[1], size: gif.size });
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
    return big ? { id: "klipy:" + (x.id || x.slug), url: big.url, preview: small.url, still: still.url, title: x.title || "", page: x.slug ? "https://klipy.com/gifs/" + x.slug : "", share: big.url, src: "Klipy", kind: "gif", w: big.width, h: big.height } : null;
  }).filter(Boolean);
};

// GIPHY: with your free beta key from developers.giphy.com (100 searches an hour)
SRC.giphy = async (q, kind, page) => {
  if (!OPT.giphyKey || kind === "image") return [];
  const j = await getJson("https://api.giphy.com/v1/gifs/search?api_key=" + encodeURIComponent(OPT.giphyKey) + "&q=" + encodeURIComponent(q) + "&limit=40&offset=" + (page || 0) * 40 + "&rating=" + (OPT.safe ? "pg-13" : "r"));
  return (j.data || []).map((x) => { const i = x.images || {}, big = i.original || i.downsized; return big ? { id: "giphy:" + x.id, url: big.url, preview: (i.fixed_width || big).url, still: (i.fixed_width_still || i.original_still || big).url, title: x.title || "", page: x.url || "", share: x.url || big.url, src: "GIPHY", kind: "gif", w: +big.width, h: +big.height } : null; }).filter(Boolean);
};
const SOURCES = [["tenor", "srcTenor"], ["klipy", "srcKlipy"], ["giphy", "srcGiphy"], ["reddit", "srcReddit"], ["bing", "srcBing"]];

// every source for every phrase, at once; results mixed so the top of each source comes first
// page: 0 for a new search, 1, 2… for "More results" (the next batch from each source that's on); cursors keeps where
// a source that pages by token (Reddit) got to
async function gather(phrases, kind, onNote, page, cursors) {
  const jobs = []; page = page || 0; cursors = cursors || {};
  for (const p of phrases) for (const [name, opt] of SOURCES) if (OPT[opt]) jobs.push(SRC[name](p, kind, page, cursors[name + "|" + p] || (cursors[name + "|" + p] = {})).then((r) => ({ name, p, r }), (e) => { alog(name + " search failed: " + plain(e)); return { name, p, r: [], err: plain(e) }; }));
  const got = await Promise.all(jobs);
  const errs = got.filter((g) => g.err); if (errs.length && errs.length === got.length && onNote) onNote("No source answered: " + errs[0].err);
  const seen = new Set(), out = [];
  for (let i = 0; i < 50; i++) for (const g of got) { const x = g.r[i]; if (x && !seen.has(x.url)) { seen.add(x.url); out.push(x); } }
  return out;
}

/* ---------------------------------------------------------------- Claude (with your own Claude API key) */
async function claude(body) {
  if (!aiKey()) throw new Error("Add your Claude API key in Settings to use Claude.");
  const headers = { "content-type": "application/json", "x-api-key": aiKey(), "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" };
  const url = "https://api.anthropic.com/v1/messages", text = JSON.stringify(body);
  let r;
  if (DESK && window.native.httpPost) r = await window.native.httpPost(url, headers, text);
  else if (PHONE && window.AndroidNative.httpPost) r = await callAndroid("httpPost", [url, JSON.stringify(headers), text], 200000);
  else { const f = await fetch(url, { method: "POST", headers, body: text }); r = { ok: true, status: f.status, body: await f.text() }; }
  if (!r || !r.ok) throw new Error("Couldn't reach Claude. Check the internet connection.");
  let j = null; try { j = JSON.parse(r.body); } catch (e) {}
  if (r.status !== 200) throw new Error(r.status === 401 ? "That Claude API key isn't accepted. Check it in Settings." : r.status === 429 || r.status === 529 ? "Claude is busy right now. Try again in a minute." : (j && j.error && j.error.message) || "Claude answered " + r.status + ".");
  return j;
}
const claudeForm = (name, props) => ({ tools: [{ name, description: "Report the answer.", input_schema: { type: "object", properties: props, required: Object.keys(props) } }], tool_choice: { type: "auto" }, system: "Answer only by calling the " + name + " tool, with nothing else." });
function claudeJson(resp) {
  const parts = (resp && resp.content) || [], tool = parts.find((c) => c.type === "tool_use" && c.input);
  if (tool) return tool.input;
  throw new Error(resp && resp.stop_reason === "refusal" ? "Claude declined this search." : "Claude's answer couldn't be read.");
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
  const a = claudeJson(await claude({ model: OPT.aiModel, max_tokens: 600, ...claudeForm("search_plan", {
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
  onNote && onNote("Claude is looking at " + frames.filter(Boolean).length + " candidates…");
  const a = claudeJson(await claude({ model: OPT.aiModel, max_tokens: 1200, ...claudeForm("pick", {
    best: { type: "array", items: { type: "object", properties: { n: { type: "integer" }, why: { type: "string", description: "A few words on why it fits" } }, required: ["n", "why"] }, description: "Best first" },
  }), messages: [{ role: "user", content }] }));
  const order = [], why = {};
  for (const b of Array.isArray(a.best) ? a.best : []) { const n = parseInt(b.n, 10); if (n >= 0 && n < pool.length && frames[n] && !order.includes(n)) { order.push(n); why[pool[n].url] = String(b.why || "").slice(0, 120); } }
  return { order: order.map((n) => pool[n]), why };
}

/* ---------------------------------------------------------------- searching */
const R = { q: "", items: [], picks: [], why: {}, busy: 0, note: "", page: 0, plan: null, cursors: {}, kind: "", more: false };
const CACHE = store.get("aiCache", {});           // AI answers kept a week: the same search again costs nothing
async function search(q) {
  q = (q || $("q").value).trim(); if (!q) return;
  if (!SOURCES.some(([, o]) => OPT[o])) { toast("Switch on at least one source first: Settings → Sources.", true, 7000); tab("set"); return; }
  $("q").value = q; remember(q);
  const my = ++R.busy, kind = OPT.kind;
  Object.assign(R, { q, items: [], picks: [], why: {}, note: "", page: 0, plan: null, cursors: {}, kind, more: false });
  setNote(aiOn() ? "Claude is planning the search…" : "Searching…"); drawResults();
  const note = (t) => { if (my === R.busy) setNote(t); };
  let plan = { phrases: [q], looks: "" };
  const key = kind + "|" + q.toLowerCase(), kept = CACHE[key] && Date.now() - CACHE[key].at < 7 * 864e5 ? CACHE[key] : null;
  try {
    if (aiOn()) { try { plan = kept ? kept.plan : await aiPlan(q, kind); } catch (e) { note("Claude couldn't plan this one (" + plain(e) + "): plain search."); alog("ai plan failed: " + plain(e)); } }
    if (my !== R.busy) return;
    note("Searching " + plan.phrases.map((p) => "“" + p + "”").join(", ") + "…");
    const items = await gather(plan.phrases, kind, note, 0, R.cursors);
    if (my !== R.busy) return;
    R.items = items; R.plan = plan; R.more = items.length > 0; drawResults();
    if (!items.length) { note("Nothing found. Try other words."); return; }
    if (aiOn()) {
      if (kept && kept.picks) { R.picks = kept.picks; R.why = kept.why || {}; }
      else {
        try { const r = await aiRank(q, plan, items, note); if (my !== R.busy) return; R.picks = r.order; R.why = r.why; CACHE[key] = { at: Date.now(), plan, picks: r.order, why: r.why }; pruneCache(); }
        catch (e) { note("Claude couldn't sort these (" + plain(e) + "). Showing everything found."); alog("ai rank failed: " + plain(e)); drawResults(); return; }
      }
      note(R.picks.length ? "" : "Claude didn't find a great match: here is everything found.");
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
  if (why) { b.title = why; b.appendChild(el("div", "why", why)); }
  b.onclick = () => openItem(it);
  return b;
}
function drawResults() {
  const top = $("picks"), rest = $("results");
  top.textContent = ""; rest.textContent = "";
  $("picksWrap").hidden = !R.picks.length;
  R.picks.forEach((it) => top.appendChild(tile(it, R.why[it.url])));
  const inTop = new Set(R.picks.map((x) => x.url));
  const others = R.items.filter((x) => !inTop.has(x.url));
  $("resultsHead").hidden = !others.length; $("resultsHead").firstChild.textContent = R.picks.length ? "Everything found" : "Results";
  others.forEach((it) => rest.appendChild(tile(it)));
  const mb = $("moreBtn"); if (mb) { $("moreRow").hidden = !(R.items.length && (R.more || R.loadingMore)); mb.disabled = !!R.loadingMore; mb.textContent = R.loadingMore ? "Loading more…" : "More results"; }
}
function drawFav() {
  const g = $("fav"); if (!g) return; g.textContent = "";
  const f = ($("favQ").value || "").trim().toLowerCase();
  const list = FAV.filter((x) => !f || String(x.title || "").toLowerCase().includes(f));
  list.forEach((it) => { const t = tile(it); const x = el("button", "x", "✕"); x.type = "button"; x.title = "Remove from Favorites"; x.onclick = (e) => { e.stopPropagation(); favToggle(it); toast("Removed from Favorites"); }; t.appendChild(x); g.appendChild(t); });
  $("favMsg").hidden = !!FAV.length; $("favCount").textContent = FAV.length ? "(" + FAV.length + ")" : "";
}
function drawRecent() {
  const r = $("recent"); r.textContent = "";
  (OPT.keepQ ? RECENT : []).slice(0, 10).forEach((q) => { const c = el("span", "rc"); const b = el("button", "", q); b.type = "button"; b.onclick = () => search(q); const x = el("button", "rx", "✕"); x.type = "button"; x.title = "Forget this search"; x.onclick = () => { RECENT = RECENT.filter((y) => y !== q); store.set("recent", RECENT); drawRecent(); }; c.append(b, x); r.appendChild(c); });
  if (RECENT.length) { const all = el("button", "link", "Clear all"); all.type = "button"; all.onclick = () => { RECENT = []; store.set("recent", RECENT); drawRecent(); }; r.appendChild(all); }
  r.hidden = !RECENT.length || !OPT.keepQ;
}

/* ---------------------------------------------------------------- one GIF or picture: save, favourite, Discord */
let cur = null;
const fileName = (it) => { const base = String(it.title || "reaction").replace(/\b(gif|GIF)\b/g, "").replace(/[^\w\- ]+/g, " ").trim().replace(/\s+/g, "-").slice(0, 50) || "reaction"; const ext = it.kind === "gif" ? "gif" : (/\.(png|webp|jpe?g)(\?|$)/i.exec(it.url) || [, "jpg"])[1].replace("jpeg", "jpg"); return base + "." + ext; };
const mimeOf = (it) => (it.kind === "gif" ? "image/gif" : /\.png/i.test(it.url) ? "image/png" : /\.webp/i.test(it.url) ? "image/webp" : "image/jpeg");
function openItem(it) {
  cur = it;
  $("vImg").src = it.url; $("vImg").alt = it.title || "";
  $("vTitle").textContent = it.title || (it.kind === "gif" ? "GIF" : "Picture");
  $("vInfo").textContent = [it.src, it.w && it.h ? it.w + "×" + it.h : "", it.size ? fmtSize(it.size) : ""].filter(Boolean).join(" · ");
  $("vFav").textContent = favHas(it) ? "★ In Favorites" : "☆ Favorite"; $("vFav").classList.toggle("on", favHas(it));
  $("vPage").hidden = !it.page;
  $("vDiscord").textContent = PHONE ? "Share to Discord" : "Copy for Discord";
  $("view").hidden = false; document.body.classList.add("viewing");
}
function closeItem() { $("view").hidden = true; document.body.classList.remove("viewing"); $("vImg").removeAttribute("src"); cur = null; }
window.agBack = () => { if (!$("view").hidden) { closeItem(); return true; } return false; };      // the phone's Back closes the view first

async function saveCur() {
  const it = cur; if (!it) return;
  toast("Saving…");
  const r = await NATIVE.save(it.url, fileName(it), mimeOf(it));
  if (r && r.ok) { toast(r.browser ? "Downloading" : PHONE ? "Saved to Download/aGoldenReaction" : "Saved to " + (r.path ? r.path.replace(/[\\/][^\\/]*$/, "") : "your folder")); alog("saved " + it.src + " " + it.kind); }
  else toast("Couldn't save it: " + ((r && r.error) || "no answer"), true, 5000);
}
async function discordCur() {
  const it = cur; if (!it) return;
  if (DESK && window.native.copyFileFromUrl) {
    toast("Getting it ready…");
    const r = await window.native.copyFileFromUrl(it.url, fileName(it));
    if (r && r.ok && r.linkOnly) toast("Copied its link (to copy the file itself on Linux, install xclip or wl-clipboard). Paste it in Discord (Ctrl+V).", false, 6500);
    else if (r && r.ok) toast("Copied: paste it in Discord (Ctrl+V). " + (it.kind === "gif" ? "It stays animated." : ""), false, 4500);
    else toast("Couldn't copy it: " + ((r && r.error) || "no answer"), true, 5000);
    return;
  }
  if (PHONE) {
    toast("Getting it ready…");
    const r = await NATIVE.save(it.url, fileName(it), mimeOf(it));
    if (!r || !r.ok) { toast("Couldn't get it: " + ((r && r.error) || "no answer"), true, 5000); return; }
    try { if (window.AndroidNative.shareTo) window.AndroidNative.shareTo(r.uri, mimeOf(it), "com.discord"); else NATIVE.share(r, mimeOf(it)); } catch (e) { NATIVE.share(r, mimeOf(it)); }
    return;
  }
  copyLink();
}
async function copyLink() {
  const it = cur; if (!it) return;
  // Discord shows Tenor, GIPHY and Klipy links as the moving GIF itself
  const link = it.share || it.url;
  try { if (DESK && window.native.copyText) await window.native.copyText(link); else if (PHONE && window.AndroidNative.copyText) window.AndroidNative.copyText(link); else await navigator.clipboard.writeText(link); toast("Link copied"); }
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
  ["find", "fav", "set"].forEach((x) => ($("tab-" + x).hidden = x !== t));
  if (t === "fav") drawFav();
}
function drawSettings() {
  const sw = (id, key, inv) => { const i = $(id); if (!i) return; i.checked = inv ? !OPT[key] : !!OPT[key]; i.onchange = () => { OPT[key] = inv ? !i.checked : i.checked; saveOpt(); drawAi(); }; };
  $("oKeepQ").checked = !!OPT.keepQ;
  $("oKeepQ").onchange = async () => {
    OPT.keepQ = $("oKeepQ").checked; saveOpt();
    if (!OPT.keepQ && RECENT.length && await ask("Remembering searches is off now. Forget the " + RECENT.length + " search" + (RECENT.length === 1 ? "" : "es") + " already kept?", "Forget them", "Keep them")) { RECENT = []; store.set("recent", RECENT); toast("Searches forgotten"); }
    drawRecent();
  };
  sw("oAi", "ai"); sw("oSafe", "safe", true); sw("oAuto", "autoplay"); sw("sTenor", "srcTenor"); sw("sBing", "srcBing"); sw("sReddit", "srcReddit"); sw("sKlipy", "srcKlipy"); sw("sGiphy", "srcGiphy");
  $("aiModel").value = OPT.aiModel; $("aiModel").onchange = () => { OPT.aiModel = $("aiModel").value; saveOpt(); };
  $("aiKey").value = aiKey(); $("aiKey").onchange = () => { store.set("aiKey", $("aiKey").value.trim()); drawAi(); };
  $("klipyKey").value = OPT.klipyKey; $("klipyKey").onchange = () => { OPT.klipyKey = $("klipyKey").value.trim(); saveOpt(); };
  $("giphyKey").value = OPT.giphyKey; $("giphyKey").onchange = () => { OPT.giphyKey = $("giphyKey").value.trim(); saveOpt(); };
  $("clearCache").onclick = () => { for (const k of Object.keys(CACHE)) delete CACHE[k]; store.set("aiCache", CACHE); toast("Claude's kept answers are cleared"); };
  drawAi();
}
function drawAi() {
  const s = $("aiState"); if (!s) return;
  s.textContent = !OPT.ai ? "Off: plain search (your words go straight to the sources)." : aiKey() ? "On, with your Claude API key: each search sends your words and small still frames of the candidates to Anthropic." : "Add your Claude API key above to turn it on.";
  $("aiBadge").hidden = !aiOn();
}

function start() {
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
  $("go").onclick = () => search();
  $("q").onkeydown = (e) => { if (e.key === "Enter") search(); };
  const kinds = $("kinds");
  kinds.querySelectorAll("button").forEach((b) => { b.classList.toggle("on", b.dataset.k === OPT.kind); b.onclick = () => { OPT.kind = b.dataset.k; saveOpt(); kinds.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); if (R.q) search(R.q); }; });
  $("favQ").oninput = drawFav;
  $("vClose").onclick = closeItem; $("view").onclick = (e) => { if (e.target.id === "view") closeItem(); };
  $("vSave").onclick = saveCur; $("vDiscord").onclick = discordCur; $("vLink").onclick = copyLink;
  $("vFav").onclick = () => { const on = favToggle(cur); $("vFav").textContent = on ? "★ In Favorites" : "☆ Favorite"; $("vFav").classList.toggle("on", on); toast(on ? "Added to Favorites" : "Removed from Favorites"); drawResults(); };
  $("moreBtn").onclick = moreResults;
  $("vPage").onclick = () => { if (cur && cur.page) window.open(cur.page, "_blank"); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("view").hidden) closeItem(); if (e.key === "/" && document.activeElement !== $("q") && $("view").hidden) { e.preventDefault(); $("q").focus(); } });
  drawSettings(); drawRecent(); drawFav();
  initUpdates();
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));
  alog("opened" + (DESK ? (/Linux/.test(navigator.userAgent) ? " on Linux" : " on Windows") : ""));
  $("q").focus();
}
start();
