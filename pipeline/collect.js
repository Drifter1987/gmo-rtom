/* The Comment Engine — profile collector.
   Run this in the browser on the profile's page (same origin), then keep what it
   returns as pipeline/raw-<handle>.json. Nothing is sent anywhere.

   Instagram: open https://www.instagram.com/<handle>/reels/ and scroll to the
              end so every reel is loaded, then run.
   Shopify:   open the store home (https://<store>/) and run; the script reads
              /products.json, 250 at a time.
   Gumroad:   open https://<name>.gumroad.com/ and run.
   TikTok / Facebook / Alibaba: open the profile and run; captions on walled
              pages are left to the user (the script says which it could not read). */
(async function () {
  var host = location.hostname, out = {handle: host, src: location.href, collected: new Date().toISOString().slice(0, 10), platform: '', items: []};
  var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function dec(code) { var n = 0n; for (var i = 0; i < code.length; i++) { var v = A.indexOf(code[i]); if (v < 0) return 0; n = n * 64n + BigInt(v); } return Number(n >> 23n) + 1314220021721; }
  function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function num(t) { t = clean(t).replace(/,/g, ''); if (/k$/i.test(t)) return Math.round(parseFloat(t) * 1000); if (/m$/i.test(t)) return Math.round(parseFloat(t) * 1e6); return parseInt(t, 10) || 0; }

  if (/(^|\.)instagram\.com$/.test(host)) {
    out.platform = 'instagram';
    var seen = {}, reels = [];
    document.querySelectorAll('a[href*="/reel/"]').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/\/reel\/([^\/?]+)/);
      if (m && !seen[m[1]]) { seen[m[1]] = 1; reels.push({code: m[1], views: num(a.innerText)}); }
    });
    for (var i = 0; i < reels.length; i += 4) {
      await Promise.all(reels.slice(i, i + 4).map(async function (r) {
        try {
          var res = await fetch('https://www.instagram.com/p/' + r.code + '/embed/captioned/', {credentials: 'include'});
          var t = await res.text(); var k = t.indexOf('class="Caption"');
          if (k < 0) { r.caption = ''; return; }
          var j = t.indexOf('View all', k); if (j < 0) j = t.indexOf('</div>', k);
          var s = t.slice(k + 15, j < 0 ? k + 4000 : j).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')
            .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
          r.caption = clean(s);
        } catch (e) { r.caption = ''; }
      }));
      await new Promise(function (r) { setTimeout(r, 150); });
    }
    out.items = reels.map(function (r) { return {code: r.code, date: new Date(dec(r.code)).toISOString().slice(0, 10), views: r.views, caption: r.caption || ''}; });
  } else if (/gumroad\.com$/.test(host)) {
    out.platform = 'gumroad';
    var gs = {};
    document.querySelectorAll('article').forEach(function (art) {
      var a = art.querySelector('a[href*="/l/"]'); if (!a) return;
      var m = (a.getAttribute('href') || '').match(/\/l\/([^?]+)/); if (!m) return;
      if (gs[m[1]]) return; gs[m[1]] = 1;
      var t = clean(art.innerText), rt = t.match(/(\d\.\d)\s*\((\d+)\)/), pr = t.match(/\$([\d.,]+)(\+?)/);
      out.items.push({slug: m[1], title: clean(a.innerText), rating: rt ? parseFloat(rt[1]) : 0, reviews: rt ? +rt[2] : 0, price: pr ? parseFloat(pr[1].replace(/,/g, '')) : 0, priceText: pr ? '$' + pr[1] + pr[2] : ''});
    });
  } else if (host === 'www.allbirds.com' || /\.myshopify\.com$/.test(host)) {
    out.platform = 'shopify';
    var all = [];
    for (var pg = 1; pg <= 6; pg++) {
      var r0 = await fetch('/products.json?limit=250&page=' + pg, {credentials: 'omit'}); if (!r0.ok) break;
      var j0 = await r0.json(); var ps = j0.products || []; all = all.concat(ps); if (ps.length < 250) break;
    }
    out.items = all.map(function (p) {
      var vs = p.variants || [], v0 = vs[0] || {};
      return {handle: p.handle, date: (p.created_at || '').slice(0, 10), title: clean(p.title), price: Math.round((+v0.price || 0) * 100) / 100,
        compareAt: v0.compare_at_price ? Math.round((+v0.compare_at_price || 0) * 100) / 100 : 0, variants: vs.length, images: (p.images || []).length,
        body: clean(String(p.body_html || '').replace(/<[^>]+>/g, ' ')).length, tags: clean(p.tags), type: clean(p.product_type),
        available: vs.some(function (v) { return v.available; })};
    });
  } else {
    out.platform = host;
    document.querySelectorAll('a[href*="/video/"], a[href*="/post/"], a[href*="/p/"]').forEach(function (a) {
      var h = clean(a.innerText); if (!h) return; out.items.push({href: a.href, title: h.slice(0, 140)});
    });
    if (!out.items.length) out.note = 'No public post links found on this page — paste the captions by hand in the collect file.';
  }
  console.log(JSON.stringify(out));
  return out;
})();
