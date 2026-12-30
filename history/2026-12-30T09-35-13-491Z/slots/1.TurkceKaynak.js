// Sabit Slot Calistirici — 1. Türkçe Kaynak (1.TurkceKaynak)
// QuickJS & Hermes uyumlu · Sifir setTimeout · Guncelleme gerektirmez
(function(globalScope) {
  "use strict";

  var SLOT_ID = "1.TurkceKaynak";
  var DISPLAY_NAME = "1. Türkçe Kaynak";
  var POOL_ID = "turkish";
  var ACTIVE_CONFIG_URL = "https://raw.githubusercontent.com/mhtakif/nuvio-auto-sabit/main/active-config.json";
  var RUNTIME_BUNDLE_URL = "https://raw.githubusercontent.com/mhtakif/nuvio-auto-sabit/main/runtime-bundle.json";
  var TMDB_KEY = "439c478a771f35c05022f9feabcca01c";
  var CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
  var FALLBACK = {"scoring":{"dolbyVision":100,"hdr":60,"res4k":50,"remux":40,"res1080p":20,"gbMultiplier":2,"unknownSize4kVirtualGb":15,"minSeeders":3,"seederWeight":25,"zeroSeederPenalty":-500},"resolutions":{"allow4k":true,"allow1080p":true,"allow720p":false,"autoFallback720p":true},"slot":{"slotId":"1.TurkceKaynak","poolId":"turkish","displayName":"1. Türkçe Kaynak","active":true,"source":{"id":"bigbull_tr__bigbullpremium","name":"BigBullApp Premium (BigBull TR)","kind":"nuvio_js","url":"https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/bigbullpremium.js","addonRoot":null,"providerId":"bigbull_tr__bigbullpremium","idPrefixes":["tt"],"supportedTypes":["movie","tv"]},"quotas":{"movieMaxStreams":5,"seriesMaxStreams":5,"trHighQualityMovie":2,"trDubAudioMovie":2,"trHighQualitySeries":2,"trDubAudioSeries":2},"telemetry":{"effectiveMs":6532,"speedSource":"runner_ip","moviePass":1,"movieTotal":2,"seriesPass":1,"seriesTotal":2,"geoBlockedTrusted":false}}};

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
          slot: cfg.slots[SLOT_ID]
        };
      }
      return FALLBACK;
    });
  }

  var imdbCache = globalScope.__nahImdbCache || (globalScope.__nahImdbCache = {});
  function resolveImdbId(tmdbId, mediaType) {
    var sId = String(tmdbId || "").trim();
    if (/^tt\d+/i.test(sId)) return Promise.resolve(sId);
    var t = (mediaType === "tv" || mediaType === "series") ? "tv" : "movie";
    var key = t + ":" + sId;
    if (imdbCache[key]) return Promise.resolve(imdbCache[key]);
    var url = "https://api.themoviedb.org/3/" + t + "/" + encodeURIComponent(sId) + "/external_ids?api_key=" + TMDB_KEY;
    return fetchJsonSafe(url).then(function(d) {
      var imdb = d && d.imdb_id ? String(d.imdb_id) : "";
      if (imdb) imdbCache[key] = imdb;
      return imdb;
    });
  }

  function isFakeHtml(u) {
    var p = String(u || "").split("?")[0].split("#")[0].toLowerCase();
    return /\.html?$/.test(p) || /\.php$/.test(p);
  }

  function extractBtih(u) {
    var m = String(u || "").match(/btih:([a-fA-F0-9]{32,40}|[a-zA-Z2-7]{32})/);
    return m ? m[1].toLowerCase() : "";
  }

  function matchEpisode(item, season, episode) {
    var ts = Number(season), te = Number(episode);
    if (!ts || !te) return true;
    var text = [
      item && item.behaviorHints && item.behaviorHints.filename || "",
      item && item.title || "",
      item && item.description || "",
      item && item.name || "",
      item && item.url || ""
    ].join(" ");
    var se = [], m, re = /s(\d{1,2})[\s._-]*e(\d{1,3})(?:[\s._-]*(?:e|-)?(\d{1,3}))?/gi;
    while ((m = re.exec(text)) !== null) {
      se.push({ s: Number(m[1]), a: Number(m[2]), b: m[3] ? Number(m[3]) : Number(m[2]) });
    }
    if (se.length > 0) {
      for (var i = 0; i < se.length; i++) {
        if (se[i].s === ts && te >= se[i].a && te <= Math.max(se[i].a, se[i].b)) return true;
      }
      return false;
    }
    var xm = text.match(/(?:^|[^a-z0-9])(\d{1,2})x(\d{1,3})(?:$|[^a-z0-9])/i);
    if (xm) return Number(xm[1]) === ts && Number(xm[2]) === te;
    var hasFileIdx = typeof (item && item.fileIdx) === "number" && item.fileIdx >= 0;
    if (hasFileIdx) return true;
    return /^https?:\/\//i.test(String(item && item.url || "")) && !(item && item.infoHash);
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

  function processStreams(rawList, cfg, slotCfg, isSeries, season, episode) {
    var scoring = cfg.scoring || FALLBACK.scoring;
    var resCfg = cfg.resolutions || FALLBACK.resolutions;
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
      if (isSeries && !matchEpisode(it, season, episode)) continue;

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

      var isDv = /(?:^|[^a-z0-9])(dolby[\s._-]?vision|dovi|dv)(?:$|[^a-z0-9])/i.test(txt);
      var isHdr = /(?:^|[^a-z0-9])(hdr10\+?|hdr|pq10|hlg)(?:$|[^a-z0-9])/i.test(txt);
      var isRemux = /(?:^|[^a-z0-9])(remux|bdmv|bluray[\s._-]?disc)(?:$|[^a-z0-9])/i.test(txt);
      var tags = [];
      if (isDv) tags.push("DV");
      if (isHdr) tags.push("HDR");
      if (isRemux) tags.push("REMUX");

      var seedScore = 0;
      if (hasTor && seeds !== null) {
        seedScore = seeds < Number(scoring.minSeeders || 3)
          ? Number(scoring.zeroSeederPenalty || -500) / 2
          : Math.round((Math.log(seeds + 1) / Math.LN10) * Number(scoring.seederWeight || 25));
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
      if (hasTor && hash) out.infoHash = hash;
      if (trackers.length > 0) out.sources = trackers;
      if (hasHttp && /\.(?:mkv|mp4|webm|mov|avi)(?:\?|$)/i.test(url)) out.isDirectMp4 = true;

      map[dkey] = { out: out, res: res, gb: gb, seeds: seeds, tags: tags, score: score, txt: txt.toLowerCase(), url: url };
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
      var hq = all.slice().sort(function(a, b) {
        var dr = trResRank(b.res) - trResRank(a.res);
        return dr !== 0 ? dr : sortDesc(a, b);
      });
      var dub = all.filter(function(e) {
        var origOnly = /(?:ses\s*:\s*(?:orijinal|original|ingilizce)|orijinal\s+ses|sadece\s+altyaz|altyaz[ıi]l[ıi])/i.test(e.txt)
          && !/(?:dublaj|tr\s*dub|türkçe\s*dub|turkce\s*dub|dual|ses\s*:\s*(?:tr|türkçe|turkce|🇹🇷))/i.test(e.txt);
        var hasDub = /(?:dublaj|tr\s*dub|türkçe\s*dub|turkce\s*dub|dual|ses\s*:\s*(?:tr|türkçe|turkce|🇹🇷))/i.test(e.txt);
        return hasDub && !origOnly;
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
      for (var d = 0; d < dub.length && dc < dubMax; d++) {
        if (used.indexOf(dub[d]) !== -1) continue;
        dub[d].role = "TR-DUB"; chosen.push(dub[d]); used.push(dub[d]); dc++;
      }
      if (chosen.length === 0 && resCfg.autoFallback720p && all.length > 0) {
        fallbackUsed = true;
        chosen = all.sort(sortDesc).slice(0, limit);
      }
    } else {
      var filt = all.filter(function(e) {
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

    return chosen.map(function(e, idx) {
      var num = idx + 1 < 10 ? ("0" + (idx + 1)) : String(idx + 1);
      var badges = ["★" + e.score];
      if (e.role) badges.push(e.role);
      else if (fallbackUsed) badges.push("YEDEK");
      if (e.res !== "OTHER") badges.push(e.res);
      for (var b = 0; b < e.tags.length; b++) badges.push(e.tags[b]);
      if (e.gb > 0) badges.push(e.gb.toFixed(1) + " GB");
      if (e.seeds !== null) badges.push("👤 " + e.seeds);
      e.out.name = "[" + DISPLAY_NAME + " · " + srcName + "] " + num + " · " + badges.join(" · ");
      e.out.provider = srcName;
      return e.out;
    });
  }

  function runStremio(source, tmdbId, isSeries, season, episode) {
    var sType = isSeries ? "series" : "movie";
    var suffix = isSeries ? (":" + (season || 1) + ":" + (episode || 1)) : "";
    return resolveImdbId(tmdbId, isSeries ? "tv" : "movie").then(function(imdbId) {
      var prefixes = Array.isArray(source.idPrefixes) ? source.idPrefixes : ["tt"];
      var id = (imdbId && prefixes.indexOf("tt") !== -1) ? (imdbId + suffix) : ("tmdb:" + tmdbId + suffix);
      var root = String(source.addonRoot || source.url || "").replace(/\/manifest\.json.*$/i, "").replace(/\/+$/, "");
      var ep = root + "/stream/" + sType + "/" + encodeURIComponent(id) + ".json";
      return fetchJsonSafe(ep, { Referer: root + "/" }).then(function(d) {
        return (d && Array.isArray(d.streams)) ? d.streams : [];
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
        var fn = new Function("module", "exports", "require", code);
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
      var p = slotCfg.source.kind === "stremio"
        ? runStremio(slotCfg.source, tmdbId, isSeries, season, episode)
        : runBundledJs(slotCfg.source, tmdbId, isSeries, season, episode);
      return p.then(function(raw) {
        return processStreams(raw, cfg, slotCfg, isSeries, season, episode);
      });
    }).catch(function() { return []; });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { getStreams: getStreams };
  }
  globalScope.getStreams = getStreams;
})(typeof globalThis !== "undefined" ? globalThis : this);
