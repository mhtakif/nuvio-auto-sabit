// Sabit Slot Calistirici — 4. HTTP Kaynak (4.4kHttpKaynak)
// QuickJS & Hermes uyumlu · Sifir setTimeout · Guncelleme gerektirmez
(function(globalScope) {
  "use strict";

  var SLOT_ID = "4.4kHttpKaynak";
  var DISPLAY_NAME = "4. HTTP Kaynak";
  var POOL_ID = "http4k";
  var ACTIVE_CONFIG_URL = "https://raw.githubusercontent.com/mhtakif/nuvio-auto-sabit/main/active-config.json";
  var RUNTIME_BUNDLE_URL = "https://raw.githubusercontent.com/mhtakif/nuvio-auto-sabit/main/runtime-bundle.json";
  var TMDB_KEY = "439c478a771f35c05022f9feabcca01c";
  var CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
  var FALLBACK = {"scoring":{"dolbyVision":100,"hdr":60,"res4k":50,"remux":40,"res1080p":20,"gbMultiplier":2,"unknownSize4kVirtualGb":15,"minSeeders":3,"lowSeederThreshold":10,"lowSeederPenalty":-65,"seederWeight":35,"zeroSeederPenalty":-500},"resolutions":{"allow4k":true,"allow1080p":true,"allow720p":false,"autoFallback720p":true},"poolOverrides":{},"slot":{"slotId":"4.4kHttpKaynak","poolId":"http4k","displayName":"4. HTTP Kaynak","active":true,"source":{"id":"hs_sootio","name":"[HS+] Sootio","kind":"stremio","url":"https://sooti.info/%7B%22DebridServices%22%3A%5B%7B%22provider%22%3A%22httpstreaming%22%2C%22http4khdhub%22%3Atrue%2C%22httpHDHub4u%22%3Atrue%2C%22httpMoviesDrive%22%3Atrue%2C%22httpMalluMv%22%3Atrue%2C%22httpCineDoze%22%3Atrue%2C%22httpVixSrc%22%3Atrue%2C%22httpAnimeFlix%22%3Atrue%2C%22http111477%22%3Afalse%2C%22httpPixeldrain%22%3Atrue%2C%22httpMkvBase%22%3Atrue%2C%22httpVadapav%22%3Afalse%2C%22httpMkvDrama%22%3Afalse%2C%22enableProxy%22%3Afalse%2C%22proxyUrl%22%3A%22%22%2C%22proxyPassword%22%3A%22%22%7D%5D%2C%22Languages%22%3A%5B%5D%2C%22Resolutions%22%3A%5B%222160p%22%2C%221080p%22%5D%2C%22Scrapers%22%3A%5B%221337x%22%2C%22knaben%22%2C%22torrents-csv%22%2C%22rarbg%22%2C%22extto%22%2C%22limetorrents%22%5D%2C%22IndexerScrapers%22%3A%5B%22stremthru%22%5D%2C%22ScrapersConfigured%22%3Atrue%2C%22minSize%22%3A0%2C%22maxSize%22%3A200%2C%22ShowCatalog%22%3Atrue%2C%22ProxyApplyAll%22%3Afalse%2C%22DebridProvider%22%3A%22httpstreaming%22%7D/manifest.json","addonRoot":"https://sooti.info/%7B%22DebridServices%22%3A%5B%7B%22provider%22%3A%22httpstreaming%22%2C%22http4khdhub%22%3Atrue%2C%22httpHDHub4u%22%3Atrue%2C%22httpMoviesDrive%22%3Atrue%2C%22httpMalluMv%22%3Atrue%2C%22httpCineDoze%22%3Atrue%2C%22httpVixSrc%22%3Atrue%2C%22httpAnimeFlix%22%3Atrue%2C%22http111477%22%3Afalse%2C%22httpPixeldrain%22%3Atrue%2C%22httpMkvBase%22%3Atrue%2C%22httpVadapav%22%3Afalse%2C%22httpMkvDrama%22%3Afalse%2C%22enableProxy%22%3Afalse%2C%22proxyUrl%22%3A%22%22%2C%22proxyPassword%22%3A%22%22%7D%5D%2C%22Languages%22%3A%5B%5D%2C%22Resolutions%22%3A%5B%222160p%22%2C%221080p%22%5D%2C%22Scrapers%22%3A%5B%221337x%22%2C%22knaben%22%2C%22torrents-csv%22%2C%22rarbg%22%2C%22extto%22%2C%22limetorrents%22%5D%2C%22IndexerScrapers%22%3A%5B%22stremthru%22%5D%2C%22ScrapersConfigured%22%3Atrue%2C%22minSize%22%3A0%2C%22maxSize%22%3A200%2C%22ShowCatalog%22%3Atrue%2C%22ProxyApplyAll%22%3Afalse%2C%22DebridProvider%22%3A%22httpstreaming%22%7D","providerId":"hs_sootio","idPrefixes":["tt"],"supportedTypes":["movie","series","anime","other"]},"quotas":{"movieMaxStreams":3,"seriesMaxStreams":3},"telemetry":{"effectiveMs":1363,"speedSource":"runner_ip","moviePass":2,"movieTotal":2,"seriesPass":2,"seriesTotal":2,"geoBlockedTrusted":false,"mediaProbe":{"status":"VERIFIED","verified":true,"realResolution":"4K","avgBitrateMbps":16.18,"durationSec":3690.6,"videoCodec":"hevc","audioCodec":"aac","fake4k":false}}}};

  function fetchJsonSafe(url, headers) {
    if (typeof fetch !== "function") return Promise.resolve(null);
    return fetch(url, {
      headers: Object.assign({ "User-Agent": CHROME_UA, "Accept": "application/json" }, headers || {})
    }).then(function(r) {
      if (!r || !r.ok) return null;
      return r.text().then(function(t) {
        if (!t || t.trim().charAt(0) === "<") return null;
        try { return JSON.parse(t); } catch (e) { return null; }
      });
    }).catch(function() { return null; });
  }

  function loadLiveConfig() {
    return fetchJsonSafe(ACTIVE_CONFIG_URL).then(function(cfg) {
      if (cfg && cfg.slots && cfg.slots[SLOT_ID]) {
        return {
          scoring: cfg.scoring || FALLBACK.scoring,
          resolutions: cfg.resolutions || FALLBACK.resolutions,
          poolOverrides: cfg.poolOverrides || FALLBACK.poolOverrides || {},
          slot: cfg.slots[SLOT_ID]
        };
      }
      return FALLBACK;
    });
  }

  var metaCache = globalScope.__nahMetaCache || (globalScope.__nahMetaCache = {});
  function resolveTmdbMeta(tmdbId, mediaType) {
    var sId = String(tmdbId || "").trim();
    if (/^tt\d+/i.test(sId)) return Promise.resolve({ imdbId: sId, titles: [] });
    var t = (mediaType === "tv" || mediaType === "series") ? "tv" : "movie";
    var key = t + ":" + sId;
    if (metaCache[key]) return Promise.resolve(metaCache[key]);
    var url = "https://api.themoviedb.org/3/" + t + "/" + encodeURIComponent(sId) + "?api_key=" + TMDB_KEY + "&language=en-US&append_to_response=external_ids";
    return fetchJsonSafe(url).then(function(d) {
      var imdb = (d && d.external_ids && d.external_ids.imdb_id) ? String(d.external_ids.imdb_id) : ((d && d.imdb_id) ? String(d.imdb_id) : "");
      var titles = [];
      if (d) {
        if (d.name) titles.push(String(d.name));
        if (d.original_name && titles.indexOf(String(d.original_name)) === -1) titles.push(String(d.original_name));
        if (d.title) titles.push(String(d.title));
        if (d.original_title && titles.indexOf(String(d.original_title)) === -1) titles.push(String(d.original_title));
      }
      var res = { imdbId: imdb, titles: titles };
      if (imdb || titles.length > 0) metaCache[key] = res;
      return res;
    });
  }

  function isFakeHtml(u) {
    var p = String(u || "").split("?")[0].split("#")[0].toLowerCase();
    return /\.html?$/.test(p) || /\.php$/.test(p);
  }

  var DEFAULT_TRACKERS = [
    "udp://tracker.opentrackr.org:1337/announce",
    "udp://open.stealth.si:80/announce",
    "udp://tracker.torrent.eu.org:451/announce",
    "udp://exodus.desync.com:6969/announce"
  ];

  function extractBtih(u) {
    var m = String(u || "").match(/btih:([a-fA-F0-9]{32,40}|[a-zA-Z2-7]{32})/);
    return m ? m[1].toLowerCase() : "";
  }

  function buildMagnetUrl(hash, displayName, sources) {
    var h = String(hash || "").trim().toLowerCase();
    if (!h) return "";
    var mag = "magnet:?xt=urn:btih:" + h;
    var dn = String(displayName || "").replace(/[\uD800-\uDFFF]/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
    if (dn) { try { mag += "&dn=" + encodeURIComponent(dn); } catch (e) {} }
    var trs = [];
    function addTr(raw) {
      var v = String(raw || "").trim();
      if (!v || /^dht:/i.test(v)) return;
      if (/^tracker:/i.test(v)) v = v.slice(8).trim();
      if (/^(?:udp|https?|wss?):\/\//i.test(v) && trs.indexOf(v) === -1) trs.push(v);
    }
    if (Array.isArray(sources)) {
      for (var i = 0; i < sources.length && trs.length < 10; i++) addTr(sources[i]);
    }
    if (trs.length < 3) {
      for (var j = 0; j < DEFAULT_TRACKERS.length && trs.length < 6; j++) addTr(DEFAULT_TRACKERS[j]);
    }
    for (var k = 0; k < trs.length; k++) mag += "&tr=" + encodeURIComponent(trs[k]);
    return mag;
  }

  var STOPWORDS = { the:1, and:1, for:1, with:1, from:1, into:1, over:1, after:1, part:1, la:1, el:1, los:1, las:1, de:1, del:1, der:1, die:1, das:1, les:1, des:1, une:1, bir:1, ve:1 };
  function normWords(s) {
    return String(s || "").toLowerCase()
      .replace(/[áàâä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîïı]/g, "i")
      .replace(/[óòôö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c")
      .replace(/ñ/g, "n").replace(/ş/g, "s").replace(/ğ/g, "g")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function matchShowTitle(item, expectedTitles) {
    if (!Array.isArray(expectedTitles) || expectedTitles.length === 0) return true;
    var hay = " " + normWords([
      item && item.behaviorHints && item.behaviorHints.filename || "",
      item && item.title || "",
      item && item.description || "",
      item && item.name || ""
    ].join(" ")) + " ";
    if (!hay.trim()) return true;
    for (var ti = 0; ti < expectedTitles.length; ti++) {
      var all = normWords(expectedTitles[ti]).split(/\s+/);
      var toks = [];
      for (var wi = 0; wi < all.length; wi++) {
        var w = all[wi];
        if (w.length >= 3 && !STOPWORDS[w] && !/^(?:19|20)\d{2}$/.test(w)) toks.push(w);
      }
      if (toks.length === 0) {
        for (var wj = 0; wj < all.length; wj++) { if (all[wj].length >= 2) toks.push(all[wj]); }
      }
      if (toks.length === 0) continue;
      var hits = 0;
      for (var k = 0; k < toks.length; k++) {
        var tk = toks[k];
        if (hay.indexOf(" " + tk + " ") !== -1 || (tk.length >= 4 && hay.indexOf(tk) !== -1) || (tk.length >= 7 && hay.indexOf(" " + tk.slice(0, 6)) !== -1)) hits++;
      }
      var req = toks.length <= 2 ? toks.length : Math.ceil(toks.length * 0.6);
      if (hits >= req) return true;
    }
    return false;
  }

  function matchEpisode(item, season, episode, expectedTitles) {
    var ts = Number(season), te = Number(episode);
    if (!ts || !te) return true;
    var rawUrl = String(item && item.url || "").trim();
    var isTor = Boolean(item && item.infoHash) || /^magnet:/i.test(rawUrl);
    var text = [
      item && item.behaviorHints && item.behaviorHints.filename || "",
      item && item.title || "",
      item && item.description || "",
      item && item.name || "",
      isTor ? "" : rawUrl
    ].join(" ");
    if (!text.trim()) return false;

    if (isTor) {
      if (!matchShowTitle(item, expectedTitles)) return false;
      // Nuvio TV LocalScraperResult drops fileIdx -> reject fileIdx > 0 & season packs so wrong episode never plays!
      if (typeof (item && item.fileIdx) === "number" && item.fileIdx > 0) return false;
      if (/(?:^|[^a-z0-9])(complete[\s._-]*(?:series|season|s\d{1,2})?|season[\s._-]*pack|full[\s._-]*season|all[\s._-]*episodes|integral|boxset|collection|batch)(?:$|[^a-z0-9])/i.test(text)) return false;
      if (/(?:^|[^a-z0-9])s\d{1,2}\s*[-~]\s*s?\d{1,2}(?:$|[^a-z0-9])/i.test(text)) return false;
      if (/(?:season|temporada|sezon)[\s._-]*\d{1,2}\s*[-~]\s*\d{1,2}/i.test(text)) return false;
      if (/cap\.?\s*\d{3,4}\s*[_-]\s*\d{3,4}/i.test(text)) return false;
    }

    var se = [], m, re = /s(\d{1,2})[\s._-]*e(\d{1,3})(?:[\s._-]*(?:e|-)[\s._-]*(\d{1,3}))?/gi;
    while ((m = re.exec(text)) !== null) {
      se.push({ s: Number(m[1]), a: Number(m[2]), b: m[3] ? Number(m[3]) : Number(m[2]) });
    }
    if (se.length > 0) {
      if (isTor) {
        var seenSe = {};
        for (var i = 0; i < se.length; i++) {
          if (se[i].b > se[i].a) return false;
          seenSe[se[i].s + "x" + se[i].a] = 1;
        }
        if (Object.keys(seenSe).length > 1) return false;
        return se[0].s === ts && se[0].a === te;
      }
      for (var j = 0; j < se.length; j++) {
        if (se[j].s === ts && te >= se[j].a && te <= Math.max(se[j].a, se[j].b)) return true;
      }
      return false;
    }

    var xArr = [], xm, xRe = /(?:^|[^a-z0-9])(\d{1,2})x(\d{1,3})(?:$|[^a-z0-9])/gi;
    while ((xm = xRe.exec(text)) !== null) xArr.push({ s: Number(xm[1]), e: Number(xm[2]) });
    if (xArr.length > 0) {
      if (isTor) {
        var seenX = {};
        for (var xi = 0; xi < xArr.length; xi++) seenX[xArr[xi].s + "x" + xArr[xi].e] = 1;
        if (Object.keys(seenX).length > 1) return false;
      }
      for (var xj = 0; xj < xArr.length; xj++) {
        if (xArr[xj].s === ts && xArr[xj].e === te) return true;
      }
      return false;
    }

    var vm = text.match(/(?:season|sezon|temporada)[\s._:-]*(\d{1,2})[\s\S]{0,24}?(?:episode|bolum|bölüm|ep|cap\.?)[\s._:-]*(\d{1,3})/i);
    if (vm) return Number(vm[1]) === ts && Number(vm[2]) === te;

    var caps = [], cm, capRe = /(?:\[|\b)cap\.?\s*(\d{3,4})(?:\]|\b)/gi;
    while ((cm = capRe.exec(text)) !== null) {
      var cr = cm[1];
      caps.push({ s: Number(cr.slice(0, cr.length - 2)), e: Number(cr.slice(-2)) });
    }
    if (caps.length > 0) {
      if (isTor) {
        var seenC = {};
        for (var ci = 0; ci < caps.length; ci++) seenC[caps[ci].s + "x" + caps[ci].e] = 1;
        if (Object.keys(seenC).length > 1) return false;
      }
      for (var cj = 0; cj < caps.length; cj++) {
        if (caps[cj].s === ts && caps[cj].e === te) return true;
      }
      return false;
    }

    if (isTor) return false;
    var otherS = text.match(/(?:^|[^a-z0-9])s(\d{2})(?:$|[^a-z0-9])/i);
    if (otherS && Number(otherS[1]) !== ts) return false;
    return /^https?:\/\//i.test(rawUrl);
  }

  function parseSizeGb(item, txt) {
    if (item && item.behaviorHints && Number(item.behaviorHints.videoSize) > 0) {
      return Number(item.behaviorHints.videoSize) / 1073741824;
    }
    var re = /(\d+(?:[.,]\d+)?)\s*(tib|tb|gib|gb|mib|mb)(?:$|[^a-z0-9])/gi;
    var m, best = 0;
    while ((m = re.exec(txt)) !== null) {
      var n = parseFloat(m[1].replace(",", "."));
      if (!n || n <= 0) continue;
      var u = m[2].toLowerCase();
      var gb = (u === "tb" || u === "tib") ? n * 1024 : ((u === "mb" || u === "mib") ? n / 1024 : n);
      if (gb > best && gb <= 500) best = gb;
    }
    return Math.round(best * 100) / 100;
  }

  function parseSeeders(item, txt) {
    if (typeof (item && item.seeders) === "number") return Math.max(0, Math.floor(item.seeders));
    var pats = [/👤\s*(\d{1,6})/, /seeds?[:\s]+(\d{1,6})/i, /seeders?[:\s]+(\d{1,6})/i];
    for (var i = 0; i < pats.length; i++) {
      var m = txt.match(pats[i]);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  }

  function detectRes(txt) {
    if (/(?:^|[^a-z0-9])(2160p?|4k|uhd)(?:$|[^a-z0-9])/i.test(txt) || /2160p/i.test(txt)) return "4K";
    if (/(?:^|[^a-z0-9])(1440p?|2k)(?:$|[^a-z0-9])/i.test(txt)) return "1440p";
    if (/(?:^|[^a-z0-9])(1080p?|fhd)(?:$|[^a-z0-9])/i.test(txt) || /1080p/i.test(txt)) return "1080p";
    if (/(?:^|[^a-z0-9])720p?(?:$|[^a-z0-9])/i.test(txt) || /720p/i.test(txt)) return "720p";
    return "OTHER";
  }

  function cleanSrcLabel(name) {
    return String(name || "Kaynak")
      .replace(/\s*\((?:BigBull TR|Manitux TR|Anthology TR|MHTA 4K|SA7ANI CB Providers|Phuanh 4K Direct|Phuanh Direct Streams|Nuvio All-in-One|Yoruix 4K|Yoruix Providers)\)\s*$/i, "")
      .trim() || "Kaynak";
  }

  function extractRichMeta(it, txt, url, hasHttp, hasTor) {
    var t = String(txt || "");
    var isDv = /(?:^|[^a-z0-9])(dolby[\s._-]?vision|dovi|dv)(?:$|[^a-z0-9])/i.test(t);
    var isHdr10Plus = /(?:^|[^a-z0-9])(hdr10\+|hdr10plus)(?:$|[^a-z0-9])/i.test(t);
    var isHdr10 = !isHdr10Plus && /(?:^|[^a-z0-9])hdr10(?:$|[^a-z0-9])/i.test(t);
    var isHlg = /(?:^|[^a-z0-9])hlg(?:$|[^a-z0-9])/i.test(t);
    var isHdr = isHdr10Plus || isHdr10 || isHlg || /(?:^|[^a-z0-9])(hdr|pq10)(?:$|[^a-z0-9])/i.test(t);
    var hdrLabel = isHdr10Plus ? "HDR10+" : (isHdr10 ? "HDR10" : (isHlg ? "HLG" : (isHdr ? "HDR" : "")));

    var isRemux = /(?:^|[^a-z0-9])(remux|bdmv|bluray[\s._-]?disc)(?:$|[^a-z0-9])/i.test(t);
    var releaseType = "";
    if (isRemux) releaseType = "REMUX";
    else if (/(?:uhd[\s._-]?blu[\s._-]?ray|2160p[\s._-]?blu[\s._-]?ray)/i.test(t)) releaseType = "UHD BluRay";
    else if (/(?:^|[^a-z0-9])(blu[\s._-]?ray|bdrip|brrip)(?:$|[^a-z0-9])/i.test(t)) releaseType = "BluRay";
    else if (/(?:^|[^a-z0-9])web[\s._-]?dl(?:$|[^a-z0-9])/i.test(t)) releaseType = "WEB-DL";
    else if (/(?:^|[^a-z0-9])web[\s._-]?rip(?:$|[^a-z0-9])/i.test(t)) releaseType = "WEBRip";
    else if (/(?:^|[^a-z0-9])hdtv(?:$|[^a-z0-9])/i.test(t)) releaseType = "HDTV";

    var vCodec = "";
    if (/(?:^|[^a-z0-9])av1(?:$|[^a-z0-9])/i.test(t)) vCodec = "AV1";
    else if (/(?:^|[^a-z0-9])(hevc|x265|h[\s._-]?265)(?:$|[^a-z0-9])/i.test(t)) vCodec = "HEVC";
    else if (/(?:^|[^a-z0-9])(x264|h[\s._-]?264|avc)(?:$|[^a-z0-9])/i.test(t)) vCodec = "x264";
    var is10Bit = /(?:^|[^a-z0-9])(10[\s._-]?bit|hi10p)(?:$|[^a-z0-9])/i.test(t);
    var videoCodec = vCodec ? (is10Bit ? (vCodec + " 10-bit") : vCodec) : (is10Bit ? "10-bit" : "");

    var hasAtmos = /(?:^|[^a-z0-9])atmos(?:$|[^a-z0-9])/i.test(t);
    var aCodec = "";
    if (/(?:^|[^a-z0-9])true[\s._-]?hd(?:$|[^a-z0-9])/i.test(t)) aCodec = hasAtmos ? "TrueHD Atmos" : "TrueHD";
    else if (/(?:^|[^a-z0-9])dts[\s._-]?x(?:$|[^a-z0-9])/i.test(t)) aCodec = "DTS:X";
    else if (/(?:^|[^a-z0-9])dts[\s._-]?hd[\s._-]?ma(?:$|[^a-z0-9])/i.test(t)) aCodec = "DTS-HD MA";
    else if (/(?:^|[^a-z0-9])dts[\s._-]?hd(?:$|[^a-z0-9])/i.test(t)) aCodec = "DTS-HD";
    else if (/(?:^|[^a-z0-9])(ddp|dd\+|e[\s._-]?ac[\s._-]?3|eac3)(?:$|[^a-z0-9])/i.test(t)) aCodec = hasAtmos ? "DDP Atmos" : "DDP";
    else if (hasAtmos) aCodec = "Atmos";
    else if (/(?:^|[^a-z0-9])dts(?:$|[^a-z0-9])/i.test(t)) aCodec = "DTS";
    else if (/(?:^|[^a-z0-9])(ac3|dd5[\s._-]?1|dolby[\s._-]?digital)(?:$|[^a-z0-9])/i.test(t)) aCodec = "AC3";
    else if (/(?:^|[^a-z0-9])flac(?:$|[^a-z0-9])/i.test(t)) aCodec = "FLAC";
    else if (/(?:^|[^a-z0-9])aac(?:$|[^a-z0-9])/i.test(t)) aCodec = "AAC";
    else if (/(?:^|[^a-z0-9])opus(?:$|[^a-z0-9])/i.test(t)) aCodec = "Opus";

    var chM = t.match(/(?:^|[^0-9])(7\.1|5\.1|2\.0)(?:$|[^0-9])/);
    var ch = chM ? chM[1] : "";
    var audioInfo = (aCodec && ch) ? (aCodec + " " + ch) : (aCodec || ch);

    var tLow = t.toLowerCase();
    var hasDub = /(?:dublaj|tr\s*dub|türkçe\s*dub|turkce\s*dub|ses\s*:\s*(?:tr|türkçe|turkce|🇹🇷))/i.test(tLow);
    var hasDual = /(?:çift\s*ses|cift\s*ses|\bdual\b)/i.test(tLow);
    var hasMulti = /\bmulti\b/i.test(tLow);
    var hasTr = /(?:🇹🇷|türkçe|turkce|turkish|\btr\b)/i.test(tLow);
    var hasSub = /(?:altyaz[ıi]l[ıi]|tr\s*altyaz|subbed)/i.test(tLow);
    var hasOrig = /(?:ses\s*:\s*(?:orijinal|original|ingilizce)|orijinal\s+ses)/i.test(tLow);

    var langShort = "", langDetail = "";
    if (hasDub && (hasDual || hasSub)) { langShort = "🇹🇷 Çift Ses"; langDetail = "Türkçe Dublaj + Altyazı (Çift Ses)"; }
    else if (hasDub) { langShort = "🇹🇷 Dublaj"; langDetail = "Türkçe Dublaj"; }
    else if (hasDual) { langShort = "Çift Ses"; langDetail = hasTr ? "Çift Ses (TR/EN)" : "Çift Ses (DUAL)"; }
    else if (hasMulti) { langShort = hasTr ? "MULTI · TR" : "MULTI"; langDetail = hasTr ? "MULTI (TR/EN)" : "MULTI"; }
    else if (hasSub || hasOrig) { langShort = "TR Altyazılı"; langDetail = "Türkçe Altyazılı (Orijinal Ses)"; }
    else if (hasTr) { langShort = "🇹🇷 TR"; langDetail = "Türkçe"; }

    var streamType = "";
    var uLow = String(url || "").toLowerCase();
    if (hasHttp) {
      if (/\.m3u8(?:$|\?)|\/hls\//i.test(uLow)) streamType = "HLS";
      else if (/\.mkv(?:$|\?)/i.test(uLow)) streamType = "Direkt MKV";
      else if (/\.mp4(?:$|\?)/i.test(uLow)) streamType = "MP4";
      else if (/\.webm(?:$|\?)/i.test(uLow)) streamType = "WebM";
    } else if (hasTor) {
      streamType = "Torrent";
    }

    var hosters = [
      ["1337x", /\b1337x\b/i], ["TorrentGalaxy", /\b(?:torrentgalaxy|tgx)\b/i], ["YTS", /\byts\b/i],
      ["RuTracker", /\brutracker\b/i], ["EZTV", /\beztv\b/i], ["RARBG", /\brarbg\b/i],
      ["Knaben", /\bknaben\b/i], ["BitSearch", /\bbitsearch\b/i], ["ThePirateBay", /\b(?:thepiratebay|tpb)\b/i],
      ["Nyaa", /\bnyaa\b/i], ["Zilean", /\bzilean\b/i], ["VidMoly", /\bvidmoly\b/i],
      ["Moly", /\bmoly\b/i], ["Rapidrame", /\brapidrame\b/i], ["CloseLoad", /\bcloseload\b/i],
      ["FileMoon", /\bfilemoon\b/i], ["PixelDrain", /\bpixeldrain\b/i], ["GoFile", /\bgofile\b/i],
      ["StreamTape", /\bstreamtape\b/i], ["VIP", /\bvip\b/i]
    ];
    var providerTag = "";
    for (var hi = 0; hi < hosters.length; hi++) {
      if (hosters[hi][1].test(t)) { providerTag = hosters[hi][0]; break; }
    }
    if (!providerTag) {
      var idxM = t.match(/(?:⚙️|🔍)\s*([^\n·|]{2,24})/);
      if (idxM) providerTag = idxM[1].replace(/[\uD800-\uDFFF]/g, "").trim();
    }

    var rawFirst = String((it && it.behaviorHints && it.behaviorHints.filename) || (it && it.title) || (it && it.description) || "")
      .split(/\r?\n/)[0]
      .replace(/[\uD800-\uDFFF]/g, "")
      .replace(/(?:👤|💾|⚙️|🔍|🎬|🇹🇷|🇬🇧|🇺🇸).*/g, "")
      .replace(/\s+/g, " ")
      .trim();
    var cleanFile = rawFirst.length > 52 ? (rawFirst.slice(0, 51) + "…") : rawFirst;

    return {
      isDv: isDv, isHdr: isHdr, isRemux: isRemux, hdrLabel: hdrLabel,
      releaseType: releaseType, videoCodec: videoCodec, audioInfo: audioInfo,
      langShort: langShort, langDetail: langDetail, streamType: streamType,
      providerTag: providerTag, cleanFile: cleanFile
    };
  }

  function processStreams(rawList, cfg, slotCfg, isSeries, season, episode, expectedTitles) {
    var poolOv = (cfg.poolOverrides && cfg.poolOverrides[POOL_ID]) ? cfg.poolOverrides[POOL_ID] : null;
    var scoring = Object.assign({}, cfg.scoring || FALLBACK.scoring, (poolOv && poolOv.scoring) || {});
    var resCfg = Object.assign({}, cfg.resolutions || FALLBACK.resolutions, (poolOv && poolOv.resolutions) || {});
    var hasCustomRes = Boolean(poolOv && poolOv.resolutions);
    var allowTorrent = POOL_ID === "torrent4k";
    var srcName = (slotCfg.source && slotCfg.source.name) ? slotCfg.source.name : DISPLAY_NAME;
    var map = {};
    var keys = [];

    for (var i = 0; i < rawList.length; i++) {
      var it = rawList[i];
      if (!it || typeof it !== "object") continue;
      var url = String(it.url || "").trim();
      var hash = String(it.infoHash || "").trim().toLowerCase() || (/^magnet:\?/i.test(url) ? extractBtih(url) : "");
      var hasHttp = /^https?:\/\//i.test(url);
      var hasTor = !!hash || /^magnet:\?/i.test(url);
      if (hasHttp && isFakeHtml(url)) continue;
      if (!hasHttp && !(allowTorrent && hasTor)) continue;
      if (isSeries && !matchEpisode(it, season, episode, expectedTitles)) continue;

      var dkey = hasHttp ? ("u:" + url.split("#")[0]) : ("h:" + hash + ":" + (typeof it.fileIdx === "number" ? it.fileIdx : ""));
      if (!dkey) continue;

      var trackers = Array.isArray(it.sources) ? it.sources.slice() : [];
      if (map[dkey]) {
        if (trackers.length > 0) {
          var ex = map[dkey].out;
          ex.sources = Array.isArray(ex.sources) ? ex.sources : [];
          for (var t = 0; t < trackers.length; t++) {
            if (ex.sources.indexOf(trackers[t]) === -1) ex.sources.push(trackers[t]);
          }
        }
        continue;
      }

      var txt = [it.name || "", it.title || "", it.description || "", it.quality || "", it.size || "", (it.behaviorHints && it.behaviorHints.filename) || "", url].join(" ");
      var res = detectRes(txt);
      var gb = parseSizeGb(it, txt);
      var effGb = (gb <= 0 && res === "4K") ? Number(scoring.unknownSize4kVirtualGb || 15) : gb;
      var seeds = hasTor ? parseSeeders(it, txt) : null;
      if (hasTor && seeds === 0) continue;
      if (isSeries && hasTor && gb > 45) continue;

      var rich = extractRichMeta(it, txt, url, hasHttp, hasTor);
      var isDv = rich.isDv;
      var isHdr = rich.isHdr;
      var isRemux = rich.isRemux;
      var tags = [];
      if (isDv) tags.push("DV");
      if (rich.hdrLabel) tags.push(rich.hdrLabel);
      if (isRemux) tags.push("REMUX");

      var seedScore = 0;
      if (hasTor && seeds !== null) {
        var minS = Number(scoring.minSeeders || 3);
        var lowT = Number(scoring.lowSeederThreshold || 10);
        var lowP = Number(scoring.lowSeederPenalty !== undefined ? scoring.lowSeederPenalty : -65);
        var sW = Number(scoring.seederWeight || 35);
        if (seeds < minS) {
          seedScore = Number(scoring.zeroSeederPenalty || -500) / 2;
        } else {
          seedScore = Math.round((Math.log(seeds + 1) / Math.LN10) * sW);
          if (seeds < lowT) seedScore += lowP;
        }
      }
      var score = Math.round(
        (isDv ? Number(scoring.dolbyVision || 0) : 0) +
        (isHdr ? Number(scoring.hdr || 0) : 0) +
        (res === "4K" ? Number(scoring.res4k || 0) : 0) +
        (isRemux ? Number(scoring.remux || 0) : 0) +
        (res === "1080p" ? Number(scoring.res1080p || 0) : 0) +
        effGb * Number(scoring.gbMultiplier || 0) +
        seedScore
      );

      var out = Object.assign({}, it);
      var cleanTitle = String(it.title || it.description || it.name || srcName).trim() || srcName;
      out.title = cleanTitle;
      out.quality = res !== "OTHER" ? res : (it.quality || (hasTor ? "4K" : "HD"));
      if (gb > 0) out.size = gb.toFixed(1) + " GB";
      if (hasTor && hash) {
        out.infoHash = hash;
        out.type = "torrent";
        if (seeds !== null) out.seeders = seeds;
        if (!hasHttp && !/^magnet:\?/i.test(url)) {
          out.url = buildMagnetUrl(hash, cleanTitle, trackers);
        }
      }
      if (trackers.length > 0) out.sources = trackers;
      if (hasHttp && /\.(?:mkv|mp4|webm|mov|avi)(?:\?|$)/i.test(url)) out.isDirectMp4 = true;

      map[dkey] = { out: out, res: res, gb: gb, seeds: seeds, tags: tags, rich: rich, hasHttp: hasHttp, score: score, txt: txt.toLowerCase(), url: out.url || url };
      keys.push(dkey);
    }

    var all = keys.map(function(k) { return map[k]; });
    var sortDesc = function(a, b) { return (b.score - a.score) || ((b.seeds || 0) - (a.seeds || 0)) || (b.gb - a.gb); };
    var quotas = slotCfg.quotas || {};
    var limit = isSeries ? Number(quotas.seriesMaxStreams || 0) : Number(quotas.movieMaxStreams || 0);
    if (limit <= 0) return [];

    var chosen = [];
    var fallbackUsed = false;

    if (POOL_ID === "turkish") {
      var hqMax = isSeries ? Number(quotas.trHighQualitySeries || 0) : Number(quotas.trHighQualityMovie || 0);
      var dubMax = isSeries ? Number(quotas.trDubAudioSeries || 0) : Number(quotas.trDubAudioMovie || 0);
      function trResRank(r) { return r === "4K" ? 400 : (r === "1440p" ? 300 : (r === "1080p" ? 200 : (r === "720p" ? 100 : 50))); }
      function isTrOrigOnly(e) {
        return /(?:ses\s*:\s*(?:orijinal|original|ingilizce)|orijinal\s+ses|sadece\s+altyaz|altyaz[ıi]l[ıi])/i.test(e.txt)
          && !/(?:dublaj|tr\s*dub|türkçe\s*dub|turkce\s*dub|dual|ses\s*:\s*(?:tr|türkçe|turkce|🇹🇷))/i.test(e.txt);
      }
      var hq = all.slice().sort(function(a, b) {
        var dr = trResRank(b.res) - trResRank(a.res);
        return dr !== 0 ? dr : sortDesc(a, b);
      });
      var dub = all.filter(function(e) {
        var hasDub = /(?:dublaj|tr\s*dub|türkçe\s*dub|turkce\s*dub|dual|ses\s*:\s*(?:tr|türkçe|turkce|🇹🇷))/i.test(e.txt);
        return hasDub && !isTrOrigOnly(e);
      }).sort(function(a, b) {
        var aHls = /m3u8|hls/i.test(a.url) ? 80 : 0;
        var bHls = /m3u8|hls/i.test(b.url) ? 80 : 0;
        return (bHls + b.score) - (aHls + a.score);
      });
      var used = [];
      for (var h = 0; h < hq.length && chosen.length < hqMax; h++) {
        hq[h].role = "TR-HQ"; chosen.push(hq[h]); used.push(hq[h]);
      }
      var dc = 0;
      for (var d = 0; d < dub.length && dc < dubMax && chosen.length < limit; d++) {
        if (used.indexOf(dub[d]) !== -1) continue;
        dub[d].role = "TR-DUB"; chosen.push(dub[d]); used.push(dub[d]); dc++;
      }
      // Top-up so working Turkish sites always fill up to limit (en az 5'er tane!)
      if (chosen.length < limit) {
        for (var f1 = 0; f1 < hq.length && chosen.length < limit; f1++) {
          if (used.indexOf(hq[f1]) !== -1 || isTrOrigOnly(hq[f1])) continue;
          hq[f1].role = "TR"; chosen.push(hq[f1]); used.push(hq[f1]);
        }
      }
      if (chosen.length < limit) {
        for (var f2 = 0; f2 < hq.length && chosen.length < limit; f2++) {
          if (used.indexOf(hq[f2]) !== -1) continue;
          hq[f2].role = "TR"; chosen.push(hq[f2]); used.push(hq[f2]);
        }
      }
      if (chosen.length === 0 && resCfg.autoFallback720p && all.length > 0) {
        fallbackUsed = true;
        chosen = all.sort(sortDesc).slice(0, limit);
      }
    } else {
      var filt = all.filter(function(e) {
        if (hasCustomRes) {
          if (e.res === "4K" || e.res === "1440p") return !!resCfg.allow4k;
          if (e.res === "1080p") return !!resCfg.allow1080p;
          if (e.res === "720p") return !!resCfg.allow720p;
          return false;
        }
        if (POOL_ID === "torrent4k" || POOL_ID === "http4k") return e.res === "4K" || e.res === "1440p";
        if (POOL_ID === "quality1080p") return e.res === "1080p" || (resCfg.allow4k && e.res === "4K");
        return true;
      });
      if (filt.length === 0 && resCfg.autoFallback720p && all.length > 0) {
        fallbackUsed = true;
        var f1080 = all.filter(function(e) { return e.res === "1080p"; });
        var f720 = all.filter(function(e) { return e.res === "720p"; });
        filt = f1080.length > 0 ? f1080 : (f720.length > 0 ? f720 : all);
      }
      chosen = filt.sort(sortDesc).slice(0, limit);
    }

    var shortSrc = cleanSrcLabel(srcName);
    return chosen.map(function(e, idx) {
      var r = e.rich || {};
      var num = idx + 1 < 10 ? ("0" + (idx + 1)) : String(idx + 1);
      var line1 = [num, shortSrc];
      if (e.role === "TR-DUB" && !r.langShort) line1.push("🇹🇷 Dublaj");
      else if (r.langShort) line1.push(r.langShort);
      else if (fallbackUsed) line1.push("YEDEK");
      if (e.res !== "OTHER") line1.push(e.res);
      else if (e.out.quality) line1.push(String(e.out.quality));
      for (var b = 0; b < e.tags.length; b++) line1.push(e.tags[b]);
      if (e.gb > 0) line1.push(e.gb.toFixed(1) + " GB");
      if (e.hasHttp && r.streamType) line1.push(r.streamType);
      if (e.seeds !== null) line1.push("👤 " + e.seeds);
      line1.push("★" + e.score);

      var line2 = [];
      if (r.releaseType && r.releaseType !== "REMUX") line2.push(r.releaseType);
      if (r.videoCodec) line2.push(r.videoCodec);
      if (r.audioInfo) line2.push(r.audioInfo);
      if (r.langDetail && r.langDetail !== r.langShort) line2.push(r.langDetail);
      if (r.providerTag && r.providerTag.toLowerCase() !== shortSrc.toLowerCase()) line2.push(r.providerTag);
      if (r.cleanFile && r.cleanFile.toLowerCase() !== shortSrc.toLowerCase()) line2.push(r.cleanFile);
      if (line2.length === 0 && e.gb > 0) line2.push(e.gb.toFixed(1) + " GB");

      e.out.name = line1.join(" · ");
      e.out.size = line2.length > 0 ? line2.join(" · ") : (e.out.size || "");
      e.out.provider = shortSrc;
      return e.out;
    });
  }

  function runStremio(source, tmdbId, isSeries, season, episode) {
    var sType = isSeries ? "series" : "movie";
    var suffix = isSeries ? (":" + (season || 1) + ":" + (episode || 1)) : "";
    return resolveTmdbMeta(tmdbId, isSeries ? "tv" : "movie").then(function(meta) {
      var imdbId = meta && meta.imdbId ? meta.imdbId : "";
      var prefixes = Array.isArray(source.idPrefixes) ? source.idPrefixes : ["tt"];
      var id = (imdbId && prefixes.indexOf("tt") !== -1) ? (imdbId + suffix) : ("tmdb:" + tmdbId + suffix);
      var root = String(source.addonRoot || source.url || "").replace(/\/manifest\.json.*$/i, "").replace(/\/+$/, "");
      var ep = root + "/stream/" + sType + "/" + encodeURIComponent(id) + ".json";
      return fetchJsonSafe(ep, { Referer: root + "/" }).then(function(d) {
        return { streams: (d && Array.isArray(d.streams)) ? d.streams : [], titles: (meta && meta.titles) || [] };
      });
    });
  }

  function runBundledJs(source, tmdbId, isSeries, season, episode) {
    return fetchJsonSafe(RUNTIME_BUNDLE_URL).then(function(bundle) {
      var code = bundle && bundle.providers && bundle.providers[source.providerId];
      if (!code) return [];
      try {
        var mod = { exports: {} };
        var hostReq = typeof require === "function" ? require : function(id) { throw new Error("require yok: " + id); };
        var wrapped = String(code) + "\n;if (typeof getStreams === \"function\" && (!module.exports || !module.exports.getStreams)) { module.exports = { getStreams: getStreams }; }\n";
        var fn = new Function("module", "exports", "require", wrapped);
        fn(mod, mod.exports, hostReq);
        var runner = (mod.exports && typeof mod.exports.getStreams === "function")
          ? mod.exports.getStreams
          : (typeof mod.exports === "function" ? mod.exports : null);
        if (!runner) return [];
        return Promise.resolve(runner(String(tmdbId), isSeries ? "tv" : "movie", season || null, episode || null))
          .then(function(list) { return Array.isArray(list) ? list : []; })
          .catch(function() { return []; });
      } catch (e) {
        return [];
      }
    });
  }

  function getStreams(tmdbId, mediaType, season, episode) {
    var isSeries = mediaType === "tv" || mediaType === "series";
    return loadLiveConfig().then(function(cfg) {
      var slotCfg = cfg.slot;
      if (!slotCfg || !slotCfg.active || !slotCfg.source) return [];
      if (slotCfg.source.kind === "stremio") {
        return runStremio(slotCfg.source, tmdbId, isSeries, season, episode).then(function(res) {
          return processStreams(res.streams, cfg, slotCfg, isSeries, season, episode, res.titles);
        });
      }
      return runBundledJs(slotCfg.source, tmdbId, isSeries, season, episode).then(function(raw) {
        return processStreams(raw, cfg, slotCfg, isSeries, season, episode, []);
      });
    }).catch(function() { return []; });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { getStreams: getStreams };
  }
  globalScope.getStreams = getStreams;
})(typeof globalThis !== "undefined" ? globalThis : this);
