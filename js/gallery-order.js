/* Public side of the photo-order admin: reads the saved order from Supabase (read-only, anon key).
   Any failure or empty result leaves the site exactly as it is in the HTML/JSON files. */
(function () {
    var cfg = window.ALHAMOKED_TICKETS_CONFIG || {};
    var rows = null;
    function key(src) { return String(src || '').split('?')[0].split('/').pop(); }
    function reorder(items, getKey, row) {
        if (!row) return items;
        var order = Array.isArray(row.photo_order) ? row.photo_order : [], removed = Array.isArray(row.removed) ? row.removed : [];
        var rank = {}; order.forEach(function (k, i) { rank[k] = i; });
        var gone = {}; removed.forEach(function (k) { gone[k] = 1; });
        var kept = items.filter(function (it) { return !gone[getKey(it)]; });
        var known = kept.filter(function (it) { return rank[getKey(it)] !== undefined; });
        var fresh = kept.filter(function (it) { return rank[getKey(it)] === undefined; });
        known.sort(function (a, b) { return rank[getKey(a)] - rank[getKey(b)]; });
        return known.concat(fresh);
    }
    function applyMain() {
        var track = document.getElementById('galleryTrack');
        if (!track || !rows || !rows.main) return;
        var imgs = Array.prototype.slice.call(track.querySelectorAll(':scope > img.flex-img, :scope > a.static-card'));
        if (!imgs.length) return;
        function elKey(el) { if (el.tagName === 'A') { var bi = el.querySelector('img.card-bg-img'); return bi ? key(bi.getAttribute('src')) : ''; } return key(el.getAttribute('src')); }
        function mkArticle(a) {
            var l = document.createElement('a'); l.href = a.link; l.target = '_blank'; l.rel = 'noopener'; l.className = 'event-card-img auto-width static-card';
            var im = document.createElement('img'); im.src = a.src; im.alt = a.title || a.source || ''; im.loading = 'lazy'; im.decoding = 'async'; im.className = 'card-bg-img';
            var ov = document.createElement('div'); ov.className = 'card-text-overlay';
            var s1 = document.createElement('span'); s1.className = 'event-date'; s1.textContent = a.source || '';
            var s2 = document.createElement('span'); s2.className = 'event-card-title'; s2.textContent = a.title || '';
            ov.appendChild(s1); ov.appendChild(s2); l.appendChild(im); l.appendChild(ov); return l;
        }
        var added = (rows.main.added || []);
        added.forEach(function (a) { if (!a || !/^https:\/\//.test(a.src || '')) return; if (a.link) { if (/^https?:\/\//.test(a.link)) imgs.push(mkArticle(a)); return; } var im = document.createElement('img'); im.src = a.src; im.alt = 'תמונת אווירה'; im.className = 'flex-img'; im.loading = 'lazy'; im.decoding = 'async'; imgs.push(im); });
        var out = reorder(imgs, elKey, rows.main);
        imgs.forEach(function (el) { if (out.indexOf(el) < 0) el.remove(); });
        out.forEach(function (el) { track.appendChild(el); });
    }
    var ready = (function () {
        if (!/^https:\/\//.test(cfg.supabaseUrl || '') || !cfg.anonKey) return Promise.resolve();
        return fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/rest/v1/alhamoked_gallery_order?select=scope,photo_order,removed,added', { headers: { apikey: cfg.anonKey, Authorization: 'Bearer ' + cfg.anonKey } })
            .then(function (r) { return r.ok ? r.json() : []; })
            .then(function (list) { rows = {}; list.forEach(function (r) { rows[r.scope] = r; }); })
            .catch(function () { rows = null; });
    })();
    ready.then(function () { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyMain); else applyMain(); });
    var evMap = {};
    var evReady = fetch('data/events_he.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
        list.forEach(function (e) { if (e.gallery && e.gallery.length) evMap[e.gallery[0].src] = e.id; });
    }).catch(function () {});
    window.AlhamokedGalleryOrder = {
        ready: ready,
        applyByItems: function (items) { if (!items || !items.length) return items; var id = evMap[items[0].src]; return id ? window.AlhamokedGalleryOrder.applyEvent(id, items) : items; },
        key: key,
        applyEvent: function (eventId, items) {
            try { var row = rows && rows['ev:' + eventId]; if (!row) return items; var extra = (row.added || []).filter(function (a) { return a && /^https:\/\//.test(a.src || ''); }); return reorder((items || []).concat(extra), function (it) { return key(it.src); }, row); } catch (e) { return items; }
        }
    };
})();
/* main.js defines window.renderEventGallery; wrap it so saved order, removals and added photos apply. Any error falls back to the original list. */
(function () {
    var tries = 0;
    function wrap() {
        if (typeof window.renderEventGallery !== 'function') { if (tries++ < 100) setTimeout(wrap, 100); return; }
        if (window.renderEventGallery.__go) return;
        var orig = window.renderEventGallery;
        var w = function (items) {
            var out = items;
            try { out = window.AlhamokedGalleryOrder.applyByItems(items) || items; } catch (e) { out = items; }
            return orig.call(this, out);
        };
        w.__go = true; window.renderEventGallery = w;
    }
    wrap();
})();
