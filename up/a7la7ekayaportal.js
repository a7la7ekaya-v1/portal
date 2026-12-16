
(function () {
    if (!document.getElementById('a7la7ekaya-star-portal')) return;

    var DATA_CACHE_KEY = 'a7la7ekaya_star_portal_v16';
    var TOPIC_CFG_CACHE_KEY = 'a7la7ekaya_topic_cfg_cache_v3';
    var AV_CACHE_KEY = 'a7la7ekaya_av_cache_v3';
    var ADMIN_CFG_KEY = 'a7la7ekaya_sp_admin_cfg_v3';
    var DATA_CACHE_TTL = 8 * 60 * 1000;
    var TOPIC_CFG_TTL = 10 * 1000;
    var FETCH_TIMEOUT_MS = 6000;

    var DEFAULT_CFG = {
        boardTitle: 'نجم اليوم والبوابة',
        featuredTitle: 'المواضيع المميزة والهامة',
        showStarSection: true,
        showNewsSection: true,
        showFeaturedSection: true,
        avatarMode: 'avatar',
        showTopicAvatars: true,
        showAuthorCol: true,
        showRepliesCol: true,
        showViewsCol: true,
        showForumCol: true,
        showLastCol: true,
        showOnlineDot: true,
        newsCount: 5,
        featuredCount: 5,
        newsScroll: 'none',
        tableScroll: 'none',
        scrollSpeed: 'medium',
        themeMode: 'auto',
        customPrimary: '#334027',
        customAccent: '#a69b48'
    };

    var USER_SVG = '<' + 'svg class="a7la7ekaya-sp-svg" width="54" height="54" viewBox="0 0 24 24" fill="currentColor"><' + 'path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/><' + '/svg>';
    var STAR_SVG = '<' + 'svg class="a7la7ekaya-sp-svg a7la7ekaya-sp-news-star" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><' + 'path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/><' + '/svg>';
    var LAST_SVG = '<' + 'svg class="a7la7ekaya-sp-svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><' + 'path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/><' + '/svg>';

    var RE_RGB = new RegExp('rgba?[(] *([0-9]+) *, *([0-9]+) *, *([0-9]+)(?: *, *([0-9.]+))? *[)]', 'i');
    var RE_HEX = new RegExp('^#([0-9a-f]{3}|[0-9a-f]{6})$', 'i');
    var RE_GRAD = new RegExp('rgba?[(][^)]+[)]|#[0-9a-fA-F]{3,6}');
    var RE_CT = new RegExp('charset=([^; ]+)', 'i');
    var RE_META_CS = new RegExp('charset *= *["' + "'" + ']?([a-zA-Z0-9_-]+)', 'i');
    var RE_U_PATH = new RegExp('^/u([0-9]+)(?:-[^?#]*)?/?$', 'i');
    var RE_U_PARAM = new RegExp('[?&]u=([0-9]+)', 'i');
    var RE_T_PATH = new RegExp('^/t([0-9]+)(?:[-p?#]|$)', 'i');
    var RE_T_PARAM = new RegExp('[?&]t=([0-9]+)', 'i');
    var RE_F_PATH = new RegExp('^/f([0-9]+)(?:[-?#]|$)', 'i');
    var RE_F_PARAM = new RegExp('[?&]f=([0-9]+)', 'i');
    var RE_HASH_POST = new RegExp('#[0-9]+$');
    var RE_NUM = new RegExp('([+-]?[0-9][0-9,]*)');
    var RE_INT_ONLY = new RegExp('^[0-9]+$');
    var RE_TIME = new RegExp('[0-9]+ *[:].*[0-9]+');
    var RE_PURE_POSTS = new RegExp('^([0-9][0-9,]*)(?: *(?:مساهمه|مساهمات|مشاركه|مشاركات|الرسائل|posts?|messages?))?$', 'i');
    var RE_METRIC = new RegExp('^(?:(?:مشاركه|مشاركات|مساهمه|مساهمات|ردود|الردود|رد|مشاهده|مشاهدات|المشاهدات|زياره|زيارات|قراءه|قراءات|replies|posts|views) *[:-]? *)?([0-9]+)(?: *(?:مشاركه|مشاركات|مساهمه|مساهمات|ردود|الردود|رد|مشاهده|مشاهدات|زياره|زيارات|قراءه|قراءات|replies|posts|views))?$', 'i');
    var RE_CARD_REP = new RegExp('([0-9]+) *(?:المساهمات|مساهمات|مساهمه|المشاركات|مشاركات|مشاركه|الردود|ردود|replies|posts)', 'i');
    var RE_CARD_REP2 = new RegExp('(?:المساهمات|المشاركات|الردود|ردود|replies|posts) *[:-]? *([0-9]+)', 'i');
    var RE_CARD_VW = new RegExp('([0-9]+) *(?:مشاهده|مشاهدات|المشاهدات|زياره|زيارات|views)', 'i');
    var RE_CARD_VW2 = new RegExp('(?:المشاهدات|مشاهدات|مشاهده|زيارات|views) *[:-]? *([0-9]+)', 'i');
    var RE_FIRST_RANK = new RegExp('^1[.]?$');
    var RE_UID_HTML = new RegExp('user_id[^0-9-]{1,10}(-?[0-9]+)', 'i');
    var RE_LOGGED_HTML = new RegExp('session_logged_in[^01]{1,10}([01])', 'i');
    var RE_WS = new RegExp('[\\s\\u200B-\\u200D\\uFEFF]+', 'g');

    var lastLoadedData = null;
    var tickerTimers = { news: null, table: null };
    var remoteAdminU1 = false;
    var remoteThemeInjected = false;
    var pageMemCache = {};
    var remoteForumCfg = null;
    var remoteStarSnap = null;
    var loadedCfgFromTopic = false;

    function stripHash(url) {
        var s = String(url || '').trim();
        var idx = s.indexOf('#');
        return idx === -1 ? s : s.substring(0, idx);
    }

    function buildTopicFetchCandidates(rawUrl) {
        var clean = stripHash(normPath(rawUrl));
        if (!clean) return [];
        var list = [clean];
        if (clean.charAt(clean.length - 1) === '-') {
            list.push(clean + 'topic');
        }
        return list;
    }

    function getGlobalCfgTopicUrl() {
        var u = window.A7LA7EKAYA_SP_CFG_TOPIC || '';
        if (!u && isAdminU1()) {
            try { u = localStorage.getItem('a7la7ekaya_sp_topic_url') || ''; } catch (e) {}
        }
        return String(u || '').trim();
    }

    function getGlobalCfgTopicId() {
        return getTopicId(normPath(getGlobalCfgTopicUrl()));
    }

    function encodeCfgB64(obj) {
        var json = JSON.stringify(obj);
        var utf8 = unescape(encodeURIComponent(json));
        return btoa(utf8).split('+').join('-').split('/').join('_').split('=').join('');
    }

    function decodeCfgB64(b64) {
        var s = String(b64 || '').replace(RE_WS, '').split('-').join('+').split('_').join('/');
        while (s.length % 4 !== 0) s += '=';
        var json = decodeURIComponent(escape(atob(s)));
        return JSON.parse(json);
    }

    function chunkString(str, size) {
        var out = [];
        for (var i = 0; i < str.length; i += size) {
            out.push(str.substring(i, i + size));
        }
        return out.join(' ');
    }

    function stripBetweenMarkers(str, startMark, endMark) {
        var s = String(str || '');
        var idx = s.indexOf(startMark);
        while (idx !== -1) {
            var endIdx = s.indexOf(endMark, idx + startMark.length);
            if (endIdx === -1) break;
            s = s.substring(0, idx) + s.substring(endIdx + endMark.length);
            idx = s.indexOf(startMark);
        }
        return s;
    }

    function stripOldCfgTag(msg) {
        var s = String(msg || '');
        s = stripBetweenMarkers(s, '[size=1][color=#888888]A7CFG_BEGIN', 'A7CFG_END[/color][/size]');
        s = stripBetweenMarkers(s, 'A7CFG_BEGIN', 'A7CFG_END');
        s = stripBetweenMarkers(s, '[url=https://a7la7ekaya.cfg/?c=', '[/url]');
        return s.trim();
    }

    function extractCfgFromTopicDoc(tDoc) {
        if (!tDoc || !tDoc.body) return null;

        var bodyTxt = tDoc.body.textContent || '';
        var lastStart = bodyTxt.lastIndexOf('A7CFG_BEGIN');
        if (lastStart !== -1) {
            var endPos = bodyTxt.indexOf('A7CFG_END', lastStart + 11);
            if (endPos !== -1) {
                var rawChunk = bodyTxt.substring(lastStart + 11, endPos);
                try {
                    var parsedTxt = decodeCfgB64(rawChunk);
                    if (parsedTxt && typeof parsedTxt === 'object') return parsedTxt;
                } catch (e) {}
            }
        }

        var links = tDoc.querySelectorAll('a[href*="a7la7ekaya.cfg"]');
        for (var i = links.length - 1; i >= 0; i--) {
            var href = links[i].getAttribute('href') || '';
            try { href = decodeURIComponent(href); } catch (e) {}
            var pos = href.indexOf('c=');
            if (pos === -1) continue;
            var rawC = href.substring(pos + 2).split('&')[0].split('#')[0];
            try {
                var parsed = decodeCfgB64(rawC);
                if (parsed && typeof parsed === 'object') return parsed;
            } catch (e) {}
        }
        return null;
    }

    function applyParsedRemotePayload(parsed) {
        if (!parsed || typeof parsed !== 'object') return;
        loadedCfgFromTopic = true;
        if (parsed._starSnap && typeof parsed._starSnap === 'object') {
            remoteStarSnap = parsed._starSnap;
        }
        var clean = {};
        for (var k in parsed) {
            if (Object.prototype.hasOwnProperty.call(DEFAULT_CFG, k)) {
                clean[k] = parsed[k];
            }
        }
        remoteForumCfg = clean;
    }

    function fetchGlobalTopicConfig(force) {
        var tUrl = getGlobalCfgTopicUrl();
        if (!tUrl) return Promise.resolve(null);

        if (!force) {
            try {
                var cachedRaw = localStorage.getItem(TOPIC_CFG_CACHE_KEY);
                if (cachedRaw) {
                    var cObj = JSON.parse(cachedRaw);
                    if (cObj && cObj.url === tUrl && Date.now() - cObj.time < TOPIC_CFG_TTL && cObj.cfg) {
                        applyParsedRemotePayload(cObj.cfg);
                        return Promise.resolve(cObj.cfg);
                    }
                }
            } catch (e) {}
        }

        var candidates = buildTopicFetchCandidates(tUrl);
        var idx = 0;

        function tryNext() {
            if (idx >= candidates.length) return Promise.resolve(null);
            var base = candidates[idx++];
            var fetchUrl = base + (base.indexOf('?') === -1 ? '?_' : '&_=') + Date.now();
            return fetchPage(fetchUrl, true).then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');
                var parsed = extractCfgFromTopicDoc(doc);
                if (parsed) {
                    applyParsedRemotePayload(parsed);
                    try {
                        localStorage.setItem(TOPIC_CFG_CACHE_KEY, JSON.stringify({ url: tUrl, time: Date.now(), cfg: parsed }));
                    } catch (e) {}
                    return parsed;
                }
                return tryNext();
            }).catch(function () { return tryNext(); });
        }

        return tryNext();
    }

    function postFormDataFetch(actionUrl, paramsStr) {
        if (window.fetch && window.TextDecoder) {
            return fetch(actionUrl, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                body: paramsStr
            }).then(function (r) {
                var ct = r.headers ? (r.headers.get('content-type') || '') : '';
                return r.arrayBuffer().then(function (buf) { return decodeBuffer(buf, ct); });
            });
        }
        return new Promise(function (resolve, reject) {
            var xhr = new XMLHttpRequest();
            xhr.open('POST', actionUrl, true);
            xhr.withCredentials = true;
            xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    if (xhr.status >= 200 && xhr.status < 400) resolve(xhr.responseText);
                    else reject(new Error('HTTP ' + xhr.status));
                }
            };
            xhr.send(paramsStr);
        });
    }

    function extractPostError(html) {
        try {
            var doc = new DOMParser().parseFromString(html, 'text/html');
            var err = doc.querySelector('.error, .warning, .alert-danger, #error-box');
            if (err) return collapseSpaces(err.textContent || '');
        } catch (e) {}
        return '';
    }

    function saveConfigToForumTopic(tUrl, newCfg, onDone) {
        if (!tUrl) {
            onDone(false, 'لم يتم تحديد رابط موضوع الإعدادات.');
            return;
        }
        var candidates = buildTopicFetchCandidates(tUrl);
        var cIdx = 0;

        function findTopicAndEdit() {
            if (cIdx >= candidates.length) {
                onDone(false, 'تعذر فتح الموضوع أو العثور على زر التعديل. تأكد أن الرابط صحيح (مثال: /t100-topic) وأنك مسجل الدخول بحساب /u1.');
                return;
            }
            var cleanTopicUrl = candidates[cIdx++];
            fetchPage(cleanTopicUrl + (cleanTopicUrl.indexOf('?') === -1 ? '?_' : '&_=') + Date.now(), true).then(function (tHtml) {
                var tDoc = new DOMParser().parseFromString(tHtml, 'text/html');
                var editLink = tDoc.querySelector('a[href*="mode=editpost"]');
                if (!editLink) {
                    findTopicAndEdit();
                    return;
                }
                var editUrl = normPath(editLink.getAttribute('href'));
                fetchPage(editUrl, true).then(function (eHtml) {
                    var eDoc = new DOMParser().parseFromString(eHtml, 'text/html');
                    var srcForm = eDoc.querySelector('form[action*="post"], form[name="post"], #postform');
                    if (!srcForm) {
                        onDone(false, 'تعذر فتح نموذج تعديل المشاركة.');
                        return;
                    }

                    var ver = Date.now();
                    var payloadObj = { _v: ver };
                    for (var k in newCfg) {
                        if (Object.prototype.hasOwnProperty.call(newCfg, k)) payloadObj[k] = newCfg[k];
                    }
                    if (lastLoadedData && lastLoadedData.winner && lastLoadedData.winner.name) {
                        var w0 = lastLoadedData.winner;
                        payloadObj._starSnap = {
                            n: w0.name,
                            a: w0.avatar || '',
                            p: w0.totalPosts || '',
                            pt: w0.points || '',
                            r: w0.reputation || ''
                        };
                    }

                    var encodedCfg = encodeCfgB64(payloadObj);
                    var cfgTag = '[size=1][color=#888888]A7CFG_BEGIN ' + chunkString(encodedCfg, 32) + ' A7CFG_END[/color][/size]';
                    var pairs = [];
                    var fields = srcForm.querySelectorAll('input, select, textarea');
                    var postSubmitVal = '';

                    for (var i = 0; i < fields.length; i++) {
                        var el = fields[i];
                        var nm = el.getAttribute('name');
                        if (!nm) continue;
                        var tp = (el.getAttribute('type') || '').toLowerCase();
                        if (tp === 'submit' || el.tagName === 'BUTTON') {
                            if (nm === 'post' && !postSubmitVal) postSubmitVal = el.value || '1';
                            continue;
                        }
                        if (tp === 'button' || tp === 'reset' || tp === 'file') continue;
                        if (nm === 'disable_bbcode') continue;
                        if ((tp === 'checkbox' || tp === 'radio') && !el.checked) continue;

                        var val = el.value;
                        if (nm === 'message') {
                            var baseTxt = stripOldCfgTag(val);
                            if (!baseTxt) baseTxt = 'إعدادات لوحة الشرف والمواضيع (تلقائي)';
                            val = baseTxt + String.fromCharCode(10) + cfgTag;
                        }
                        pairs.push(encodeURIComponent(nm) + '=' + encodeURIComponent(val));
                    }
                    pairs.push('post=' + encodeURIComponent(postSubmitVal || '1'));

                    var actionUrl = normPath(srcForm.getAttribute('action') || '/post');
                    var postErr = '';
                    postFormDataFetch(actionUrl, pairs.join('&')).then(function (postResHtml) {
                        postErr = extractPostError(postResHtml);
                        return fetchPage(cleanTopicUrl + (cleanTopicUrl.indexOf('?') === -1 ? '?_' : '&_=') + Date.now(), true);
                    }).then(function (verifyHtml) {
                        var vDoc = new DOMParser().parseFromString(verifyHtml, 'text/html');
                        var verifiedCfg = extractCfgFromTopicDoc(vDoc);
                        if (verifiedCfg && verifiedCfg._v === ver) {
                            applyParsedRemotePayload(verifiedCfg);
                            try {
                                localStorage.setItem(TOPIC_CFG_CACHE_KEY, JSON.stringify({ url: tUrl, time: Date.now(), cfg: verifiedCfg }));
                            } catch (e) {}
                            onDone(true, 'تم حفظ الإعدادات وتأكيدها داخل الموضوع بنجاح! ستظهر الآن لجميع الأعضاء والزوار.');
                        } else {
                            onDone(false, postErr || 'لم يتم تأكيد تحديث الإعدادات داخل الموضوع! تأكد أن الموضوع مفتوح وأنه لا توجد حماية ضد النشر السريع.');
                        }
                    }).catch(function () {
                        onDone(false, 'فشل إرسال التعديل إلى الموضوع. حاول مرة أخرى بعد ثوانٍ.');
                    });
                }).catch(function () {
                    onDone(false, 'تعذر تحميل صفحة تعديل الموضوع.');
                });
            }).catch(function () {
                findTopicAndEdit();
            });
        }

        findTopicAndEdit();
    }

    function isAdminU1() {
        try {
            if (remoteAdminU1) return true;
            if (window._userdata && Number(window._userdata.user_id) === 1) return true;
            var tbLinks = document.querySelectorAll('#fa_toolbar a, #fa_menulist a, .fa_tb_avatar a, #main-user-menu a');
            var hasLogout = !!document.querySelector('a[href*="logout"], #logout');
            if (hasLogout) {
                for (var i = 0; i < tbLinks.length; i++) {
                    var hp = normProfileHref(tbLinks[i].getAttribute('href'));
                    if (hp && (hp === '/u1' || hp.indexOf('/u1-') === 0 || hp.indexOf('u=1') !== -1)) {
                        return true;
                    }
                }
            }
        } catch (e) {}
        return false;
    }

    function detectAdminAndThemeFromHomeHtml(homeHtml) {
        if (!homeHtml) return;
        try {
            var mUid = homeHtml.match(RE_UID_HTML);
            var mLog = homeHtml.match(RE_LOGGED_HTML);
            if (mUid && mUid[1] === '1' && (!mLog || mLog[1] === '1')) {
                remoteAdminU1 = true;
                initAdminButton();
            }
            if (!remoteThemeInjected && !document.querySelector('link[href*="-rtl.css"], link[href*="-ltr.css"]')) {
                var doc = new DOMParser().parseFromString(homeHtml, 'text/html');
                var cssLinks = doc.querySelectorAll('link[rel="stylesheet"]');
                var cssUrl = '';
                for (var i = 0; i < cssLinks.length; i++) {
                    var href = cssLinks[i].getAttribute('href') || '';
                    if (href && href.indexOf('http') !== 0 && href.indexOf('//') !== 0 && href.indexOf('a7la7ekaya') === -1) {
                        cssUrl = href;
                        break;
                    }
                }
                if (cssUrl) {
                    remoteThemeInjected = true;
                    fetchPage(cssUrl).then(function (cssText) {
                        applyThemeFromCssText(cssText);
                    }).catch(function () {});
                }
            }
        } catch (e) {}
    }

    function applyThemeFromCssText(cssText) {
        try {
            if (!cssText) return;
            var cfg = getActiveConfig();
            if (cfg.themeMode === 'custom') return;
            var primary = null;
            var surface = null;
            var rules = cssText.split('}');
            for (var i = 0; i < rules.length; i++) {
                var parts = rules[i].split('{');
                if (parts.length < 2) continue;
                var sel = parts[0].toLowerCase();
                var body = parts[1];
                if (!primary && (sel.indexOf('th.thtop') !== -1 || sel.indexOf('th.thhead') !== -1 || sel.indexOf('.cathead') !== -1 || sel.indexOf('.tcat') !== -1 || sel.indexOf('.thead') !== -1 || sel.indexOf('.forabg .header') !== -1 || sel.indexOf('.a7la-stat-header') !== -1 || sel.indexOf('table.forumline th') !== -1 || sel.indexOf('header') !== -1 || sel.indexOf('.btn-fixed') !== -1)) {
                    var mc = body.match(RE_GRAD);
                    if (mc) {
                        var pc = parseClr(mc[0]);
                        if (pc && !(pc.r > 235 && pc.g > 235 && pc.b > 235)) primary = pc;
                    }
                }
                if (!surface && (sel.indexOf('td.row1') !== -1 || sel.indexOf('.alt1') !== -1 || sel.indexOf('.a7la-stat-content') !== -1 || sel.indexOf('.panel') !== -1 || sel.indexOf('body') !== -1)) {
                    var ms = body.match(RE_GRAD);
                    if (ms) {
                        var sc = parseClr(ms[0]);
                        if (sc) surface = sc;
                    }
                }
            }
            if (primary || surface) {
                setBoardPalette(primary || { r: 51, g: 64, b: 39 }, surface || { r: 241, g: 244, b: 232 }, null);
            }
        } catch (e) {}
    }

    function normalizeAvatarMode(cfg) {
        if (cfg.avatarMode === 'avatar' || cfg.avatarMode === 'letter' || cfg.avatarMode === 'none') {
            return cfg.avatarMode;
        }
        return cfg.showTopicAvatars === false ? 'none' : 'avatar';
    }

    function getActiveConfig() {
        var cfg = {};
        var k;
        for (k in DEFAULT_CFG) {
            if (Object.prototype.hasOwnProperty.call(DEFAULT_CFG, k)) cfg[k] = DEFAULT_CFG[k];
        }
        if (window.A7LA7EKAYA_SP_CFG && typeof window.A7LA7EKAYA_SP_CFG === 'object') {
            for (k in window.A7LA7EKAYA_SP_CFG) {
                if (Object.prototype.hasOwnProperty.call(cfg, k)) cfg[k] = window.A7LA7EKAYA_SP_CFG[k];
            }
        }
        if (remoteForumCfg && typeof remoteForumCfg === 'object') {
            for (k in remoteForumCfg) {
                if (Object.prototype.hasOwnProperty.call(cfg, k)) cfg[k] = remoteForumCfg[k];
            }
        }
        if (isAdminU1()) {
            try {
                var raw = localStorage.getItem(ADMIN_CFG_KEY);
                if (raw) {
                    var saved = JSON.parse(raw);
                    for (k in saved) {
                        if (Object.prototype.hasOwnProperty.call(cfg, k)) cfg[k] = saved[k];
                    }
                }
            } catch (e) {}
        }
        cfg.newsCount = Math.max(1, Math.min(15, parseInt(cfg.newsCount, 10) || 5));
        cfg.featuredCount = Math.max(1, Math.min(15, parseInt(cfg.featuredCount, 10) || 5));
        cfg.avatarMode = normalizeAvatarMode(cfg);
        cfg.showTopicAvatars = (cfg.avatarMode !== 'none');
        return cfg;
    }

    function closestEl(el, sel) {
        if (!el) return null;
        if (el.closest) {
            try { return el.closest(sel); } catch (e) { return null; }
        }
        var cur = el;
        while (cur && cur.nodeType === 1) {
            try { if (cur.matches && cur.matches(sel)) return cur; } catch (e) {}
            cur = cur.parentElement;
        }
        return null;
    }

    function escapeHtml(str) {
        var map = {};
        map['&'] = '&' + 'amp;';
        map['<'] = '&' + 'lt;';
        map['>'] = '&' + 'gt;';
        map['"'] = '&' + 'quot;';
        map["'"] = '&' + '#39;';
        return String(str || '').replace(/[&<>"']/g, function (m) {
            return map[m];
        });
    }

    function collapseSpaces(str) {
        var s = String(str || '');
        var out = '';
        var prevSp = false;
        for (var i = 0; i < s.length; i++) {
            var c = s.charCodeAt(i);
            var isSp = (c === 32 || c === 9 || c === 10 || c === 13 || c === 160 || c === 8239);
            if (isSp) {
                if (!prevSp && out.length > 0) out += ' ';
                prevSp = true;
            } else {
                out += s.charAt(i);
                prevSp = false;
            }
        }
        if (out.length > 0 && out.charAt(out.length - 1) === ' ') {
            out = out.substring(0, out.length - 1);
        }
        return out;
    }

    function toEngDigits(str) {
        var out = '';
        var s = String(str || '');
        for (var i = 0; i < s.length; i++) {
            var code = s.charCodeAt(i);
            if (code >= 1632 && code <= 1641) out += String(code - 1632);
            else if (code >= 1776 && code <= 1785) out += String(code - 1776);
            else out += s.charAt(i);
        }
        return out;
    }

    function normalizeAr(str) {
        var out = '';
        var s = toEngDigits(str);
        for (var i = 0; i < s.length; i++) {
            var c = s.charCodeAt(i);
            if ((c >= 1611 && c <= 1631) || c === 1648 || c === 1600 || c === 8239) continue;
            out += s.charAt(i);
        }
        return collapseSpaces(out.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[:：]+/g, ' ')).toLowerCase();
    }

    function decodeBuffer(buffer, contentType) {
        var bytes = new Uint8Array(buffer);
        var ct = (contentType || '').toLowerCase();
        var charset = '';
        var mCt = ct.match(RE_CT);
        if (mCt) charset = mCt[1].replace(/['"]/g, '').trim();

        if (!charset) {
            var head = '';
            var lim = Math.min(bytes.length, 2500);
            for (var i = 0; i < lim; i++) head += String.fromCharCode(bytes[i]);
            var mMeta = head.match(RE_META_CS);
            if (mMeta) charset = mMeta[1].trim();
        }
        if (!charset) charset = document.characterSet || document.charset || 'utf-8';
        try { return new TextDecoder(charset).decode(bytes); } catch (e) {
            try { return new TextDecoder('utf-8').decode(bytes); } catch (e2) { return ''; }
        }
    }

    function fetchPage(url, skipMemCache) {
        if (!skipMemCache && pageMemCache[url]) return pageMemCache[url];

        var reqPromise;
        if (window.fetch && window.TextDecoder) {
            var controller = window.AbortController ? new AbortController() : null;
            var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
            var opts = { credentials: 'same-origin' };
            if (controller) opts.signal = controller.signal;

            reqPromise = fetch(url, opts).then(function (r) {
                if (timer) clearTimeout(timer);
                var ct = r.headers ? (r.headers.get('content-type') || '') : '';
                return r.arrayBuffer().then(function (buf) { return decodeBuffer(buf, ct); });
            }).catch(function (err) {
                if (timer) clearTimeout(timer);
                throw err;
            });
        } else {
            reqPromise = new Promise(function (resolve, reject) {
                var xhr = new XMLHttpRequest();
                xhr.open('GET', url, true);
                xhr.withCredentials = true;
                xhr.timeout = FETCH_TIMEOUT_MS;
                xhr.onreadystatechange = function () {
                    if (xhr.readyState === 4) {
                        if (xhr.status >= 200 && xhr.status < 400) resolve(xhr.responseText);
                        else reject(new Error('HTTP ' + xhr.status));
                    }
                };
                xhr.ontimeout = function () { reject(new Error('Timeout')); };
                xhr.send();
            });
        }

        if (!skipMemCache) pageMemCache[url] = reqPromise;
        return reqPromise;
    }

    function parseClr(str) {
        if (!str || str === 'transparent' || str === 'none') return null;
        var m = str.match(RE_RGB);
        if (m) {
            var a = (m[4] !== undefined) ? parseFloat(m[4]) : 1;
            if (a < 0.05) return null;
            return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
        }
        var hx = str.trim().match(RE_HEX);
        if (hx) {
            var h = hx[1];
            if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
            return { r: parseInt(h.substr(0, 2), 16), g: parseInt(h.substr(2, 2), 16), b: parseInt(h.substr(4, 2), 16) };
        }
        return null;
    }

    function extractGradClr(bgImg) {
        if (!bgImg || bgImg === 'none') return null;
        var m = bgImg.match(RE_GRAD);
        return m ? parseClr(m[0]) : null;
    }

    function rgbCss(c) { return 'rgb(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ')'; }
    function mixClr(c1, c2, w) {
        return { r: c1.r * (1 - w) + c2.r * w, g: c1.g * (1 - w) + c2.g * w, b: c1.b * (1 - w) + c2.b * w };
    }
    function lum(c) { return (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255; }
    function isNeutralGray(c) { return Math.abs(c.r - c.g) < 12 && Math.abs(c.g - c.b) < 12; }

    function setBoardPalette(primary, surface, customAccentOpt) {
        var el = document.getElementById('a7la7ekaya-star-portal');
        if (!el) return;
        var dark = lum(surface) < 0.45;
        var white = { r: 255, g: 255, b: 255 };
        var black = { r: 0, g: 0, b: 0 };
        var accentBase = customAccentOpt || mixClr({ r: 166, g: 155, b: 72 }, primary, 0.35);

        el.style.setProperty('--a7la7ekaya-sp-primary', rgbCss(primary));
        el.style.setProperty('--a7la7ekaya-sp-primary-dark', rgbCss(mixClr(primary, black, 0.25)));
        el.style.setProperty('--a7la7ekaya-sp-on-primary', lum(primary) > 0.58 ? '#111827' : '#ffffff');
        el.style.setProperty('--a7la7ekaya-sp-accent', rgbCss(accentBase));
        el.style.setProperty('--a7la7ekaya-sp-accent-light', rgbCss(mixClr(accentBase, white, 0.28)));
        el.style.setProperty('--a7la7ekaya-sp-bg', rgbCss(surface));
        el.style.setProperty('--a7la7ekaya-sp-soft', rgbCss(dark ? mixClr(surface, black, 0.22) : mixClr(surface, primary, 0.08)));
        el.style.setProperty('--a7la7ekaya-sp-card', rgbCss(dark ? mixClr(surface, white, 0.06) : white));
        el.style.setProperty('--a7la7ekaya-sp-text', dark ? '#f1f5f9' : '#1f2918');
        el.style.setProperty('--a7la7ekaya-sp-muted', dark ? '#cbd5e1' : '#5a6550');
        el.style.setProperty('--a7la7ekaya-sp-border', rgbCss(dark ? mixClr(surface, white, 0.18) : mixClr(surface, primary, 0.28)));

        var bf = window.getComputedStyle(document.body).fontFamily;
        if (bf && bf !== 'serif' && bf !== 'Times New Roman') {
            el.style.setProperty('--a7la7ekaya-sp-font', bf);
        }
    }

    function applyAdaptiveColors() {
        try {
            var el = document.getElementById('a7la7ekaya-star-portal');
            if (!el || !window.getComputedStyle) return;
            var cfg = getActiveConfig();

            if (cfg.themeMode === 'custom') {
                var cp = parseClr(cfg.customPrimary) || { r: 51, g: 64, b: 39 };
                var ca = parseClr(cfg.customAccent) || { r: 166, g: 155, b: 72 };
                var cs0 = parseClr(window.getComputedStyle(document.body).backgroundColor) || { r: 241, g: 244, b: 232 };
                setBoardPalette(cp, cs0, ca);
                return;
            }

            var probe = document.createElement('div');
            probe.id = 'a7la7ekaya-theme-probe';
            probe.style.cssText = 'position:absolute;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;width:10px;height:10px;overflow:hidden;';
            probe.innerHTML =
                '<div class="a7la-stat-box"><div class="a7la-stat-header">x</div><div class="a7la-stat-content">x</div></div>' +
                '<table class="forumline"><tr><th>x</th><td class="catHead">x</td><td class="cat">x</td><td class="row1">x</td></tr></table>' +
                '<table class="tborder"><tr><td class="thead">x</td><td class="tcat">x</td><td class="alt1">x</td></tr></table>' +
                '<div class="forabg"><div class="header">x</div><div class="row">x</div></div>' +
                '<div class="pun"><div class="main-head">x</div><div class="main-content">x</div></div>' +
                '<div class="panel"><a class="topictitle" href="/">x</a></div>';
            document.body.appendChild(probe);

            function findBg(sels, skipWhite) {
                for (var i = 0; i < sels.length; i++) {
                    var list = document.querySelectorAll(sels[i]);
                    for (var j = 0; j < list.length; j++) {
                        if (closestEl(list[j], '#a7la7ekaya-star-portal')) continue;
                        var cs = window.getComputedStyle(list[j]);
                        var c = parseClr(cs.backgroundColor) || extractGradClr(cs.backgroundImage);
                        if (!c) continue;
                        if (skipWhite && c.r > 235 && c.g > 235 && c.b > 235) continue;
                        return c;
                    }
                }
                return null;
            }

            var primary = findBg([
                '.a7la-stat-header', 'th.thHead', 'th.thTop', 'table.forumline th',
                'td.catHead', 'td.cat', 'td.catBottom', '.thead', '.tcat', '.forabg .header', '.forumbg .header',
                '.module .h3', '.main-head', '.maintitle', '.block-header', '.panel-heading',
                '.btn-modern', '.button1', '.navbar', '#main-menu', 'header'
            ], true);

            if (!primary) {
                var links = document.querySelectorAll('#page-body a, #punmain a, #ipbwrapper a, .topictitle, .tfoot a, a');
                for (var k = 0; k < links.length; k++) {
                    if (closestEl(links[k], '#a7la7ekaya-star-portal, #fa_toolbar')) continue;
                    var lc = parseClr(window.getComputedStyle(links[k]).color);
                    if (lc && !(lc.r > 230 && lc.g > 230 && lc.b > 230) && lum(lc) < 0.72 && !isNeutralGray(lc)) {
                        primary = lc;
                        break;
                    }
                }
            }
            if (!primary) {
                var faTb = document.getElementById('fa_toolbar');
                if (faTb) {
                    var tbc = parseClr(window.getComputedStyle(faTb).backgroundColor);
                    if (tbc && lum(tbc) < 0.85) primary = mixClr(tbc, { r: 0, g: 0, b: 0 }, 0.35);
                }
            }
            if (!primary) primary = { r: 51, g: 64, b: 39 };

            var surface = findBg([
                '.a7la-stat-content', 'table.forumline td.row1', '.tborder td.alt1',
                '.panel', '.forabg .row', '.main-content', '.block-content', '#page-body', 'body'
            ], false) || { r: 241, g: 244, b: 232 };

            if (probe.parentNode) probe.parentNode.removeChild(probe);

            setBoardPalette(primary, surface, null);
        } catch (e) {}
    }

    function normPath(rawHref) {
        if (!rawHref) return '';
        try {
            var u = new URL(rawHref, window.location.origin);
            return u.pathname + u.search + u.hash;
        } catch (e) {
            return rawHref;
        }
    }

    function normProfileHref(rawHref) {
        if (!rawHref) return '';
        try {
            var u = new URL(rawHref, window.location.origin);
            var path = u.pathname + u.search;
            if (RE_U_PATH.test(u.pathname) || (RE_U_PARAM.test(u.search) && (u.pathname.toLowerCase().indexOf('profile') !== -1 || u.search.toLowerCase().indexOf('viewprofile') !== -1))) {
                return path;
            }
        } catch (e) {
            if (RE_U_PATH.test(rawHref) || RE_U_PARAM.test(rawHref)) {
                return rawHref.charAt(0) === '/' ? rawHref : ('/' + rawHref);
            }
        }
        return '';
    }

    function isForumUrl(path) {
        return RE_F_PATH.test(path) || RE_F_PARAM.test(path);
    }

    function cleanName(link) {
        if (!link) return '';
        var clone = link.cloneNode(true);
        var icons = clone.querySelectorAll('.group-icon, i.material-icons, i.fa, i.fas, i.far, svg');
        for (var i = 0; i < icons.length; i++) {
            if (icons[i].parentNode) icons[i].parentNode.removeChild(icons[i]);
        }
        return collapseSpaces(clone.textContent || '');
    }

    function validAvatar(src, imgEl, memberName) {
        if (!src) return false;
        var s = src.toLowerCase();
        if (s.indexOf('data:image/gif') === 0) return false;
        var bad = ['empty.gif', 'blank.gif', 'spacer', 'noavatar', 'icon_', 'online', 'offline', 'pm_', 'email', 'friend', '/ranks/', 'rank_', 'i/fa/ranks', 'i/fa/subsilver', 'button', 'gender', 'awesomebb/icon', 'smiles/', 'smilies/', 'i/smiles'];
        for (var i = 0; i < bad.length; i++) {
            if (s.indexOf(bad[i]) !== -1) return false;
        }
        if (imgEl && closestEl(imgEl, '#profile-advanced-left, .friends-list, .visitors-list, .sp-rank, .signature, .postbody')) {
            var altExact = (imgEl.getAttribute('alt') || '').trim();
            if (!memberName || altExact !== memberName.trim()) return false;
        }
        if (imgEl) {
            var tAttr = (imgEl.getAttribute('title') || '').trim();
            var aAttr = (imgEl.getAttribute('alt') || '').trim();
            if (tAttr && memberName && tAttr !== memberName.trim() && tAttr.toLowerCase().indexOf('avatar') === -1 && tAttr.indexOf('الرمزية') === -1 && aAttr !== memberName.trim() && s.indexOf('/avatars/') === -1) {
                return false;
            }
        }
        return true;
    }

    function isProfileDocDenied(doc) {
        if (!doc) return true;
        var hasProfileBox = !!doc.querySelector('#profile-advanced-details, #profile-advanced-right, .simple-profile-container, .frm-set.profile-view, dl.details, #profile-advanced-avatar');
        if (hasProfileBox) return false;
        if (doc.querySelector('form[action*="login"] input[name="password"], input[name="password"]')) return true;
        return false;
    }

    function extractProfileData(doc, memberName) {
        if (isProfileDocDenied(doc)) return { denied: true, avatar: '', totalPosts: '', points: '', reputation: '', online: false };

        var normName = (memberName || '').trim();
        var res = { denied: false, avatar: '', totalPosts: '', points: '', reputation: '', online: false };

        var spAv = doc.querySelector('.simple-profile-container .sp-avatar img, .sp-left-card .sp-avatar img, .sp-avatar img');
        if (spAv && validAvatar(spAv.getAttribute('src'), spAv, normName)) {
            res.avatar = spAv.getAttribute('src');
        } else {
            var avSels = [
                '#profile-advanced-avatar img', '.profile-avatar img', '.mod-login-avatar img', '.avPFIL img',
                '#profile-advanced-right .module:first-child .main-content img',
                '#profile-advanced-right .module:first-child div img',
                '#profile-advanced-right .module:first-child img', '#profile-advanced-right img',
                '.frm-set.profile-view.left dd img', '.frm-set.profile-view img',
                'dl.left-box.details:first-child dd img', 'dl.left-box.details dd img',
                '.box-content.profile img', '.forumline td.row1.gensmall:first-child > img',
                '.row1 b .gen img', '.real_avatar img', 'img[src*="/avatars/"]'
            ];
            for (var i = 0; i < avSels.length; i++) {
                var imgs = doc.querySelectorAll(avSels[i]);
                for (var j = 0; j < imgs.length; j++) {
                    var src = imgs[j].getAttribute('src') || imgs[j].getAttribute('data-src');
                    if (validAvatar(src, imgs[j], normName)) { res.avatar = src; break; }
                }
                if (res.avatar) break;
            }
            if (!res.avatar && normName) {
                var allImgs = doc.querySelectorAll('img');
                for (var k = 0; k < allImgs.length; k++) {
                    var alt = (allImgs[k].getAttribute('alt') || '').trim();
                    var sAlt = allImgs[k].getAttribute('src') || allImgs[k].getAttribute('data-src');
                    if (alt === normName && validAvatar(sAlt, allImgs[k], normName)) { res.avatar = sAlt; break; }
                }
            }
        }

        var leftCard = doc.querySelector('.simple-profile-container .sp-left-card, .sp-left-card, #profile-advanced-right, .profile-header');
        if (doc.querySelector('#profile-advanced-right img[src*="online"]:not([src*="offline"]), .online-status')) {
            res.online = true;
        } else if (leftCard) {
            var divs = leftCard.querySelectorAll('div, span, dd');
            for (var d = 0; d < divs.length; d++) {
                var t = divs[d].textContent.trim();
                if (t === 'متصل' || t === 'متصل الآن' || t.toLowerCase() === 'online' || (t.indexOf('متصل') !== -1 && t.indexOf('غير متصل') === -1 && t.length < 25)) {
                    res.online = true;
                    break;
                }
            }
        }

        var fPosts = doc.querySelector('#field_id-6 .field_uneditable');
        if (fPosts) {
            var mp = toEngDigits(fPosts.textContent).match(RE_NUM);
            if (mp) res.totalPosts = mp[1];
        }
        var fRep = doc.querySelector('#field_id-14 .field_uneditable');
        if (fRep) {
            var mr = toEngDigits(fRep.textContent).match(RE_NUM);
            if (mr) res.reputation = mr[1];
        }
        var ptsEl = doc.querySelector('#profile-advanced-points');
        if (ptsEl) {
            var mpts = toEngDigits(ptsEl.textContent).match(RE_NUM);
            if (mpts) res.points = mpts[1];
        }
        var repEl = doc.querySelector('#profile-advanced-reputation');
        if (repEl && !res.reputation) {
            var mrep = toEngDigits(repEl.textContent).match(RE_NUM);
            if (mrep) res.reputation = mrep[1];
        }

        function parsePair(lRaw, vRaw) {
            var lbl = normalizeAr(lRaw);
            var val = toEngDigits((vRaw || '').trim());
            if (!lbl || !val) return;
            var m = val.match(RE_NUM);
            if (!m) return;
            var num = m[1];
            if (!res.totalPosts && (lbl.indexOf('المساهمات') !== -1 || lbl.indexOf('المشاركات') !== -1 || lbl.indexOf('الرسائل') !== -1 || lbl === 'posts' || lbl === 'messages')) {
                res.totalPosts = num;
            } else if (!res.points && (lbl.indexOf('النقاط') !== -1 || lbl.indexOf('نقاط') !== -1 || lbl.indexOf('points') !== -1)) {
                res.points = num;
            } else if (!res.reputation && (lbl.indexOf('السمعه') !== -1 || lbl.indexOf('التقييم') !== -1 || lbl.indexOf('الاعجاب') !== -1 || lbl.indexOf('تفاعل') !== -1 || lbl.indexOf('reputation') !== -1 || lbl.indexOf('likes') !== -1)) {
                res.reputation = num;
            }
        }

        var spRows = doc.querySelectorAll('.simple-profile-container .sp-row, .sp-right-card .sp-row');
        for (var r = 0; r < spRows.length; r++) {
            var le = spRows[r].querySelector('.sp-label');
            var ve = spRows[r].querySelector('.sp-value .field_uneditable') || spRows[r].querySelector('.sp-value');
            if (le && ve) parsePair(le.textContent, ve.textContent);
        }
        var dls = doc.querySelectorAll('#profile-advanced-details dl, .profile-advanced-stats dl, .frm-set dl, dl.details, .box-content dl');
        for (var dl = 0; dl < dls.length; dl++) {
            var dt = dls[dl].querySelector('dt'), dd = dls[dl].querySelector('dd');
            if (dt && dd) parsePair(dt.textContent, dd.textContent);
        }
        var lis = doc.querySelectorAll('#profile-advanced-details ol li, #profile-advanced-details li, .profile-advanced-stats li, .stats-field li, .frm-set li, .box-content li');
        for (var li = 0; li < lis.length; li++) {
            var ll = lis[li].querySelector('.label, span:first-child, strong');
            if (ll) parsePair(ll.textContent, lis[li].textContent.replace(ll.textContent, ''));
            else if (lis[li].textContent.indexOf(':') !== -1) {
                var pts = lis[li].textContent.split(':');
                parsePair(pts[0], pts.slice(1).join(':'));
            }
        }
        var trs = doc.querySelectorAll('.forumline tr, .ipbtable tr, table.table tr');
        for (var tr = 0; tr < trs.length; tr++) {
            var tds = trs[tr].querySelectorAll('td');
            if (tds.length >= 2) parsePair(tds[0].textContent, tds[1].textContent);
        }

        return res;
    }

    function extractFirstPostAvatarFromTopicDoc(tDoc, authorName) {
        if (!tDoc) return '';
        var normName = (authorName || '').trim();
        var postAvSels = [
            '.post:first-of-type .postprofile .avatar img',
            '.post:first-of-type .postprofile img[src*="/avatars/"]',
            '.post:first-of-type .post-avatar img',
            '.post:first-of-type .user-avatar img',
            '.post:first-of-type .useravatar img',
            '.postprofile:first-of-type img',
            'tr.post:first-of-type .postdetails img',
            '.postrow:first-of-type .postdetails img',
            '.topic-post:first-of-type .avatar img',
            'td.row1 .postdetails img',
            '.postdetails img[src*="/avatars/"]',
            '.postprofile img'
        ];
        for (var i = 0; i < postAvSels.length; i++) {
            var imgs = tDoc.querySelectorAll(postAvSels[i]);
            for (var j = 0; j < imgs.length; j++) {
                var src = imgs[j].getAttribute('src') || imgs[j].getAttribute('data-src');
                if (validAvatar(src, imgs[j], normName)) return src;
            }
        }
        if (normName) {
            var firstPost = tDoc.querySelector('.post, .postrow, tr.post, .topic-post, table.forumline');
            if (firstPost) {
                var fImgs = firstPost.querySelectorAll('img');
                for (var k = 0; k < fImgs.length; k++) {
                    if (closestEl(fImgs[k], '.postbody, .signature, .entry-content')) continue;
                    var s = fImgs[k].getAttribute('src') || fImgs[k].getAttribute('data-src');
                    var alt = (fImgs[k].getAttribute('alt') || '').trim();
                    if ((alt === normName || (s && s.toLowerCase().indexOf('/avatars/') !== -1)) && validAvatar(s, fImgs[k], normName)) {
                        return s;
                    }
                }
            }
        }
        return '';
    }

    function extractStatBox(doc, boxClasses, keywords) {
        function readBox(boxEl) {
            if (!boxEl) return null;
            var links = boxEl.querySelectorAll('a');
            for (var i = 0; i < links.length; i++) {
                var href = normProfileHref(links[i].getAttribute('href'));
                if (!href) continue;
                var name = cleanName(links[i]) || (links[i].getAttribute('title') || '').trim();
                if (!name) continue;

                var rowEl = closestEl(links[i], 'tr, li, .list-row, .user-row, .row') || boxEl;
                var countNum = '';
                var cEl = rowEl.querySelector('.a7la-stat-content-NBPOSTS, td:nth-child(3) span, .posts-count, .count');
                if (cEl && !cEl.contains(links[i])) {
                    var mc = toEngDigits(cEl.textContent).match(RE_NUM);
                    if (mc) countNum = mc[1];
                }
                if (!countNum && rowEl !== boxEl) {
                    var mc2 = toEngDigits(rowEl.textContent.replace(name, ' ')).match(RE_NUM);
                    if (mc2) countNum = mc2[1];
                }
                return { name: name, href: href, periodCount: countNum, avatar: '' };
            }
            return null;
        }

        for (var c = 0; c < boxClasses.length; c++) {
            var el = doc.querySelector('table.a7la-stat-box.' + boxClasses[c] + ', .' + boxClasses[c]);
            if (el && !closestEl(el, '#a7la7ekaya-star-portal')) {
                var m = readBox(el);
                if (m) return m;
            }
        }

        var boxes = doc.querySelectorAll('.module, .box, .block, .panel, .forabg, .main, .borderwrap, table.forumline, table.tborder, table.ipbtable, div[class*="stat"], div[id*="stat"]');
        for (var i = 0; i < boxes.length; i++) {
            if (closestEl(boxes[i], '#a7la7ekaya-star-portal')) continue;
            var hdr = boxes[i].querySelector('.a7la-stat-header, .h3, h2, h3, h4, .module-title, .block-header, .box-header, .catHead, .cattitle, .maintitle, .main-head, th, .tcat');
            if (!hdr) continue;
            var hTxt = normalizeAr(hdr.textContent);
            if (!hTxt || hTxt.indexOf('موضوع') !== -1 || hTxt.indexOf('مواضيع') !== -1 || hTxt.indexOf('topics') !== -1) continue;
            for (var k = 0; k < keywords.length; k++) {
                if (hTxt.indexOf(keywords[k]) !== -1) {
                    var m2 = readBox(boxes[i]);
                    if (m2) return m2;
                }
            }
        }
        return null;
    }

    function purePosts(cell) {
        if (!cell) return '';
        var txt = normalizeAr(cell.textContent).replace(/,/g, '').trim();
        if (!txt || txt.indexOf('/') !== -1 || txt.indexOf(':') !== -1) return '';
        var m = txt.match(RE_PURE_POSTS);
        return m ? m[1] : '';
    }

    function parseMemberlist(doc) {
        function scanTables(strict) {
            var tables = doc.querySelectorAll('#memberlist, table.table1, table.table, table.forumline, table.ipbtable, .main-content table, .borderwrap table, table');
            for (var t = 0; t < tables.length; t++) {
                var tbl = tables[t];
                if (closestEl(tbl, 'header, footer, nav, #header, #footer, .navbar, .modal, #a7la7ekaya-star-portal')) continue;
                var rows = tbl.querySelectorAll('tr');
                var postsIdx = -1;
                var isM = (tbl.id === 'memberlist' || tbl.classList.contains('table1') || tbl.classList.contains('table') || tbl.classList.contains('ipbtable') || !!closestEl(tbl, '#memberlist, .main-content, .borderwrap'));
                var hdrIdx = -1;

                for (var hr = 0; hr < Math.min(rows.length, 4); hr++) {
                    var hCells = rows[hr].querySelectorAll('th, td');
                    var col = 0, fPosts = -1, looks = false;
                    for (var h = 0; h < hCells.length; h++) {
                        var sp = parseInt(hCells[h].getAttribute('colspan') || '1', 10) || 1;
                        var ht = normalizeAr(hCells[h].textContent);
                        if (ht.indexOf('المساهمات') !== -1 || ht.indexOf('المشاركات') !== -1 || ht === 'posts' || ht === 'messages' || ht === 'الرسائل') {
                            fPosts = col; looks = true;
                        }
                        if (ht.indexOf('اسم العضو') !== -1 || ht === 'العضو' || ht === 'الاعضاء' || ht.indexOf('تاريخ التسجيل') !== -1 || ht === 'username' || ht === 'member' || ht === '#') {
                            looks = true;
                        }
                        col += sp;
                    }
                    if (looks) {
                        isM = true; hdrIdx = hr;
                        if (fPosts !== -1) { postsIdx = fPosts; break; }
                    }
                }
                if (strict && !isM) continue;

                for (var i = hdrIdx + 1; i < rows.length; i++) {
                    if (rows[i].querySelector('th')) continue;
                    var cells = rows[i].querySelectorAll('td');
                    if (cells.length < 2) continue;
                    var firstT = toEngDigits(cells[0].textContent).trim();
                    if (!strict && !RE_FIRST_RANK.test(firstT) && cells.length < 4) continue;

                    var links = rows[i].querySelectorAll('a');
                    var cLink = null, cHref = '', cName = '';
                    for (var l = 0; l < links.length; l++) {
                        var p = normProfileHref(links[l].getAttribute('href'));
                        if (!p) continue;
                        var tn = cleanName(links[l]);
                        if (tn) { cLink = links[l]; cHref = p; cName = tn; break; }
                        else if (!cLink) {
                            cLink = links[l]; cHref = p;
                            cName = (links[l].getAttribute('title') || '').trim();
                            if (!cName) {
                                var im = links[l].querySelector('img');
                                if (im) cName = (im.getAttribute('alt') || '').trim();
                            }
                        }
                    }
                    if (!cLink || !cHref || !cName) continue;

                    var pNum = '';
                    if (postsIdx !== -1 && cells[postsIdx]) pNum = purePosts(cells[postsIdx]);
                    if (!pNum) {
                        var lci = 0;
                        for (var c = 0; c < cells.length; c++) { if (cells[c].contains(cLink)) { lci = c; break; } }
                        for (var c2 = lci + 1; c2 < cells.length; c2++) {
                            if (cells[c2].querySelector('a[href*="privmsg"], a[href*="email"], img')) continue;
                            var cand = purePosts(cells[c2]);
                            if (cand) { pNum = cand; break; }
                        }
                    }
                    if (!strict && !pNum) continue;

                    var avImg = rows[i].querySelector('td.avatar-mini img, .avatar img');
                    var avSrc = (avImg && validAvatar(avImg.getAttribute('src') || avImg.getAttribute('data-src'), avImg, cName))
                        ? (avImg.getAttribute('src') || avImg.getAttribute('data-src')) : '';

                    return { name: cName, href: cHref, periodCount: pNum, avatar: avSrc };
                }
            }
            return null;
        }

        var r = scanTables(true) || scanTables(false);
        if (r) return r;

        var listScope = doc.querySelector('#memberlist, .memberlist, .users-list, .members-list, #cp-main, #main-content, #punmain, #ipbwrapper, #page-body, main');
        if (listScope) {
            var cards = listScope.querySelectorAll('.member, .memberlist-user, .user-card, .users-list > li, .members-list > li, .memberlist > div, .block-content .row, .panel .row, ul.members > li, #memberlist li, #memberlist > div');
            for (var ci = 0; ci < cards.length; ci++) {
                if (closestEl(cards[ci], 'header, footer, nav, #header, #footer, .navbar, .modal')) continue;
                var cls = cards[ci].querySelectorAll('a');
                for (var cl = 0; cl < cls.length; cl++) {
                    var cp = normProfileHref(cls[cl].getAttribute('href'));
                    if (!cp) continue;
                    var cn = cleanName(cls[cl]);
                    if (!cn) continue;
                    var avEl = cards[ci].querySelector('img');
                    var av = (avEl && validAvatar(avEl.getAttribute('src') || avEl.getAttribute('data-src'), avEl, cn)) ? (avEl.getAttribute('src') || avEl.getAttribute('data-src')) : '';
                    var pN = '';
                    var nts = cards[ci].querySelectorAll('.posts, .messages, .user-posts, .count, span, div');
                    for (var nt = 0; nt < nts.length; nt++) {
                        if (nts[nt].contains(cls[cl])) continue;
                        var mLab = normalizeAr(nts[nt].textContent).replace(/,/g, '').match(RE_CARD_REP);
                        if (mLab) { pN = mLab[1]; break; }
                    }
                    return { name: cn, href: cp, periodCount: pN, avatar: av };
                }
            }
        }
        return null;
    }

    function fetchFirstMemberFromUrls(urls) {
        var idx = 0;
        function step() {
            if (idx >= urls.length) return Promise.resolve(null);
            return fetchPage(urls[idx++]).then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');
                var m = parseMemberlist(doc);
                return (m && m.name) ? m : step();
            }).catch(function () { return step(); });
        }
        return step();
    }

    function isTopicUrl(path) {
        return RE_T_PATH.test(path) || RE_T_PARAM.test(path);
    }

    function getTopicId(path) {
        if (!path) return '';
        var m1 = path.match(RE_T_PATH);
        if (m1) return m1[1];
        var m2 = path.match(RE_T_PARAM);
        return m2 ? m2[1] : '';
    }

    function extractPureMetric(cell) {
        if (!cell) return '';
        var txt = normalizeAr(cell.textContent).replace(/,/g, '').trim();
        if (!txt || txt.indexOf('/') !== -1 || RE_TIME.test(txt)) return '';
        var m = txt.match(RE_METRIC);
        return m ? m[1] : '';
    }

    function getDirectCells(tr) {
        var out = [];
        var ch = tr.children || [];
        for (var i = 0; i < ch.length; i++) {
            if (ch[i].tagName === 'TD' || ch[i].tagName === 'TH') out.push(ch[i]);
        }
        return out.length >= 3 ? out : tr.querySelectorAll('td, th');
    }

    function getDistinctTopicIds(el) {
        var links = el.querySelectorAll('a');
        var map = {};
        var count = 0;
        for (var i = 0; i < links.length; i++) {
            var p = normPath(links[i].getAttribute('href') || '');
            var tid = getTopicId(p);
            if (tid && !map[tid]) {
                map[tid] = true;
                count++;
                if (count > 2) return count;
            }
        }
        return count;
    }

    function stripAuthorPrefix(s) {
        return collapseSpaces(String(s || '').replace(/من طرف|من قبل|بواسطة|by|:/gi, ' '));
    }

    function extractTopicsFromDoc(doc, defaultForumInfo) {
        if (!doc) return [];
        var list = [];
        var seenIds = {};
        var cfgTid = getGlobalCfgTopicId();
        var defFName = (defaultForumInfo && defaultForumInfo.name) ? defaultForumInfo.name : '';
        var defFHref = (defaultForumInfo && defaultForumInfo.url) ? defaultForumInfo.url : '';

        var tables = doc.querySelectorAll('table');
        for (var t = 0; t < tables.length; t++) {
            var tbl = tables[t];
            if (closestEl(tbl, '#a7la7ekaya-star-portal, header, footer, #footer, nav, .navbar')) continue;

            var tRows = tbl.querySelectorAll('tr');
            var colMap = { replies: -1, views: -1, last: -1, author: -1, forum: -1 };
            var dataStartIdx = 0;

            for (var hr = 0; hr < Math.min(tRows.length, 4); hr++) {
                if (!tRows[hr].querySelector('th') && !tRows[hr].querySelector('.thead, .catHead, .tcat')) continue;
                var hCells = getDirectCells(tRows[hr]);
                var colCursor = 0;
                var foundHeader = false;
                for (var h = 0; h < hCells.length; h++) {
                    var span = parseInt(hCells[h].getAttribute('colspan') || '1', 10) || 1;
                    var ht = normalizeAr(hCells[h].textContent);
                    if (ht.indexOf('مشاركات') !== -1 || ht.indexOf('المساهمات') !== -1 || ht.indexOf('ردود') !== -1 || ht === 'الرد' || ht.indexOf('اجاب') !== -1 || ht === 'replies' || ht === 'posts') {
                        colMap.replies = colCursor; foundHeader = true;
                    }
                    if (ht.indexOf('مشاهد') !== -1 || ht.indexOf('زيار') !== -1 || ht.indexOf('قراء') !== -1 || ht === 'views') {
                        colMap.views = colCursor; foundHeader = true;
                    }
                    if (ht.indexOf('اخر مشاركه') !== -1 || ht.indexOf('اخر مساهمه') !== -1 || ht.indexOf('اخر رد') !== -1 || ht.indexOf('last post') !== -1) {
                        colMap.last = colCursor; foundHeader = true;
                    }
                    if (ht.indexOf('كاتب الموضوع') !== -1 || ht === 'الكاتب' || ht === 'author') {
                        colMap.author = colCursor; foundHeader = true;
                    }
                    if (ht === 'المنتدى' || ht === 'القسم' || ht === 'forum') {
                        colMap.forum = colCursor; foundHeader = true;
                    }
                    colCursor += span;
                }
                if (foundHeader) dataStartIdx = hr + 1;
            }

            for (var i = dataStartIdx; i < tRows.length; i++) {
                var r = tRows[i];
                if (r.querySelector('th') || closestEl(r, '#a7la7ekaya-star-portal')) continue;
                if (getDistinctTopicIds(r) !== 1) continue;

                var cells = getDirectCells(r);
                if (cells.length < 3) continue;

                var allLinks = r.querySelectorAll('a');
                var tLink = null, tPath = '', tTitle = '', tid = '', tCellIdx = -1;

                for (var al = 0; al < allLinks.length; al++) {
                    var lp = normPath(allLinks[al].getAttribute('href') || '');
                    var candTid = getTopicId(lp);
                    if (!candTid || (cfgTid && candTid === cfgTid) || RE_HASH_POST.test(lp) || lp.toLowerCase().indexOf('view=newest') !== -1) continue;
                    if (colMap.last !== -1 && cells[colMap.last] && cells[colMap.last].contains(allLinks[al])) continue;
                    var txt = collapseSpaces(allLinks[al].textContent || '');
                    if (!txt || txt.length < 3 || RE_INT_ONLY.test(txt)) continue;
                    if (allLinks[al].classList.contains('topictitle') || !tLink) {
                        tLink = allLinks[al]; tPath = lp; tTitle = txt; tid = candTid;
                        if (allLinks[al].classList.contains('topictitle')) break;
                    }
                }
                if (!tLink || !tid || seenIds[tid]) continue;

                for (var ci = 0; ci < cells.length; ci++) {
                    if (cells[ci].contains(tLink)) { tCellIdx = ci; break; }
                }

                var authorName = '', authorHref = '', replies = '', views = '', lastHref = tPath;
                var fName = defFName, fHref = defFHref;

                for (var fl = 0; fl < allLinks.length; fl++) {
                    var fp = normPath(allLinks[fl].getAttribute('href') || '');
                    if (isForumUrl(fp)) {
                        var fn = cleanName(allLinks[fl]);
                        if (fn) { fName = fn; fHref = fp; break; }
                    }
                }

                if (colMap.author !== -1 && cells[colMap.author]) {
                    var authCellLinks = cells[colMap.author].querySelectorAll('a');
                    for (var ac = 0; ac < authCellLinks.length; ac++) {
                        var apf = normProfileHref(authCellLinks[ac].getAttribute('href'));
                        if (apf && !authCellLinks[ac].contains(tLink) && authCellLinks[ac] !== tLink) {
                            authorName = cleanName(authCellLinks[ac]);
                            authorHref = apf;
                            break;
                        }
                    }
                }
                if (!authorName) {
                    for (var p = 0; p < allLinks.length; p++) {
                        var pf = normProfileHref(allLinks[p].getAttribute('href'));
                        if (!pf) continue;
                        if (colMap.last !== -1 && cells[colMap.last] && cells[colMap.last].contains(allLinks[p])) continue;
                        if (colMap.last === -1 && cells.length > 3 && cells[cells.length - 1].contains(allLinks[p]) && cells[cells.length - 1].textContent.indexOf(':') !== -1) continue;
                        var an = cleanName(allLinks[p]);
                        if (an) { authorName = an; authorHref = pf; break; }
                    }
                }
                if (!authorName && tCellIdx !== -1) {
                    var coloredSpans = cells[tCellIdx].querySelectorAll('span[style*="color"], .byuser, .name, .topic-author');
                    for (var cs = 0; cs < coloredSpans.length; cs++) {
                        if (tLink.contains(coloredSpans[cs])) continue;
                        var st = stripAuthorPrefix(coloredSpans[cs].textContent);
                        if (st && st !== tTitle) { authorName = st; break; }
                    }
                }

                if (colMap.replies !== -1 && cells[colMap.replies]) replies = extractPureMetric(cells[colMap.replies]);
                if (colMap.views !== -1 && cells[colMap.views]) views = extractPureMetric(cells[colMap.views]);
                if (replies === '' || views === '') {
                    for (var c = 0; c < cells.length; c++) {
                        if (c === tCellIdx || c === colMap.last || c === colMap.author || c === colMap.forum) continue;
                        if (cells[c].querySelector('a[href*="/u"]')) continue;
                        var metric = extractPureMetric(cells[c]);
                        if (metric !== '') {
                            if (replies === '') replies = metric;
                            else if (views === '') views = metric;
                        }
                    }
                }

                var lastSearchCell = (colMap.last !== -1 && cells[colMap.last]) ? cells[colMap.last] : cells[cells.length - 1];
                if (lastSearchCell) {
                    var lLinks = lastSearchCell.querySelectorAll('a');
                    for (var ll = lLinks.length - 1; ll >= 0; ll--) {
                        var lrp = normPath(lLinks[ll].getAttribute('href') || '');
                        if (lrp && (isTopicUrl(lrp) || RE_HASH_POST.test(lrp) || lrp.toLowerCase().indexOf('view=newest') !== -1)) {
                            lastHref = lrp;
                            break;
                        }
                    }
                }

                if (replies === '' && views === '' && !authorName) continue;

                seenIds[tid] = true;
                list.push({
                    id: tid,
                    title: tTitle,
                    href: tPath,
                    author: authorName || '',
                    authorHref: authorHref,
                    authorAvatar: '',
                    replies: replies,
                    views: views,
                    forumName: fName,
                    forumHref: fHref,
                    lastHref: lastHref
                });
            }
        }

        var mainScope = doc.querySelector('#page-body, #main-content, #punmain, #ipbwrapper, main, #wrap') || doc.body;
        if (mainScope) {
            var allTopicLinks = mainScope.querySelectorAll('a');
            for (var k = 0; k < allTopicLinks.length; k++) {
                var tL = allTopicLinks[k];
                if (closestEl(tL, '#a7la7ekaya-star-portal, header, footer, #footer, nav, .navbar')) continue;
                var lp2 = normPath(tL.getAttribute('href') || '');
                var tid2 = getTopicId(lp2);
                if (!tid2 || (cfgTid && tid2 === cfgTid) || seenIds[tid2] || RE_HASH_POST.test(lp2) || lp2.toLowerCase().indexOf('view=newest') !== -1) continue;
                var tt2 = collapseSpaces(tL.textContent || '');
                if (!tt2 || tt2.length < 3 || RE_INT_ONLY.test(tt2)) continue;

                var rowBox = null;
                var cur = tL.parentElement;
                for (var step = 0; step < 10 && cur && cur !== mainScope && cur !== doc.body; step++) {
                    if (getDistinctTopicIds(cur) === 1) {
                        rowBox = cur;
                        cur = cur.parentElement;
                    } else {
                        break;
                    }
                }
                if (!rowBox) continue;

                var repN = '', vwN = '';
                var repEl = rowBox.querySelector('dd.posts, .posts, .topic-posts');
                if (repEl) {
                    var mRepEl = toEngDigits(repEl.textContent).replace(/,/g, '').match(RE_NUM);
                    if (mRepEl) repN = mRepEl[1];
                }
                var vwEl = rowBox.querySelector('dd.views, .views, .topic-views');
                if (vwEl) {
                    var mVwEl = toEngDigits(vwEl.textContent).replace(/,/g, '').match(RE_NUM);
                    if (mVwEl) vwN = mVwEl[1];
                }

                var boxTxt = normalizeAr(rowBox.textContent).replace(/,/g, '');
                if (repN === '') {
                    var repMatch = boxTxt.match(RE_CARD_REP) || boxTxt.match(RE_CARD_REP2);
                    if (repMatch) repN = repMatch[1];
                }
                if (vwN === '') {
                    var vwMatch = boxTxt.match(RE_CARD_VW) || boxTxt.match(RE_CARD_VW2);
                    if (vwMatch) vwN = vwMatch[1];
                }

                if (repN === '' || vwN === '') {
                    var iconEls = rowBox.querySelectorAll('i, span.fa, svg');
                    for (var ic = 0; ic < iconEls.length; ic++) {
                        var icTxt = (iconEls[ic].textContent || '').trim().toLowerCase();
                        var icCls = (iconEls[ic].className || '').toLowerCase();
                        var pNode = iconEls[ic].parentElement;
                        if (!pNode || pNode.contains(tL)) continue;
                        var pNumM = toEngDigits(pNode.textContent).replace(/,/g, '').match(RE_NUM);
                        if (!pNumM) continue;
                        if (vwN === '' && (icTxt.indexOf('visibility') !== -1 || icTxt.indexOf('eye') !== -1 || icCls.indexOf('eye') !== -1)) {
                            vwN = pNumM[1];
                        } else if (repN === '' && (icTxt.indexOf('chat') !== -1 || icTxt.indexOf('comment') !== -1 || icTxt.indexOf('forum') !== -1 || icCls.indexOf('comment') !== -1)) {
                            repN = pNumM[1];
                        }
                    }
                }

                var aName2 = '', aHref2 = '';
                var fName2 = defFName, fHref2 = defFHref;
                var boxLinks = rowBox.querySelectorAll('a');
                for (var bl = 0; bl < boxLinks.length; bl++) {
                    var bap = normProfileHref(boxLinks[bl].getAttribute('href'));
                    if (bap && !aName2 && !closestEl(boxLinks[bl], 'dd.lastpost, .lastpost, .topic-last, .tcr')) {
                        var ban = cleanName(boxLinks[bl]);
                        if (ban) { aName2 = ban; aHref2 = bap; }
                    }
                    var bfp = normPath(boxLinks[bl].getAttribute('href') || '');
                    if (isForumUrl(bfp) && (!fName2 || fHref2 === defFHref)) {
                        var bfn = cleanName(boxLinks[bl]);
                        if (bfn) { fName2 = bfn; fHref2 = bfp; }
                    }
                }

                if (repN === '' && vwN === '' && !aName2) continue;

                var lastHref2 = lp2;
                for (var bl2 = boxLinks.length - 1; bl2 >= 0; bl2--) {
                    var lrp2 = normPath(boxLinks[bl2].getAttribute('href') || '');
                    if (lrp2 && (RE_HASH_POST.test(lrp2) || lrp2.toLowerCase().indexOf('view=newest') !== -1 || (lrp2.toLowerCase().indexOf('p') !== -1 && isTopicUrl(lrp2)))) {
                        lastHref2 = lrp2;
                        break;
                    }
                }

                seenIds[tid2] = true;
                list.push({
                    id: tid2,
                    title: tt2,
                    href: lp2,
                    author: aName2 || '',
                    authorHref: aHref2,
                    authorAvatar: '',
                    replies: repN,
                    views: vwN,
                    forumName: fName2,
                    forumHref: fHref2,
                    lastHref: lastHref2
                });
            }
        }

        return list;
    }

    function trimTreePrefix(s) {
        var txt = collapseSpaces(s);
        var idx = 0;
        while (idx < txt.length) {
            var ch = txt.charCodeAt(idx);
            if (ch === 32 || ch === 124 || ch === 45 || ch === 62 || ch === 160 || ch > 8000) idx++;
            else break;
        }
        return txt.substring(idx).trim();
    }

    function extractParentForumInfoFromTopicDoc(tDoc) {
        if (!tDoc) return null;

        var bcSels = [
            '.breadcrumbs a', '.breadcrumb a', '#breadcrumbs a', 'nav[aria-label*="breadcrumb"] a',
            'ul.navlinks a', '.crumbs a', '#navstrip a', '.forum-breadcrumbs a',
            'span.nav a', 'div.nav a', 'p.nav a', 'a.nav'
        ];
        var found = [];
        var seenF = {};
        for (var i = 0; i < bcSels.length; i++) {
            var links = tDoc.querySelectorAll(bcSels[i]);
            for (var j = 0; j < links.length; j++) {
                var p = normPath(links[j].getAttribute('href') || '');
                if (!isForumUrl(p)) continue;
                var nm = cleanName(links[j]);
                if (!seenF[p]) {
                    seenF[p] = true;
                    found.push({ url: p, name: nm });
                }
            }
        }
        if (found.length) return found[found.length - 1];

        var jumpOpt = tDoc.querySelector('select[name="f"] option[selected], select[name="f"] option:checked');
        if (jumpOpt && RE_INT_ONLY.test(jumpOpt.value) && jumpOpt.value !== '0') {
            return { url: '/f' + jumpOpt.value + '-forum', name: trimTreePrefix(jumpOpt.textContent) };
        }

        var postLinks = tDoc.querySelectorAll('a[href*="mode=newtopic"], a[href*="mode=reply"]');
        for (var k = 0; k < postLinks.length; k++) {
            var mf = (postLinks[k].getAttribute('href') || '').match(RE_F_PARAM);
            if (mf) return { url: '/f' + mf[1] + '-forum', name: '' };
        }

        var main = tDoc.querySelector('#page-body, #main-content, #punmain, #ipbwrapper, main') || tDoc.body;
        if (main) {
            var mLinks = main.querySelectorAll('a');
            var lastObj = null;
            for (var ml = 0; ml < mLinks.length; ml++) {
                if (closestEl(mLinks[ml], 'footer, #footer, header, .post, .postbody, .topic-content')) continue;
                var mp = normPath(mLinks[ml].getAttribute('href') || '');
                if (isForumUrl(mp)) lastObj = { url: mp, name: cleanName(mLinks[ml]) };
            }
            if (lastObj) return lastObj;
        }
        return null;
    }

    function extractForumTitleFromForumDoc(fDoc) {
        var info = extractParentForumInfoFromTopicDoc(fDoc);
        if (info && info.name) return info.name;
        var h = fDoc.querySelector('h1.page-title, h1, .forum-title, .maintitle, .catHead .cattitle');
        if (h) return collapseSpaces(h.textContent.replace('مواضيع المنتدى', '').replace(':', ''));
        return '';
    }

    function mergeTopicLists(base, incoming) {
        var merged = (base || []).slice();
        var seen = {};
        for (var i = 0; i < merged.length; i++) {
            var k = merged[i].id || merged[i].href;
            seen[k] = true;
        }
        for (var j = 0; j < (incoming || []).length; j++) {
            var kj = incoming[j].id || incoming[j].href;
            if (!seen[kj]) {
                seen[kj] = true;
                merged.push(incoming[j]);
            }
        }
        return merged;
    }

    function enrichTopicsFromParentForums(topics, needAvatar) {
        var need = [];
        for (var i = 0; i < topics.length; i++) {
            if (!topics[i].author || topics[i].replies === '' || topics[i].views === '' || !topics[i].forumName || (needAvatar && !topics[i].authorAvatar)) {
                need.push(topics[i]);
            }
        }
        if (!need.length) return Promise.resolve(topics);

        var forumTopicsCache = {};
        function getTopicsInForum(fInfo) {
            if (!fInfo || !fInfo.url) return Promise.resolve([]);
            if (!forumTopicsCache[fInfo.url]) {
                forumTopicsCache[fInfo.url] = fetchPage(fInfo.url).then(function (fh) {
                    var fDoc = new DOMParser().parseFromString(fh, 'text/html');
                    var fTitle = fInfo.name || extractForumTitleFromForumDoc(fDoc);
                    return extractTopicsFromDoc(fDoc, { name: fTitle, url: fInfo.url });
                }).catch(function () { return []; });
            }
            return forumTopicsCache[fInfo.url];
        }

        var jobs = [];
        for (var j = 0; j < need.length; j++) {
            (function (item) {
                var p = fetchPage(item.href).then(function (tHtml) {
                    var tDoc = new DOMParser().parseFromString(tHtml, 'text/html');

                    if (!item.author) {
                        var firstAuth = tDoc.querySelector('.post:first-child a[href*="/u"], .postprofile a[href*="/u"], .name a[href*="/u"], .author a[href*="/u"], .username a[href*="/u"]');
                        if (firstAuth) {
                            var ap = normProfileHref(firstAuth.getAttribute('href'));
                            if (ap) {
                                item.author = cleanName(firstAuth);
                                item.authorHref = ap;
                            }
                        }
                    }

                    if (needAvatar && !item.authorAvatar) {
                        var postAv = extractFirstPostAvatarFromTopicDoc(tDoc, item.author);
                        if (postAv) item.authorAvatar = postAv;
                    }

                    var parentInfo = extractParentForumInfoFromTopicDoc(tDoc);
                    if (!parentInfo || !parentInfo.url) return;

                    if (!item.forumName && parentInfo.name) item.forumName = parentInfo.name;
                    if (!item.forumHref && parentInfo.url) item.forumHref = parentInfo.url;

                    if (item.author && item.replies !== '' && item.views !== '' && item.forumName) return;

                    return getTopicsInForum(parentInfo).then(function (fTopics) {
                        var myId = item.id || getTopicId(item.href);
                        for (var k = 0; k < fTopics.length; k++) {
                            if (fTopics[k].id === myId || fTopics[k].href === item.href) {
                                if (fTopics[k].author) {
                                    item.author = fTopics[k].author;
                                    item.authorHref = fTopics[k].authorHref;
                                }
                                if (fTopics[k].replies !== '') item.replies = fTopics[k].replies;
                                if (fTopics[k].views !== '') item.views = fTopics[k].views;
                                if (fTopics[k].forumName) item.forumName = fTopics[k].forumName;
                                if (fTopics[k].forumHref) item.forumHref = fTopics[k].forumHref;
                                if (fTopics[k].lastHref) item.lastHref = fTopics[k].lastHref;
                                break;
                            }
                        }
                        if (item.replies === '') {
                            var postsCount = tDoc.querySelectorAll('.post, .postrow, tr.post, .topic-post').length;
                            if (postsCount >= 1) item.replies = String(Math.max(0, postsCount - 1));
                        }
                    });
                }).catch(function () {});
                jobs.push(p);
            })(need[j]);
        }

        return Promise.all(jobs).then(function () { return topics; });
    }

    function loadAvatarCacheMap() {
        try {
            var raw = localStorage.getItem(AV_CACHE_KEY);
            if (!raw) return {};
            var obj = JSON.parse(raw);
            if (Date.now() - obj.time > 30 * 60 * 1000) return {};
            return obj.map || {};
        } catch (e) { return {}; }
    }

    function saveAvatarCacheMap(map) {
        try {
            localStorage.setItem(AV_CACHE_KEY, JSON.stringify({ time: Date.now(), map: map }));
        } catch (e) {}
    }

    function enrichTopicAuthorAvatars(topics) {
        var avMap = loadAvatarCacheMap();
        var pendingByHref = {};
        var jobs = [];

        for (var i = 0; i < topics.length; i++) {
            (function (item) {
                if (item.authorAvatar) {
                    if (item.authorHref) avMap[item.authorHref] = item.authorAvatar;
                    return;
                }
                if (!item.authorHref) return;
                if (Object.prototype.hasOwnProperty.call(avMap, item.authorHref) && avMap[item.authorHref]) {
                    item.authorAvatar = avMap[item.authorHref];
                    return;
                }
                if (!pendingByHref[item.authorHref]) {
                    pendingByHref[item.authorHref] = fetchPage(item.authorHref).then(function (html) {
                        var doc = new DOMParser().parseFromString(html, 'text/html');
                        var prof = extractProfileData(doc, item.author);
                        if (!prof.denied && prof.avatar) {
                            avMap[item.authorHref] = prof.avatar;
                            return prof.avatar;
                        }
                        return '';
                    }).catch(function () { return ''; });
                }
                jobs.push(pendingByHref[item.authorHref].then(function (avUrl) {
                    if (avUrl) item.authorAvatar = avUrl;
                }));
            })(topics[i]);
        }

        if (!jobs.length) {
            saveAvatarCacheMap(avMap);
            return Promise.resolve(topics);
        }
        return Promise.all(jobs).then(function () {
            saveAvatarCacheMap(avMap);
            return topics;
        });
    }

    function fetchLatestTopicsWithStats(rssNews, cfg, preloadedActive, preloadedNew) {
        var activeP = preloadedActive ? Promise.resolve(preloadedActive) : fetchPage('/search?search_id=activetopics').then(function (h) {
            return extractTopicsFromDoc(new DOMParser().parseFromString(h, 'text/html'), null);
        }).catch(function () { return []; });

        var newP = preloadedNew ? Promise.resolve(preloadedNew) : fetchPage('/search?search_id=newposts').then(function (h) {
            return extractTopicsFromDoc(new DOMParser().parseFromString(h, 'text/html'), null);
        }).catch(function () { return []; });

        return Promise.all([activeP, newP]).then(function (res) {
            var recentList = [];
            var searchMap = {};
            var allSearch = mergeTopicLists(res[0], res[1]);
            for (var s = 0; s < allSearch.length; s++) {
                searchMap[allSearch[s].id] = allSearch[s];
            }

            if (rssNews && rssNews.length) {
                for (var r = 0; r < rssNews.length; r++) {
                    var tid = getTopicId(rssNews[r].href);
                    if (tid && searchMap[tid]) {
                        recentList.push(searchMap[tid]);
                    } else {
                        recentList.push({
                            id: tid,
                            title: rssNews[r].title,
                            href: rssNews[r].href,
                            author: rssNews[r].author || '',
                            authorHref: '',
                            authorAvatar: '',
                            replies: '',
                            views: '',
                            forumName: rssNews[r].forumName || '',
                            forumHref: '',
                            lastHref: rssNews[r].href
                        });
                    }
                }
            }

            recentList = mergeTopicLists(recentList, allSearch).slice(0, cfg.featuredCount);
            return enrichTopicsFromParentForums(recentList, cfg.avatarMode === 'avatar');
        }).then(function (finalOut) {
            for (var x = 0; x < finalOut.length; x++) {
                if (!finalOut[x].author) finalOut[x].author = '-';
                if (finalOut[x].replies === '') finalOut[x].replies = '0';
                if (finalOut[x].views === '') finalOut[x].views = '-';
                if (!finalOut[x].forumName) finalOut[x].forumName = '-';
            }
            return (cfg.avatarMode === 'avatar') ? enrichTopicAuthorAvatars(finalOut) : finalOut;
        });
    }

    function parseRssTopics(xmlText, maxItems) {
        try {
            var xml = new DOMParser().parseFromString(xmlText, 'text/xml');
            var items = xml.querySelectorAll('item, entry');
            var cfgTid = getGlobalCfgTopicId();
            var out = [];
            for (var i = 0; i < items.length && out.length < maxItems; i++) {
                var tEl = items[i].querySelector('title');
                var lEl = items[i].querySelector('link');
                var aEl = items[i].querySelector('author, creator');
                var cEl = items[i].querySelector('category');
                var title = tEl ? tEl.textContent.trim() : '';
                var href = lEl ? (lEl.getAttribute('href') || lEl.textContent || '').trim() : '';
                var author = aEl ? aEl.textContent.trim() : '';
                var cat = cEl ? cEl.textContent.trim() : '';
                if (!title || !href) continue;
                try {
                    var u = new URL(href, window.location.origin);
                    href = u.pathname + u.search + u.hash;
                } catch (e) {}
                if (cfgTid && getTopicId(href) === cfgTid) continue;
                out.push({ title: title, href: href, author: author, forumName: cat });
            }
            return out;
        } catch (e) {
            return [];
        }
    }

    function parseHomeTopics(doc, maxItems) {
        if (!doc) return [];
        var links = doc.querySelectorAll('a');
        var cfgTid = getGlobalCfgTopicId();
        var seen = {};
        var out = [];
        for (var i = 0; i < links.length && out.length < maxItems; i++) {
            if (closestEl(links[i], '#a7la7ekaya-star-portal, header, footer, #footer, nav, .navbar')) continue;
            var raw = links[i].getAttribute('href') || '';
            var path = normPath(raw);
            if (!isTopicUrl(path) || (cfgTid && getTopicId(path) === cfgTid) || RE_HASH_POST.test(raw) || path.toLowerCase().indexOf('view=newest') !== -1) continue;
            var title = collapseSpaces(links[i].textContent || '');
            if (!title || title.length < 4 || RE_INT_ONLY.test(title) || title === 'جديد') continue;
            if (seen[path]) continue;
            seen[path] = true;
            out.push({ title: title, href: path, author: '', forumName: '' });
        }
        return out;
    }

    function stopAllTickers() {
        if (tickerTimers.news) { cancelAnimationFrame(tickerTimers.news); tickerTimers.news = null; }
        if (tickerTimers.table) { cancelAnimationFrame(tickerTimers.table); tickerTimers.table = null; }
    }

    function startVerticalTicker(typeKey, viewportEl, innerContainer, mode, speedChoice) {
        if (!viewportEl || !innerContainer) return;
        if (mode === 'none') {
            viewportEl.className = collapseSpaces(viewportEl.className.split('is-scrolling').join(' '));
            viewportEl.scrollTop = 0;
            return;
        }

        var children = innerContainer.children;
        if (!children || children.length < 2) {
            viewportEl.className = collapseSpaces(viewportEl.className.split('is-scrolling').join(' '));
            return;
        }

        var origCount = children.length;
        for (var i = 0; i < origCount; i++) {
            var clone = children[i].cloneNode(true);
            clone.setAttribute('data-clone', '1');
            innerContainer.appendChild(clone);
        }

        if (viewportEl.className.indexOf('is-scrolling') === -1) {
            viewportEl.className += ' is-scrolling';
        }

        var pxPerSec = speedChoice === 'fast' ? 42 : (speedChoice === 'slow' ? 14 : 26);
        var halfH = innerContainer.scrollHeight / 2;
        if (typeKey === 'table') {
            halfH = Math.round((innerContainer.offsetHeight || 150) / 2);
        }
        if (halfH <= 10) return;

        if (mode === 'down') viewportEl.scrollTop = halfH;
        else viewportEl.scrollTop = 0;

        var hovered = false;
        viewportEl.onmouseenter = function () { hovered = true; };
        viewportEl.onmouseleave = function () { hovered = false; };

        var lastTime = null;
        var accum = 0;
        function tick(ts) {
            if (!document.body.contains(viewportEl)) return;
            if (lastTime !== null && !hovered) {
                var dt = Math.min((ts - lastTime) / 1000, 0.1);
                accum += pxPerSec * dt;
                if (accum >= 1) {
                    var stepPx = Math.floor(accum);
                    accum -= stepPx;
                    if (mode === 'up') {
                        viewportEl.scrollTop += stepPx;
                        if (viewportEl.scrollTop >= halfH) viewportEl.scrollTop -= halfH;
                    } else {
                        viewportEl.scrollTop -= stepPx;
                        if (viewportEl.scrollTop <= 0) viewportEl.scrollTop += halfH;
                    }
                }
            }
            lastTime = ts;
            tickerTimers[typeKey] = requestAnimationFrame(tick);
        }
        tickerTimers[typeKey] = requestAnimationFrame(tick);
    }

    function toggleElVisible(el, show) {
        if (!el) return;
        if (show) el.className = collapseSpaces(el.className.split('a7la7ekaya-sp-hidden').join(' '));
        else if (el.className.indexOf('a7la7ekaya-sp-hidden') === -1) el.className += ' a7la7ekaya-sp-hidden';
    }

    function renderAll(data) {
        lastLoadedData = data;
        stopAllTickers();
        var cfg = getActiveConfig();

        var bTitle = document.getElementById('a7la7ekaya-sp-board-title');
        var fTitle = document.getElementById('a7la7ekaya-sp-featured-title');
        if (bTitle) bTitle.textContent = cfg.boardTitle || 'نجم اليوم والبوابة';
        if (fTitle) fTitle.textContent = cfg.featuredTitle || 'المواضيع المميزة والهامة';

        var mainWrap = document.getElementById('a7la7ekaya-sp-main-wrap');
        var colNews = document.getElementById('a7la7ekaya-sp-col-news');
        var featWrap = document.getElementById('a7la7ekaya-sp-featured-wrap');

        toggleElVisible(mainWrap, cfg.showStarSection);
        toggleElVisible(colNews, cfg.showNewsSection);
        toggleElVisible(featWrap, cfg.showFeaturedSection);

        if (mainWrap) {
            if (!cfg.showNewsSection && mainWrap.className.indexOf('no-news') === -1) mainWrap.className += ' no-news';
            else if (cfg.showNewsSection) mainWrap.className = collapseSpaces(mainWrap.className.split('no-news').join(' '));
        }

        var colMap = {
            author: cfg.showAuthorCol,
            replies: cfg.showRepliesCol,
            views: cfg.showViewsCol,
            forum: cfg.showForumCol,
            last: cfg.showLastCol
        };
        var ths = document.querySelectorAll('#a7la7ekaya-sp-featured-head th[data-col]');
        for (var ti = 0; ti < ths.length; ti++) {
            var ck = ths[ti].getAttribute('data-col');
            toggleElVisible(ths[ti], colMap[ck]);
        }

        var avBox = document.getElementById('a7la7ekaya-sp-avatar-box');
        var pTag = document.getElementById('a7la7ekaya-sp-period-tag');
        var nameBar = document.getElementById('a7la7ekaya-sp-name-bar');
        var vPosts = document.getElementById('a7la7ekaya-sp-val-posts');
        var vPoints = document.getElementById('a7la7ekaya-sp-val-points');
        var vRep = document.getElementById('a7la7ekaya-sp-val-rep');
        var btnProf = document.getElementById('a7la7ekaya-sp-btn-profile');
        var newsViewport = document.getElementById('a7la7ekaya-sp-news-viewport');
        var newsList = document.getElementById('a7la7ekaya-sp-news-list');
        var tableScroll = document.getElementById('a7la7ekaya-sp-table-scroll');
        var featBody = document.getElementById('a7la7ekaya-sp-featured-body');

        var w = data.winner;
        if (w && w.name) {
            var onlineDot = (w.online && cfg.showOnlineDot) ? '<span class="a7la7ekaya-sp-online" title="متصل الآن"></span>' : '';
            if (avBox) {
                avBox.innerHTML = w.avatar
                    ? '<' + 'img loading="lazy" decoding="async" class="a7la7ekaya-sp-avatar-img" src="' + escapeHtml(w.avatar) + '" ' + 'al' + 't="' + escapeHtml(w.name) + '" onerror="this.hidden=true">' +
                      '<div class="a7la7ekaya-sp-avatar-placeholder">' + USER_SVG + '</div>' + onlineDot
                    : '<div class="a7la7ekaya-sp-avatar-placeholder">' + USER_SVG + '</div>' + onlineDot;
            }
            if (pTag) pTag.textContent = w.periodTitle || 'نجم المنتدى';
            if (nameBar) {
                var shownCount = w.periodCount || w.totalPosts || '';
                var countSub = shownCount ? (' <span class="a7la7ekaya-sp-name-sub">(' + escapeHtml(shownCount) + ' مساهمة ' + escapeHtml(w.periodWord || '') + ')</span>') : '';
                nameBar.innerHTML = '<span>' + escapeHtml(w.periodTitle || 'نجم المنتدى') + ':</span> <a href="' + escapeHtml(w.href) + '">' + escapeHtml(w.name) + '</a>' + countSub;
            }
            if (vPosts) vPosts.textContent = w.totalPosts || w.periodCount || '0';
            if (vPoints) vPoints.textContent = w.points || '0';
            if (vRep) vRep.textContent = w.reputation || '0';
            if (btnProf) btnProf.setAttribute('href', w.href);
        } else {
            if (avBox) avBox.innerHTML = '<div class="a7la7ekaya-sp-avatar-placeholder">' + USER_SVG + '</div>';
            if (pTag) pTag.textContent = 'لا يوجد متصدر';
            if (nameBar) nameBar.textContent = 'لا توجد بيانات متاحة حالياً';
            if (vPosts) vPosts.textContent = '-';
            if (vPoints) vPoints.textContent = '-';
            if (vRep) vRep.textContent = '-';
        }

        if (newsList && cfg.showNewsSection) {
            var topics = (data.news || []).slice(0, cfg.newsCount);
            if (!topics.length) {
                newsList.innerHTML = '<div class="a7la7ekaya-sp-news-item"><span class="a7la7ekaya-sp-news-link">لا توجد مواضيع جديدة حالياً</span></div>';
            } else {
                var html = '';
                for (var i = 0; i < topics.length; i++) {
                    html += '<div class="a7la7ekaya-sp-news-item">' +
                        '<div class="a7la7ekaya-sp-news-title-wrap">' +
                            STAR_SVG +
                            '<a class="a7la7ekaya-sp-news-link" href="' + escapeHtml(topics[i].href) + '" title="' + escapeHtml(topics[i].title) + '">' + escapeHtml(topics[i].title) + '</a>' +
                        '</div>' +
                        '<a class="a7la7ekaya-sp-news-badge" href="' + escapeHtml(topics[i].href) + '">جديد</a>' +
                    '</div>';
                }
                newsList.innerHTML = html;
                startVerticalTicker('news', newsViewport, newsList, cfg.newsScroll, cfg.scrollSpeed);
            }
        }

        if (featBody && cfg.showFeaturedSection) {
            var feats = (data.featured || []).slice(0, cfg.featuredCount);
            if (!feats.length) {
                featBody.innerHTML = '<tr><td colspan="6" class="a7la7ekaya-sp-td-center">لا توجد مواضيع متاحة للعرض حالياً</td></tr>';
            } else {
                var rowsHtml = '';
                for (var f = 0; f < feats.length; f++) {
                    var item = feats[f];

                    var avMiniHtml = '';
                    var avLetter = escapeHtml((item.author || 'ع').charAt(0).toUpperCase());
                    if (cfg.avatarMode === 'avatar') {
                        avMiniHtml = item.authorAvatar
                            ? '<' + 'img loading="lazy" decoding="async" class="a7la7ekaya-sp-mini-av" src="' + escapeHtml(item.authorAvatar) + '" ' + 'al' + 't="avatar" onerror="this.hidden=true"><span class="a7la7ekaya-sp-mini-fb">' + avLetter + '</span>'
                            : '<span class="a7la7ekaya-sp-mini-fb">' + avLetter + '</span>';
                    } else if (cfg.avatarMode === 'letter') {
                        avMiniHtml = '<span class="a7la7ekaya-sp-mini-fb">' + avLetter + '</span>';
                    }

                    var authInner = item.authorHref
                        ? '<a href="' + escapeHtml(item.authorHref) + '">' + escapeHtml(item.author) + '</a>'
                        : '<span>' + escapeHtml(item.author) + '</span>';

                    var authHtml = '<div class="a7la7ekaya-sp-author-wrap">' + avMiniHtml + authInner + '</div>';

                    var forumHtml = (item.forumHref && item.forumName && item.forumName !== '-')
                        ? '<a class="a7la7ekaya-sp-forum-tag" href="' + escapeHtml(item.forumHref) + '" title="' + escapeHtml(item.forumName) + '">' + escapeHtml(item.forumName) + '</a>'
                        : escapeHtml(item.forumName || '-');

                    rowsHtml += '<tr>' +
                        '<td class="a7la7ekaya-sp-td-topic"><a href="' + escapeHtml(item.href) + '">' + STAR_SVG + '<span>' + escapeHtml(item.title) + '</span></a></td>' +
                        (cfg.showAuthorCol ? '<td class="a7la7ekaya-sp-td-center">' + authHtml + '</td>' : '') +
                        (cfg.showRepliesCol ? '<td class="a7la7ekaya-sp-td-center">' + escapeHtml(item.replies) + '</td>' : '') +
                        (cfg.showViewsCol ? '<td class="a7la7ekaya-sp-td-center">' + escapeHtml(item.views) + '</td>' : '') +
                        (cfg.showForumCol ? '<td class="a7la7ekaya-sp-td-center">' + forumHtml + '</td>' : '') +
                        (cfg.showLastCol ? '<td class="a7la7ekaya-sp-td-center"><a class="a7la7ekaya-sp-last-btn" href="' + escapeHtml(item.lastHref || item.href) + '">' + LAST_SVG + '<span>آخر رد</span></a></td>' : '') +
                    '</tr>';
                }
                featBody.innerHTML = rowsHtml;
                startVerticalTicker('table', tableScroll, featBody, cfg.tableScroll, cfg.scrollSpeed);
            }
        }
    }

    function loadStarPortal(force) {
        try {
            if (force) pageMemCache = {};

            fetchGlobalTopicConfig(force).then(function () {
                applyAdaptiveColors();
                var cfg = getActiveConfig();
                var maxFetchTopics = Math.max(cfg.newsCount, cfg.featuredCount);
                var cfgSig = JSON.stringify({
                    n: cfg.newsCount,
                    f: cfg.featuredCount,
                    av: cfg.avatarMode,
                    t: getGlobalCfgTopicUrl()
                });

                var hasRenderedCache = false;
                if (!force) {
                    try {
                        var raw = localStorage.getItem(DATA_CACHE_KEY);
                        if (raw) {
                            var obj = JSON.parse(raw);
                            if (obj && obj.data) {
                                renderAll(obj.data);
                                hasRenderedCache = true;
                                var isFresh = (Date.now() - obj.time < DATA_CACHE_TTL) &&
                                    (obj.cfgSig === cfgSig) &&
                                    (obj.data.featured || []).length >= cfg.featuredCount &&
                                    (obj.data.news || []).length >= cfg.newsCount;
                                if (!window._userdata || !document.querySelector('link[href*="-rtl.css"], link[href*="-ltr.css"]')) {
                                    fetchPage('/').then(detectAdminAndThemeFromHomeHtml).catch(function () {});
                                }
                                if (isFresh) return;
                            }
                        }
                    } catch (e) {}
                }

                var homeDocRef = null;
                var dayM = extractStatBox(document, ['area-today'], ['اليوم', 'today']);
                var weekM = extractStatBox(document, ['area-week'], ['اسبوع', 'الاسبوع', 'week']);
                var monthM = extractStatBox(document, ['area-month'], ['شهر', 'الشهر', 'month']);
                var yearM = extractStatBox(document, ['area-year'], ['سنه', 'السنه', 'عام', 'year']);
                var overallM = extractStatBox(document, ['area-posters'], ['في المنتدى', 'افضل 10', 'افضل اعضاء', 'الاكثر مشارك', 'الاكثر مساهم', 'الاكثر نشاط', 'top posters']);

                var todayP = dayM ? Promise.resolve(dayM) : fetchFirstMemberFromUrls(['/memberlist?mode=today_posters', '/memberlist.forum?mode=today_posters']);

                var needHome = (!weekM || !monthM || !yearM || !overallM || !window._userdata || !document.querySelector('link[href*="-rtl.css"], link[href*="-ltr.css"]'));
                var homeP = needHome
                    ? fetchPage('/').then(function (html) {
                        detectAdminAndThemeFromHomeHtml(html);
                        homeDocRef = new DOMParser().parseFromString(html, 'text/html');
                        if (!dayM) dayM = extractStatBox(homeDocRef, ['area-today'], ['اليوم', 'today']);
                        if (!weekM) weekM = extractStatBox(homeDocRef, ['area-week'], ['اسبوع', 'الاسبوع', 'week']);
                        if (!monthM) monthM = extractStatBox(homeDocRef, ['area-month'], ['شهر', 'الشهر', 'month']);
                        if (!yearM) yearM = extractStatBox(homeDocRef, ['area-year'], ['سنه', 'السنه', 'عام', 'year']);
                        if (!overallM) overallM = extractStatBox(homeDocRef, ['area-posters'], ['في المنتدى', 'افضل 10', 'افضل اعضاء', 'الاكثر مشارك', 'الاكثر مساهم', 'الاكثر نشاط', 'top posters']);

                        if (!weekM && !monthM && !overallM && window.location.pathname !== '/forum') {
                            return fetchPage('/forum').then(function (fh) {
                                detectAdminAndThemeFromHomeHtml(fh);
                                var fDoc = new DOMParser().parseFromString(fh, 'text/html');
                                homeDocRef = fDoc;
                                if (!weekM) weekM = extractStatBox(fDoc, ['area-week'], ['اسبوع', 'الاسبوع', 'week']);
                                if (!monthM) monthM = extractStatBox(fDoc, ['area-month'], ['شهر', 'الشهر', 'month']);
                                if (!yearM) yearM = extractStatBox(fDoc, ['area-year'], ['سنه', 'السنه', 'عام', 'year']);
                                if (!overallM) overallM = extractStatBox(fDoc, ['area-posters'], ['في المنتدى', 'افضل 10', 'افضل اعضاء', 'الاكثر مشارك', 'الاكثر مساهم', 'الاكثر نشاط', 'top posters']);
                            }).catch(function () {});
                        }
                    }).catch(function () {})
                    : Promise.resolve();

                var rssP = fetchPage('/rss').then(function (xml) {
                    return parseRssTopics(xml, maxFetchTopics);
                }).catch(function () { return []; });

                var activePreP = fetchPage('/search?search_id=activetopics').then(function (h) {
                    return extractTopicsFromDoc(new DOMParser().parseFromString(h, 'text/html'), null);
                }).catch(function () { return []; });
                var newPreP = fetchPage('/search?search_id=newposts').then(function (h) {
                    return extractTopicsFromDoc(new DOMParser().parseFromString(h, 'text/html'), null);
                }).catch(function () { return []; });

                Promise.all([todayP, homeP, rssP, activePreP, newPreP]).then(function (results) {
                    var todayWinner = dayM || results[0];
                    var newsItems = results[2] || [];
                    var preActive = results[3] || [];
                    var preNew = results[4] || [];

                    if (!newsItems.length) {
                        newsItems = parseHomeTopics(document, maxFetchTopics);
                        if (!newsItems.length && homeDocRef) newsItems = parseHomeTopics(homeDocRef, maxFetchTopics);
                    }

                    var chosen = null;
                    if (todayWinner && todayWinner.name) {
                        chosen = todayWinner; chosen.periodTitle = 'نجم اليوم'; chosen.periodWord = 'اليوم'; chosen.periodType = 'day';
                    } else if (weekM && weekM.name) {
                        chosen = weekM; chosen.periodTitle = 'نجم الأسبوع'; chosen.periodWord = 'هذا الأسبوع'; chosen.periodType = 'week';
                    } else if (monthM && monthM.name) {
                        chosen = monthM; chosen.periodTitle = 'نجم الشهر'; chosen.periodWord = 'هذا الشهر'; chosen.periodType = 'month';
                    } else if (yearM && yearM.name) {
                        chosen = yearM; chosen.periodTitle = 'نجم السنة'; chosen.periodWord = 'هذه السنة'; chosen.periodType = 'year';
                    } else if (overallM && overallM.name) {
                        chosen = overallM; chosen.periodTitle = 'نجم المنتدى'; chosen.periodWord = 'بالمنتدى'; chosen.periodType = 'overall';
                    }

                    var finalWinnerP = chosen
                        ? Promise.resolve(chosen)
                        : fetchFirstMemberFromUrls([
                            '/memberlist?mode=posts&order=DESC&submit=Ok&username',
                            '/memberlist?mode=overall_posters',
                            '/memberlist?mode=posts&order=DESC',
                            '/memberlist.forum?mode=overall_posters',
                            '/memberlist'
                        ]).then(function (m) {
                            if (m && m.name) { m.periodTitle = 'نجم المنتدى'; m.periodWord = 'بالمنتدى'; m.periodType = 'overall'; }
                            return m;
                        });

                    return finalWinnerP.then(function (winner) {
                        var featuredP = fetchLatestTopicsWithStats(newsItems, cfg, preActive, preNew);

                        var profP = (winner && winner.href)
                            ? fetchPage(winner.href).then(function (pHtml) {
                                return extractProfileData(new DOMParser().parseFromString(pHtml, 'text/html'), winner.name);
                            }).catch(function () { return null; })
                            : Promise.resolve(null);

                        return Promise.all([featuredP, profP]).then(function (resArr) {
                            var featuredTopics = resArr[0];
                            var prof = resArr[1];

                            if (winner && prof && !prof.denied) {
                                if (prof.avatar) winner.avatar = prof.avatar;
                                winner.totalPosts = prof.totalPosts || winner.periodCount || '';
                                winner.points = prof.points || '';
                                winner.reputation = prof.reputation || '';
                                winner.online = prof.online;
                                if (winner.periodType === 'overall' && prof.totalPosts) {
                                    winner.periodCount = prof.totalPosts;
                                }
                                if (winner.href && prof.avatar) {
                                    var avM = loadAvatarCacheMap();
                                    avM[winner.href] = prof.avatar;
                                    saveAvatarCacheMap(avM);
                                }
                            } else if (winner && (!prof || prof.denied)) {
                                for (var fi = 0; fi < featuredTopics.length; fi++) {
                                    if (featuredTopics[fi].author === winner.name && featuredTopics[fi].authorAvatar) {
                                        winner.avatar = featuredTopics[fi].authorAvatar;
                                        break;
                                    }
                                }
                                if (remoteStarSnap && remoteStarSnap.n === winner.name) {
                                    if (!winner.avatar && remoteStarSnap.a) winner.avatar = remoteStarSnap.a;
                                    if (!winner.totalPosts && remoteStarSnap.p) winner.totalPosts = remoteStarSnap.p;
                                    if (!winner.points && remoteStarSnap.pt) winner.points = remoteStarSnap.pt;
                                    if (!winner.reputation && remoteStarSnap.r) winner.reputation = remoteStarSnap.r;
                                }
                            }

                            var payload = { winner: winner, news: newsItems, featured: featuredTopics };
                            try { localStorage.setItem(DATA_CACHE_KEY, JSON.stringify({ time: Date.now(), cfgSig: cfgSig, data: payload })); } catch (e) {}
                            renderAll(payload);
                        });
                    });
                }).catch(function () {
                    if (!hasRenderedCache) renderAll({ winner: null, news: [], featured: [] });
                });
            });
        } catch (err) {
            renderAll({ winner: null, news: [], featured: [] });
        }
    }

    function openAdminSettingsModal() {
        if (!isAdminU1()) return;
        var existing = document.getElementById('a7la7ekaya-sp-modal-backdrop');
        if (existing) existing.parentNode.removeChild(existing);

        var cfg = getActiveConfig();
        var curTopicUrl = getGlobalCfgTopicUrl();
        var hasGlobalCodeInPage = !!(window.A7LA7EKAYA_SP_CFG_TOPIC || window.A7LA7EKAYA_SP_CFG);
        var statusBannerHtml = hasGlobalCodeInPage
            ? '<div style="background:#dcfce7;border:1px solid #86efac;color:#166534;padding:7px 10px;border-radius:6px;font-size:11.5px;font-weight:700;">مؤشر التعميم: كود الربط مفعّل في صفحة البوابة (' + escapeHtml(window.A7LA7EKAYA_SP_CFG_TOPIC || 'A7LA7EKAYA_SP_CFG') + ')، وأي حفظ هنا يطبق للجميع.</div>'
            : '<div style="background:#fee2e2;border:1px solid #fca5a5;color:#991b1b;padding:7px 10px;border-radius:6px;font-size:11.5px;font-weight:700;">تحذير هام: السطر window.A7LA7EKAYA_SP_CFG_TOPIC غير موجود في كود البوابة حالياً! لن يرى الأعضاء ولا الزوار إعداداتك حتى تضع السطر المنسوخ أدناه فوق استدعاء ملف JS في صفحة/قالب البوابة (وليس داخل موضوع).</div>';

        var wrap = document.createElement('div');
        wrap.id = 'a7la7ekaya-sp-modal-backdrop';

        function chk(id, val, label) {
            return '<label class="a7la7ekaya-sp-cfg-check"><input type="checkbox" id="' + id + '"' + (val ? ' checked="checked"' : '') + '> <span>' + label + '</span></label>';
        }

        function selOpt(val, cur, text) {
            return '<option value="' + val + '"' + (cur === val ? ' selected="selected"' : '') + '>' + text + '</option>';
        }

        wrap.innerHTML =
            '<div class="a7la7ekaya-sp-modal">' +
                '<div class="a7la7ekaya-sp-modal-head">' +
                    '<span>إعدادات لوحة الشرف والمواضيع (خاص بالإدارة U1)</span>' +
                    '<button type="button" class="a7la7ekaya-sp-modal-close" id="a7la7ekaya-m-close">&times;</button>' +
                '</div>' +
                '<div class="a7la7ekaya-sp-modal-body">' +
                    statusBannerHtml +
                    '<div class="a7la7ekaya-sp-cfg-group">' +
                        '<div class="a7la7ekaya-sp-cfg-title">1) الحركة وعدد المواضيع</div>' +
                        '<div class="a7la7ekaya-sp-cfg-grid">' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>حركة جدول المواضيع</label><select id="cfg-tableScroll">' +
                                selOpt('none', cfg.tableScroll, 'ثابت (بدون حركة)') +
                                selOpt('up', cfg.tableScroll, 'متحرك للأعلى') +
                                selOpt('down', cfg.tableScroll, 'متحرك للأسفل') +
                            '</select></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>حركة قائمة أحدث الأخبار</label><select id="cfg-newsScroll">' +
                                selOpt('none', cfg.newsScroll, 'ثابت (بدون حركة)') +
                                selOpt('up', cfg.newsScroll, 'متحرك للأعلى') +
                                selOpt('down', cfg.newsScroll, 'متحرك للأسفل') +
                            '</select></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>سرعة الحركة</label><select id="cfg-scrollSpeed">' +
                                selOpt('slow', cfg.scrollSpeed, 'بطيئة') +
                                selOpt('medium', cfg.scrollSpeed, 'متوسطة') +
                                selOpt('fast', cfg.scrollSpeed, 'سريعة') +
                            '</select></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>عدد مواضيع الجدول (1-15)</label><input type="number" id="cfg-featuredCount" min="1" max="15" value="' + cfg.featuredCount + '"></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>عدد مواضيع أحدث الأخبار (1-15)</label><input type="number" id="cfg-newsCount" min="1" max="15" value="' + cfg.newsCount + '"></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>صورة العضو بجانب اسمه</label><select id="cfg-avatarMode">' +
                                selOpt('avatar', cfg.avatarMode, 'إظهار صورة العضو') +
                                selOpt('letter', cfg.avatarMode, 'إظهار أول حرف من الاسم') +
                                selOpt('none', cfg.avatarMode, 'إخفاء') +
                            '</select></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="a7la7ekaya-sp-cfg-group">' +
                        '<div class="a7la7ekaya-sp-cfg-title">2) التحكم في الظهور</div>' +
                        '<div class="a7la7ekaya-sp-cfg-grid">' +
                            chk('cfg-showStarSection', cfg.showStarSection, 'إظهار قسم نجم اليوم والبوابة') +
                            chk('cfg-showNewsSection', cfg.showNewsSection, 'إظهار عمود أحدث الأخبار') +
                            chk('cfg-showFeaturedSection', cfg.showFeaturedSection, 'إظهار جدول المواضيع') +
                            chk('cfg-showAuthorCol', cfg.showAuthorCol, 'إظهار عمود كاتب الموضوع') +
                            chk('cfg-showRepliesCol', cfg.showRepliesCol, 'إظهار عمود المشاركات') +
                            chk('cfg-showViewsCol', cfg.showViewsCol, 'إظهار عمود المشاهدات') +
                            chk('cfg-showForumCol', cfg.showForumCol, 'إظهار عمود القسم') +
                            chk('cfg-showLastCol', cfg.showLastCol, 'إظهار عمود آخر مشاركة') +
                            chk('cfg-showOnlineDot', cfg.showOnlineDot, 'إظهار نقطة متصل الآن') +
                        '</div>' +
                    '</div>' +
                    '<div class="a7la7ekaya-sp-cfg-group">' +
                        '<div class="a7la7ekaya-sp-cfg-title">3) العناوين والألوان</div>' +
                        '<div class="a7la7ekaya-sp-cfg-grid">' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>العنوان العلوي</label><input type="text" id="cfg-boardTitle" value="' + escapeHtml(cfg.boardTitle) + '"></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>عنوان جدول المواضيع</label><input type="text" id="cfg-featuredTitle" value="' + escapeHtml(cfg.featuredTitle) + '"></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>نمط الألوان</label><select id="cfg-themeMode">' +
                                selOpt('auto', cfg.themeMode, 'تلقائي حسب استايل المنتدى') +
                                selOpt('custom', cfg.themeMode, 'ألوان مخصصة') +
                            '</select></div>' +
                            '<div class="a7la7ekaya-sp-cfg-field"><label>اللون الأساسي / لون التمييز</label><div style="display:flex;gap:8px;align-items:center;">' +
                                '<input type="color" id="cfg-customPrimary" value="' + escapeHtml(cfg.customPrimary) + '"> ' +
                                '<input type="color" id="cfg-customAccent" value="' + escapeHtml(cfg.customAccent) + '">' +
                            '</div></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="a7la7ekaya-sp-cfg-group">' +
                        '<div class="a7la7ekaya-sp-cfg-title">4) التعميم على جميع الأعضاء والزوار</div>' +
                        '<div class="a7la7ekaya-sp-cfg-field" style="margin-bottom:8px;">' +
                            '<label>رابط موضوع حفظ الإعدادات بالمنتدى (في قسم عام يراه الزوار - مثال: /t100-topic)</label>' +
                            '<input type="text" id="cfg-topicUrl" placeholder="/t100-topic" value="' + escapeHtml(curTopicUrl) + '">' +
                        '</div>' +
                        '<div id="cfg-save-status" style="font-size:11px;color:#475569;margin-bottom:6px;">انسخ الكود بالأسفل وضعه فوق استدعاء ملف JS في قالب/صفحة البوابة لمرة واحدة فقط حتى يتمكن الأعضاء والزوار من قراءة الإعدادات تلقائياً.</div>' +
                        '<textarea class="a7la7ekaya-sp-export-box" id="cfg-export-code" readonly="readonly"></textarea>' +
                    '</div>' +
                '</div>' +
                '<div class="a7la7ekaya-sp-modal-foot">' +
                    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="a7la7ekaya-sp-mbtn a7la7ekaya-sp-mbtn-primary" id="a7la7ekaya-m-save">حفظ وتطبيق للجميع</button>' +
                        '<button type="button" class="a7la7ekaya-sp-mbtn a7la7ekaya-sp-mbtn-blue" id="a7la7ekaya-m-copy">نسخ كود التعميم</button>' +
                    '</div>' +
                    '<button type="button" class="a7la7ekaya-sp-mbtn a7la7ekaya-sp-mbtn-danger" id="a7la7ekaya-m-reset">استعادة الافتراضي</button>' +
                '</div>' +
            '</div>';

        document.body.appendChild(wrap);

        function collectFormCfg() {
            var avMode = document.getElementById('cfg-avatarMode').value;
            return {
                boardTitle: document.getElementById('cfg-boardTitle').value.trim() || DEFAULT_CFG.boardTitle,
                featuredTitle: document.getElementById('cfg-featuredTitle').value.trim() || DEFAULT_CFG.featuredTitle,
                showStarSection: document.getElementById('cfg-showStarSection').checked,
                showNewsSection: document.getElementById('cfg-showNewsSection').checked,
                showFeaturedSection: document.getElementById('cfg-showFeaturedSection').checked,
                avatarMode: avMode,
                showTopicAvatars: (avMode !== 'none'),
                showAuthorCol: document.getElementById('cfg-showAuthorCol').checked,
                showRepliesCol: document.getElementById('cfg-showRepliesCol').checked,
                showViewsCol: document.getElementById('cfg-showViewsCol').checked,
                showForumCol: document.getElementById('cfg-showForumCol').checked,
                showLastCol: document.getElementById('cfg-showLastCol').checked,
                showOnlineDot: document.getElementById('cfg-showOnlineDot').checked,
                newsCount: Math.max(1, Math.min(15, parseInt(document.getElementById('cfg-newsCount').value, 10) || 5)),
                featuredCount: Math.max(1, Math.min(15, parseInt(document.getElementById('cfg-featuredCount').value, 10) || 5)),
                newsScroll: document.getElementById('cfg-newsScroll').value,
                tableScroll: document.getElementById('cfg-tableScroll').value,
                scrollSpeed: document.getElementById('cfg-scrollSpeed').value,
                themeMode: document.getElementById('cfg-themeMode').value,
                customPrimary: document.getElementById('cfg-customPrimary').value,
                customAccent: document.getElementById('cfg-customAccent').value
            };
        }

        function updateExportBox(cObj, tUrlVal) {
            var box = document.getElementById('cfg-export-code');
            if (!box) return;
            var out = '<' + 'script type="text/javascript">';
            if (tUrlVal) {
                out += 'window.A7LA7EKAYA_SP_CFG_TOPIC=' + JSON.stringify(tUrlVal) + ';';
            }
            out += 'window.A7LA7EKAYA_SP_CFG=' + JSON.stringify(cObj) + ';<' + '/script>';
            box.value = out;
        }
        updateExportBox(cfg, curTopicUrl);

        document.getElementById('a7la7ekaya-m-close').onclick = function () {
            if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        };
        wrap.onclick = function (ev) {
            if (ev.target === wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
        };

        document.getElementById('a7la7ekaya-m-save').onclick = function () {
            var newCfg = collectFormCfg();
            var topicUrlInput = (document.getElementById('cfg-topicUrl').value || '').trim();
            var statusEl = document.getElementById('cfg-save-status');
            var saveBtn = document.getElementById('a7la7ekaya-m-save');

            try { localStorage.setItem(ADMIN_CFG_KEY, JSON.stringify(newCfg)); } catch (e) {}
            if (topicUrlInput) {
                try { localStorage.setItem('a7la7ekaya_sp_topic_url', topicUrlInput); } catch (e) {}
            }
            updateExportBox(newCfg, topicUrlInput);

            var prevNeedMore = (newCfg.newsCount > (lastLoadedData && lastLoadedData.news ? lastLoadedData.news.length : 0)) ||
                               (newCfg.featuredCount > (lastLoadedData && lastLoadedData.featured ? lastLoadedData.featured.length : 0)) ||
                               (newCfg.avatarMode === 'avatar' && cfg.avatarMode !== 'avatar');

            applyAdaptiveColors();
            if (prevNeedMore || !lastLoadedData) {
                loadStarPortal(true);
            } else {
                renderAll(lastLoadedData);
            }

            if (topicUrlInput) {
                saveBtn.disabled = true;
                if (statusEl) {
                    statusEl.style.color = '#b45309';
                    statusEl.textContent = 'جاري حفظ الإعدادات تلقائياً داخل موضوع المنتدى لتظهر للجميع...';
                }
                saveConfigToForumTopic(topicUrlInput, newCfg, function (ok, msg) {
                    saveBtn.disabled = false;
                    if (statusEl) {
                        statusEl.style.color = ok ? '#15803d' : '#dc2626';
                        statusEl.textContent = msg;
                    }
                    if (ok) {
                        var extraMsg = window.A7LA7EKAYA_SP_CFG_TOPIC
                            ? ''
                            : '\n\nخطوة أخيرة لمرة واحدة فقط ليراها الأعضاء والزوار: ضع السطر التالي فوق استدعاء ملف JS في قالب/صفحة البوابة:\nwindow.A7LA7EKAYA_SP_CFG_TOPIC="' + topicUrlInput + '";';
                        alert(msg + extraMsg);
                        if (window.A7LA7EKAYA_SP_CFG_TOPIC && wrap.parentNode) {
                            wrap.parentNode.removeChild(wrap);
                        }
                    } else {
                        alert('تنبيه: لم يتم الحفظ للجميع! تم الحفظ في متصفحك فقط بسبب:\n' + msg);
                    }
                });
            } else {
                alert('تنبيه: لم تكتب رابط موضوع حفظ الإعدادات!\nتم الحفظ في متصفحك أنت فقط، ولن يظهر للأعضاء والزوار حتى تضع رابط موضوع عام في الخانة أو تنسخ كود التعميم فوق ملف JS.');
            }
        };

        document.getElementById('a7la7ekaya-m-copy').onclick = function () {
            var newCfg = collectFormCfg();
            var topicUrlInput = (document.getElementById('cfg-topicUrl').value || '').trim();
            try { localStorage.setItem(ADMIN_CFG_KEY, JSON.stringify(newCfg)); } catch (e) {}
            updateExportBox(newCfg, topicUrlInput);
            var box = document.getElementById('cfg-export-code');
            box.select();
            try { document.execCommand('copy'); } catch (e) {}
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(box.value).catch(function () {});
            }
            alert('تم نسخ كود التعميم! الصقه فوق استدعاء ملف JS في صفحة/قالب البوابة ليطبق لدى جميع الأعضاء والزوار.');
        };

        document.getElementById('a7la7ekaya-m-reset').onclick = function () {
            try {
                localStorage.removeItem(ADMIN_CFG_KEY);
                localStorage.removeItem(TOPIC_CFG_CACHE_KEY);
                localStorage.removeItem(DATA_CACHE_KEY);
            } catch (e) {}
            applyAdaptiveColors();
            loadStarPortal(true);
            if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        };
    }

    function initAdminButton() {
        var cfgBtn = document.getElementById('a7la7ekaya-sp-cfg-btn');
        if (!cfgBtn) return;
        if (isAdminU1()) {
            toggleElVisible(cfgBtn, true);
            cfgBtn.onclick = openAdminSettingsModal;
        } else {
            toggleElVisible(cfgBtn, false);
        }
    }

    var refBtn = document.getElementById('a7la7ekaya-sp-refresh');
    if (refBtn) {
        refBtn.addEventListener('click', function () { loadStarPortal(true); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initAdminButton();
            loadStarPortal(false);
        });
    } else {
        initAdminButton();
        loadStarPortal(false);
    }
    window.addEventListener('load', function () {
        applyAdaptiveColors();
        initAdminButton();
        setTimeout(initAdminButton, 500);
        if (!loadedCfgFromTopic && getGlobalCfgTopicUrl()) {
            loadStarPortal(true);
        }
    });
})();
