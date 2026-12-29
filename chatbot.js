/**
 * Trợ lý AI – Không gian Tuổi trẻ số Hòa Vang (chatbot.js v2)
 * - Chạy miễn phí ngay trên trình duyệt (đọc trực tiếp data.js, không cần API key)
 * - Sẵn đầu cắm nâng cấp lên AI thật qua Supabase Edge Function (CONFIG.aiEndpoint)
 * - Giao diện phẳng, gọn, nhớ lịch sử trong phiên, tự né thanh điều hướng dưới đáy
 * - Thống kê sự kiện về Google Analytics (G-VZHXVRX7XZ)
 */
(function () {
    if (window.__HVCB_V2_LOADED__) return;
    window.__HVCB_V2_LOADED__ = true;

    const CONFIG = {
        botName: 'Trợ lý Tuổi trẻ số',
        botSub: 'Di tích · Hội nghị số · Phú Túc · NTLS · Lịch sử',
        // Để trống '' để chạy ngay miễn phí từ data.js.
        // Khi muốn bật AI thật qua Supabase Edge Function, dán URL function vào đây:
        // Ví dụ: 'https://<project-ref>.supabase.co/functions/v1/hv-chat'
        aiEndpoint: '',
        aiTimeoutMs: 12000,
        dataJsUrl: 'data.js',
        storageKey: 'hvcb_v2_history',
        maxHistory: 18,
        facebookUrl: 'https://www.facebook.com/profile.php?id=61577893046437',
        zaloOaUrl: 'https://zalo.me/927602871303709237',
        pages: {
            home: 'index.html',
            relics: 'di-tich.html',
            detail: 'detail.html',
            conference: 'hoi-nghi-so.html',
            phuTuc: 'du-lich-phu-tuc.html',
            ntls: 'so-hoa-liet-si.html',
            stories: 'cau-chuyen-lich-su.html'
        },
        // Dự phòng link VRTour 360° (ưu tiên trường vrTour trong data.js trước)
        vrTourFallback: {
            '2': 'https://vrtourhoavang.danang.gov.vn/vrtours/8/index.htm',
            '3': 'https://vrtourhoavang.danang.gov.vn/vrtours/14/index.htm',
            '5': 'https://vrtourhoavang.danang.gov.vn/vrtours/11/index.htm',
            '6': 'https://vrtourhoavang.danang.gov.vn/vrtours/9/index.htm',
            '7': 'https://vrtourhoavang.danang.gov.vn/vrtours/13/index.htm',
            '9': 'https://vrtourhoavang.danang.gov.vn/vrtours/10/index.htm'
        },
        quickPrompts: [
            'Di tích có VRTour 360°',
            'Hội nghị số',
            'Di tích cấp Quốc gia',
            'Du lịch Phú Túc',
            'Tra cứu NTLS 3D',
            'Câu chuyện lịch sử',
            'Cài app điện thoại',
            'Liên hệ Đoàn xã'
        ]
    };

    const SVG = {
        chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>',
        reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
        spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
        pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
    };

    const HAS_AI = Boolean(CONFIG.aiEndpoint && /^https:\/\//i.test(CONFIG.aiEndpoint.trim()));

    // =========================================================
    // TIỆN ÍCH CHUẨN HÓA & AN TOÀN
    // =========================================================
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeUrl(url) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^(https?:\/\/|images\/|detail\.html|di-tich\.html|hoi-nghi-so\.html|du-lich-phu-tuc\.html|so-hoa-liet-si\.html|cau-chuyen-lich-su\.html|index\.html|\.\/)/i.test(s)) {
            return s;
        }
        return '';
    }

    function normalizeVi(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function hasAny(normText, phrases) {
        const padded = ' ' + normText + ' ';
        for (let i = 0; i < phrases.length; i++) {
            const p = normalizeVi(phrases[i]);
            if (p && padded.indexOf(' ' + p + ' ') !== -1) return true;
        }
        return false;
    }

    function containsAnySub(normText, phrases) {
        for (let i = 0; i < phrases.length; i++) {
            const p = normalizeVi(phrases[i]);
            if (p && normText.indexOf(p) !== -1) return true;
        }
        return false;
    }

    function truncate(text, maxLen) {
        const s = String(text || '').replace(/\s+/g, ' ').trim();
        if (s.length <= maxLen) return s;
        return s.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
    }

    function track(eventName, params) {
        if (typeof gtag === 'function') {
            try { gtag('event', eventName, params || {}); } catch (e) {}
        }
    }

    function loadHistory() {
        try {
            const raw = sessionStorage.getItem(CONFIG.storageKey);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed.slice(-CONFIG.maxHistory) : [];
        } catch (e) {
            return [];
        }
    }

    function saveHistory(list) {
        try {
            sessionStorage.setItem(CONFIG.storageKey, JSON.stringify(list.slice(-CONFIG.maxHistory)));
        } catch (e) {}
    }

    // =========================================================
    // ĐỌC DỮ LIỆU TỪ data.js (TRÁNH NẠP TRÙNG const diTich)
    // =========================================================
    let dataLoadState = 'idle';
    let dataWaiters = [];

    function getGlobalRelics() {
        try {
            if (typeof diTich !== 'undefined' && Array.isArray(diTich)) return diTich;
        } catch (e) {}
        return null;
    }

    function ensureDataLoaded(cb) {
        const existing = getGlobalRelics();
        if (existing) {
            dataLoadState = 'ready';
            cb(existing);
            return;
        }
        if (dataLoadState === 'error') {
            cb([]);
            return;
        }
        dataWaiters.push(cb);
        if (dataLoadState === 'loading') return;

        dataLoadState = 'loading';
        const flush = (list) => {
            const listCbs = dataWaiters.slice();
            dataWaiters = [];
            listCbs.forEach((fn) => fn(list));
        };

        const scriptInDom = document.querySelector('script[src*="data.js"]');
        if (scriptInDom) {
            let tries = 0;
            const maxTries = document.readyState === 'complete' ? 8 : 20;
            const poll = setInterval(() => {
                tries++;
                const loaded = getGlobalRelics();
                if (loaded) {
                    clearInterval(poll);
                    dataLoadState = 'ready';
                    flush(loaded);
                } else if (tries >= maxTries) {
                    clearInterval(poll);
                    dataLoadState = 'error';
                    flush([]);
                }
            }, 150);
            scriptInDom.addEventListener('load', () => {
                clearInterval(poll);
                const loaded = getGlobalRelics();
                dataLoadState = loaded ? 'ready' : 'error';
                flush(loaded || []);
            }, { once: true });
            scriptInDom.addEventListener('error', () => {
                clearInterval(poll);
                dataLoadState = 'error';
                flush([]);
            }, { once: true });
            return;
        }

        const sc = document.createElement('script');
        sc.src = CONFIG.dataJsUrl;
        sc.async = true;
        sc.onload = () => {
            const loaded = getGlobalRelics();
            dataLoadState = loaded ? 'ready' : 'error';
            flush(loaded || []);
        };
        sc.onerror = () => {
            dataLoadState = 'error';
            flush([]);
        };
        document.head.appendChild(sc);
    }

    function getVrUrl(item) {
        if (!item) return '';
        return safeUrl(
            item.vrTour ||
            item.vrtour ||
            item.vr360 ||
            item.vr ||
            CONFIG.vrTourFallback[String(item.id)] ||
            ''
        );
    }

    function getDirectionsUrl(item) {
        const direct = safeUrl(item.googleMaps);
        if (direct) return direct;
        if (item.lat && item.lng) {
            return 'https://www.google.com/maps?q=' + encodeURIComponent(item.lat + ',' + item.lng);
        }
        return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((item.ten || '') + ' Hòa Vang Đà Nẵng');
    }

    function getYoutubeWatchUrl(url) {
        const m = String(url || '').match(/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        return m ? 'https://www.youtube.com/watch?v=' + m[1] : '';
    }

    function getRankInfo(item) {
        const s = normalizeVi((item.xepHang || '') + ' ' + (item.loai || ''));
        if (s.indexOf('quoc gia') !== -1) return { key: 'national', label: 'Cấp Quốc gia', cls: 'is-national' };
        if (s.indexOf('thanh pho') !== -1 || s.indexOf('cap tinh') !== -1) return { key: 'city', label: 'Cấp Thành phố', cls: 'is-city' };
        return { key: 'history', label: 'Địa chỉ đỏ', cls: 'is-history' };
    }

    // =========================================================
    // TÌM KIẾM DI TÍCH & HỎI ĐÁP CỤC BỘ
    // =========================================================
    function getCoreName(ten) {
        return normalizeVi(ten)
            .replace(/^(dinh lang|dinh|mieu|khu can cu|mo binh huong xu si|mo thong che|mo|truong tieu hoc|dia diem chien tich|bia chien tich|trung doi nu|ben suoi)\s+/g, '')
            .trim();
    }

    const GENERIC_TOKENS = new Set([
        'di', 'tich', 'lich', 'su', 'van', 'hoa', 'cach', 'mang', 'quoc', 'gia', 'thanh', 'pho',
        'cap', 'dia', 'chi', 'do', 'dinh', 'lang', 'mieu', 'mo', 'bia', 'chien', 'truong', 'khu',
        'ben', 'suoi', 'thon', 'xa', 'vang', 'da', 'nang', 'tp', 'dau', 'la', 'gi', 'cho', 'toi',
        'minh', 'xem', 'tim', 'biet', 'co', 'khong', 'duong', 'ban', 'video', 'clip', 'anh', 'tai',
        'lieu', 'vr', 'vrtour', 'tour', '360', 've', 'hoi', 'muon', 'nhung', 'cac', 'nay', 'va',
        'cua', 'nam', 'nao', 'bao', 'nhieu', 'hay', 'em', 'chao', 'voi', 'nha'
    ]);

    const VILLAGES = [
        'tuy loan dong', 'tuy loan', 'bo ban', 'hoa phong', 'phu tuc',
        'duong lam', 'cam toai trung', 'cam toai tay', 'cam toai', 'hoa phu'
    ];

    function searchRelics(normQuery, relics) {
        if (!relics || !relics.length) return { items: [], isVillageQuery: false };

        const queryTokens = normQuery.split(' ').filter((t) => t.length >= 2 && !GENERIC_TOKENS.has(t));
        const askedByVillage = hasAny(normQuery, ['o thon', 'tai thon', 'thon nao', 'khu vuc', 'gan', 'o dau co']);
        const matchedVillages = VILLAGES.filter((v) => containsAnySub(normQuery, [v]));
        const scored = [];

        relics.forEach((item) => {
            const nameNorm = normalizeVi(item.ten);
            const coreNorm = getCoreName(item.ten);
            const addrNorm = normalizeVi(item.diaChi);
            const descNorm = normalizeVi(item.moTa);
            const rankNorm = normalizeVi((item.xepHang || '') + ' ' + (item.loai || ''));
            let score = 0;

            if (containsAnySub(normQuery, [nameNorm])) score += 130;
            else if (coreNorm.length >= 4 && containsAnySub(normQuery, [coreNorm])) score += 95;

            // Mã số riêng (vd: "575")
            const nums = normQuery.match(/\b\d{3,4}\b/g);
            if (nums) {
                nums.forEach((n) => {
                    if (nameNorm.indexOf(n) !== -1 || descNorm.indexOf(n) !== -1) score += 90;
                });
            }

            // Khớp từ đặc trưng trong tên cốt lõi
            if (coreNorm) {
                const coreParts = coreNorm.split(' ').filter((w) => w.length >= 2 && !GENERIC_TOKENS.has(w));
                let hit = 0;
                coreParts.forEach((w) => {
                    if ((' ' + normQuery + ' ').indexOf(' ' + w + ' ') !== -1) hit++;
                });
                if (coreParts.length > 0 && hit === coreParts.length) score += 75;
                else if (hit >= 2) score += hit * 24;
            }

            // Khớp theo từ khóa đặc hiệu
            const aliasRules = [
                { k: ['ben suoi'], target: 'ben suoi', pts: 65 },
                { k: ['bo ban'], target: 'bo ban', pts: 60 },
                { k: ['ong ich', 'ich duong'], target: 'ong ich duong', pts: 65 },
                { k: ['can cu', 'huyen uy'], target: 'huyen uy', pts: 60 },
                { k: ['hong gam', 'trung doi nu', 'xuan mai'], target: 'hong gam', pts: 65 },
                { k: ['mac truong', 'truong thanh', 'binh huong'], target: 'mac truong thanh', pts: 65 },
                { k: ['le van hoan', 'thong che'], target: 'le van hoan', pts: 65 },
                { k: ['an phuoc', 'lam huu man', 'lam quang tu'], target: 'an phuoc', pts: 65 },
                { k: ['hoi vuc'], target: 'hoi vuc', pts: 65 },
                { k: ['duong lam'], target: 'duong lam', pts: 45 },
                { k: ['cam toai'], target: 'cam toai', pts: 38 },
                { k: ['tuy loan'], target: 'tuy loan', pts: 36 }
            ];
            aliasRules.forEach((rule) => {
                if (containsAnySub(normQuery, rule.k) && nameNorm.indexOf(rule.target) !== -1) {
                    score += rule.pts;
                }
            });

            // Phân biệt loại công trình (tránh nhầm "mở" thành "mộ")
            if (hasAny(normQuery, ['dinh lang', 'dinh']) && nameNorm.indexOf('dinh') !== -1) score += 18;
            if (hasAny(normQuery, ['mieu']) && nameNorm.indexOf('mieu') !== -1) score += 18;
            if (hasAny(normQuery, ['mo co', 'mo ong', 'ngoi mo', 'mo thong che', 'mo binh huong']) && nameNorm.indexOf('mo') !== -1) {
                score += 22;
            }

            // Lọc theo tên thôn trong địa chỉ
            matchedVillages.forEach((v) => {
                if (addrNorm.indexOf(v) !== -1) score += askedByVillage ? 45 : 18;
            });

            queryTokens.forEach((t) => {
                if (nameNorm.indexOf(t) !== -1) score += 14;
                else if (addrNorm.indexOf(t) !== -1) score += 8;
                else if (rankNorm.indexOf(t) !== -1) score += 4;
            });

            if (score >= 28) scored.push({ item, score });
        });

        scored.sort((a, b) => b.score - a.score);
        if (!scored.length) return { items: [], isVillageQuery: false };

        if (askedByVillage && matchedVillages.length) {
            return { items: scored.slice(0, 4).map((s) => s.item), isVillageQuery: true };
        }
        const top = scored[0].score;
        if (top >= 80 && (scored.length === 1 || top - scored[1].score >= 30)) {
            return { items: [scored[0].item], isVillageQuery: false };
        }
        return { items: scored.slice(0, 3).map((s) => s.item), isVillageQuery: false };
    }

    function buildRelicCard(item, mode) {
        const rank = getRankInfo(item);
        const detailUrl = CONFIG.pages.detail + '?id=' + encodeURIComponent(item.id);
        const mapUrl = getDirectionsUrl(item);
        const vrUrl = getVrUrl(item);
        const ytUrl = getYoutubeWatchUrl(item.video);
        const docUrl = safeUrl(item.taiLieu);

        const actions = [];
        if (mode === 'vr' && vrUrl) actions.push({ label: 'VRTour 360° ↗', url: vrUrl, ext: true, style: 'vr' });
        if (mode === 'map') actions.push({ label: 'Chỉ đường ↗', url: mapUrl, ext: true, style: 'primary' });
        if (mode === 'video' && ytUrl) actions.push({ label: 'Xem video ↗', url: ytUrl, ext: true, style: 'primary' });
        if (mode === 'doc' && docUrl) actions.push({ label: 'Tài liệu ↗', url: docUrl, ext: true, style: 'primary' });

        actions.push({ label: 'Chi tiết', url: detailUrl, ext: false, style: actions.length ? 'ghost' : 'primary' });
        if (mode !== 'map') actions.push({ label: 'Chỉ đường ↗', url: mapUrl, ext: true, style: 'ghost' });
        if (mode !== 'vr' && vrUrl) actions.push({ label: '360°', url: vrUrl, ext: true, style: 'vr' });
        if (mode !== 'video' && ytUrl) actions.push({ label: 'Video', url: ytUrl, ext: true, style: 'ghost' });
        if (mode !== 'doc' && docUrl) actions.push({ label: 'Tài liệu', url: docUrl, ext: true, style: 'ghost' });

        return {
            title: item.ten,
            meta: item.diaChi || 'xã Hòa Vang, TP. Đà Nẵng',
            img: safeUrl(item.hinhAnh),
            badge: rank.label,
            badgeCls: rank.cls,
            hasVr: Boolean(vrUrl),
            desc: truncate(item.moTa, 138),
            actions: actions.slice(0, 4)
        };
    }

    function buildLocalReply(rawQuery, relics) {
        const q = normalizeVi(rawQuery);
        if (!q) {
            return {
                text: 'Bạn gõ tên di tích hoặc chọn nhanh một chủ đề bên dưới nhé (vd: Bồ Bản, VRTour 360°, Hội nghị số, Phú Túc, NTLS).',
                suggestions: CONFIG.quickPrompts.slice(0, 5)
            };
        }

        // 1. Chào hỏi / cảm ơn
        if (hasAny(q, ['xin chao', 'chao', 'hello', 'hi', 'hey', 'alo']) && q.split(' ').length <= 5) {
            return {
                text: 'Chào bạn! Mình là trợ lý của Không gian Tuổi trẻ số Hòa Vang.\nMình hỗ trợ tra cứu 13 di tích, mở VRTour 360°, tìm tài liệu Hội nghị số, khám phá Phú Túc, NTLS 3D và kết nối Đoàn xã.',
                suggestions: CONFIG.quickPrompts.slice(0, 6)
            };
        }
        if (hasAny(q, ['cam on', 'thank', 'tam biet', 'bye', 'hay qua', 'tuyet voi']) && q.split(' ').length <= 6) {
            return {
                text: 'Rất vui được hỗ trợ bạn! Cần tra cứu thêm thông tin gì về Hòa Vang, bạn cứ bấm mở mình nhé.',
                suggestions: ['Di tích có VRTour 360°', 'Hội nghị số', 'Liên hệ Đoàn xã']
            };
        }

        // 2. Hội nghị số / tài liệu cuộc họp
        if (containsAnySub(q, ['hoi nghi', 'tai lieu hop', 'van kien', 'giay moi', 'slide hop', 'khong giay', 'bao cao hoi nghi', 'kho tai lieu', 'tai lieu drive', 'google drive'])) {
            return {
                text: 'Phân hệ Hội nghị số lưu trữ văn kiện, báo cáo, slide trình chiếu và kế hoạch cuộc họp trên Google Drive.\nBạn có thể lọc theo đơn vị, xem trước tài liệu ngay trên điện thoại hoặc tải về mà không cần in giấy.',
                buttons: [{ label: 'Mở Hội nghị số', url: CONFIG.pages.conference, ext: false, style: 'primary' }],
                suggestions: ['Di tích có VRTour 360°', 'Cài app điện thoại', 'Liên hệ Đoàn xã']
            };
        }

        // 3. Cài đặt ứng dụng ra màn hình chính (PWA)
        if (containsAnySub(q, ['cai app', 'tai app', 'cai dat ung dung', 'ung dung', 'man hinh chinh', 'them vao mh', 'pwa', 'icon'])) {
            return {
                text: 'Cách đưa web Tuổi trẻ HV ra màn hình chính như ứng dụng:\n• Android (Chrome): bấm nút “Cài app” ở trang chủ hoặc dấu ⋮ → “Cài đặt ứng dụng”.\n• iPhone / iPad (Safari): bấm nút Chia sẻ → “Thêm vào MH chính” → “Thêm”.\n• Đang mở trong Zalo/Facebook: chọn ⋮ → “Mở bằng trình duyệt” trước rồi mới cài.',
                buttons: [{ label: 'Về trang chủ cài app', url: CONFIG.pages.home, ext: false, style: 'primary' }],
                suggestions: ['Hội nghị số', 'Liên hệ Đoàn xã']
            };
        }

        // 4. Liên hệ Đoàn xã Hòa Vang
        if (containsAnySub(q, ['lien he', 'facebook', 'fanpage', 'zalo', 'sdt', 'so dien thoai', 'ho tro', 'gop y', 'nhan tin', 'lien lac', 'doan xa'])) {
            return {
                text: 'Bạn có thể kết nối trực tiếp với Đoàn TNCS Hồ Chí Minh xã Hòa Vang qua 2 kênh chính thức:',
                buttons: [
                    { label: 'Facebook Đoàn xã ↗', url: CONFIG.facebookUrl, ext: true, style: 'primary' },
                    { label: 'Zalo OA Tuổi trẻ HV ↗', url: CONFIG.zaloOaUrl, ext: true, style: 'vr' }
                ],
                suggestions: ['Hội nghị số', 'Du lịch Phú Túc', 'Bản đồ di tích']
            };
        }

        // 5. Số hóa Nghĩa trang Liệt sĩ 3D
        if (containsAnySub(q, ['ntls', 'nghia trang', 'liet si', 'vi tri mo', 'tra cuu mo', 'so do 3d', 'mo liet si', 'thap huong', 'tri an', 'chua biet ten', 'chua xac dinh', 'vo danh'])) {
            return {
                text: 'Phân hệ Số hóa Nghĩa trang Liệt sĩ 3D hỗ trợ xem sơ đồ và tra cứu thông tin, vị trí phần mộ tại NTLS Hòa Phú – Hòa Phong.\nVới những phần mộ chưa rõ danh tính, hệ thống ghi trân trọng: “Mộ liệt sĩ chưa xác định được thông tin” — Dẫu chưa biết tên, chiến công Người mãi bất diệt.',
                buttons: [
                    { label: 'Mở tra cứu NTLS 3D', url: CONFIG.pages.ntls, ext: false, style: 'primary' },
                    { label: 'Hỗ trợ qua Zalo OA ↗', url: CONFIG.zaloOaUrl, ext: true, style: 'ghost' }
                ],
                suggestions: ['Câu chuyện lịch sử', 'Di tích cấp Quốc gia', 'Liên hệ Đoàn xã']
            };
        }

        // 6. Ký ức & Câu chuyện lịch sử
        if (containsAnySub(q, ['cau chuyen', 'ky uc', 'thoi hoa lua', 'me viet nam', 'anh hung', 'tran danh', 'ke chuyen', 'nghe chuyen', 'audio', 'mp3', 'khang chien'])) {
            return {
                text: 'Chuyên mục Ký ức & Câu chuyện Lịch sử tổng hợp các bài viết và audio kể chuyện về gương anh hùng liệt sĩ, Mẹ Việt Nam Anh hùng và những trận đánh hào hùng trên quê hương Hòa Vang.',
                buttons: [
                    { label: 'Đọc & nghe ngay', url: CONFIG.pages.stories, ext: false, style: 'primary' },
                    { label: 'Tra cứu NTLS 3D', url: CONFIG.pages.ntls, ext: false, style: 'ghost' }
                ],
                suggestions: ['Bia Lê Thị Hồng Gấm', 'Trung đoàn pháo binh 575', 'Khu căn cứ Huyện ủy']
            };
        }

        // 7. Gợi ý lịch trình tham quan
        if (containsAnySub(q, ['lich trinh', 'di dau', 'nen di', '1 ngay', 'cuoi tuan', 'goi y'])) {
            return {
                text: 'Gợi ý tuyến tham quan 1 ngày tại xã Hòa Vang:\n• Buổi sáng (di sản & địa chỉ đỏ): Đình làng Túy Loan → Đình làng Bồ Bản → Miếu Ông Ích Đường → Đình Cẩm Toại & Trường Tiểu học An Phước.\n• Buổi chiều (văn hóa & sinh thái): Thôn Phú Túc (Nhà Gươl, văn hóa Cơ Tu) và Khu Căn cứ Huyện ủy Hòa Vang.',
                buttons: [
                    { label: 'Bản đồ di tích', url: CONFIG.pages.relics, ext: false, style: 'primary' },
                    { label: 'Du lịch Phú Túc', url: CONFIG.pages.phuTuc, ext: false, style: 'vr' }
                ],
                suggestions: ['Đình làng Túy Loan', 'Đình làng Bồ Bản', 'Di tích có VRTour 360°']
            };
        }

        // 8. Chế độ tìm kiếm theo di tích / VRTour / video / chỉ đường / tài liệu
        const hasPhuTucTheme = containsAnySub(q, ['nha guol', 'guol', 'tung tung', 'za za', 'co tu', 'du lich', 'sinh thai', 'am thuc', 'lang nghe', '11 kdl', '11 diem', 'van hoa phu tuc']);
        const mode = hasAny(q, ['vr', 'vr360', '360', 'vrtour', 'thuc te ao', 'tham quan ao']) ? 'vr'
            : containsAnySub(q, ['chi duong', 'vi tri', 'o dau', 'dia chi', 'google map', 'ban do']) ? 'map'
            : containsAnySub(q, ['video', 'clip', 'youtube']) ? 'video'
            : containsAnySub(q, ['tai lieu', 'thuyet minh', 'ho so']) ? 'doc'
            : '';

        const isPurePhuTuc = (q === 'phu tuc' || q === 'thon phu tuc' || q === 'van hoa phu tuc');
        if (hasPhuTucTheme || isPurePhuTuc) {
            const extraCards = [];
            if (isPurePhuTuc && relics && relics.length) {
                const canCu = relics.find((x) => String(x.id) === '4');
                if (canCu) extraCards.push(buildRelicCard(canCu, mode));
            }
            return {
                text: 'Phân hệ Văn hóa & Du lịch Phú Túc giới thiệu Nhà Gươl, điệu múa Tung Tung Za Za, làng nghề truyền thống, ẩm thực Cơ Tu và 11 điểm du lịch sinh thái tại địa phương.',
                cards: extraCards,
                buttons: [
                    { label: 'Khám phá Phú Túc', url: CONFIG.pages.phuTuc, ext: false, style: 'primary' },
                    { label: 'Xem bản đồ di tích', url: CONFIG.pages.relics, ext: false, style: 'ghost' }
                ],
                suggestions: ['Khu căn cứ Huyện ủy', 'Gợi ý lịch trình 1 ngày', 'Liên hệ Đoàn xã']
            };
        }

        // Tìm di tích trong data.js
        const found = searchRelics(q, relics);
        if (found.items.length > 0) {
            let lead = '';
            if (found.items.length === 1) {
                const r = found.items[0];
                if (mode === 'vr') {
                    lead = getVrUrl(r)
                        ? r.ten + ' đã có VRTour 360° — bấm nút 360° bên dưới để tham quan ngay:'
                        : 'Hiện ' + r.ten + ' chưa có link VRTour 360°. Bạn xem chi tiết và chỉ đường tại đây:';
                } else if (mode === 'map') {
                    lead = 'Địa chỉ và đường dẫn chỉ đường tới ' + r.ten + ':';
                } else if (mode === 'video') {
                    lead = getYoutubeWatchUrl(r.video)
                        ? 'Video giới thiệu ' + r.ten + ' sẵn sàng bên dưới:'
                        : 'Hiện chưa có video riêng cho ' + r.ten + '. Bạn xem thông tin chi tiết tại đây:';
                } else {
                    lead = 'Thông tin nhanh về ' + r.ten + ':';
                }
            } else {
                lead = found.isVillageQuery
                    ? 'Các di tích mình tìm thấy ở khu vực bạn hỏi (' + found.items.length + '):'
                    : 'Mình tìm thấy ' + found.items.length + ' di tích khớp từ khóa:';
            }
            return {
                text: lead,
                cards: found.items.map((r) => buildRelicCard(r, mode)),
                suggestions: ['Di tích có VRTour 360°', 'Bản đồ di tích', 'Du lịch Phú Túc']
            };
        }

        // 9. Danh sách VRTour 360°
        if (mode === 'vr') {
            const vrList = (relics || []).filter((x) => Boolean(getVrUrl(x)));
            if (vrList.length) {
                return {
                    text: 'Hiện có ' + vrList.length + ' di tích đã tích hợp VRTour 360°:\n' + vrList.map((r) => '• ' + r.ten).join('\n'),
                    buttons: vrList.slice(0, 6).map((r) => ({
                        label: r.ten + ' (360°)',
                        url: getVrUrl(r),
                        ext: true,
                        style: 'vr'
                    })).concat([{ label: 'Mở bản đồ di tích', url: CONFIG.pages.relics, ext: false, style: 'ghost' }]),
                    suggestions: ['Di tích cấp Quốc gia', 'Di tích cấp Thành phố']
                };
            }
        }

        // 10. Lọc theo xếp hạng
        if (containsAnySub(q, ['quoc gia'])) {
            const list = (relics || []).filter((x) => getRankInfo(x).key === 'national');
            if (list.length) {
                return {
                    text: 'Hiện có ' + list.length + ' di tích cấp Quốc gia:\n' + list.map((r) => '• ' + r.ten).join('\n'),
                    buttons: list.map((r) => ({ label: r.ten, url: CONFIG.pages.detail + '?id=' + encodeURIComponent(r.id), ext: false, style: 'ghost' })),
                    suggestions: ['Di tích cấp Thành phố', 'Di tích có VRTour 360°']
                };
            }
        }
        if (containsAnySub(q, ['thanh pho', 'cap tinh'])) {
            const list = (relics || []).filter((x) => getRankInfo(x).key === 'city');
            if (list.length) {
                return {
                    text: 'Hiện có ' + list.length + ' di tích cấp Thành phố:\n' + list.map((r) => '• ' + r.ten).join('\n'),
                    buttons: list.map((r) => ({ label: r.ten, url: CONFIG.pages.detail + '?id=' + encodeURIComponent(r.id), ext: false, style: 'ghost' })),
                    suggestions: ['Di tích cấp Quốc gia', 'Di tích có VRTour 360°']
                };
            }
        }
        if (containsAnySub(q, ['dia chi do'])) {
            const list = (relics || []).filter((x) => getRankInfo(x).key === 'history');
            if (list.length) {
                return {
                    text: 'Hiện có ' + list.length + ' địa chỉ đỏ / di tích lịch sử – cách mạng:\n' + list.map((r) => '• ' + r.ten).join('\n'),
                    buttons: list.map((r) => ({ label: r.ten, url: CONFIG.pages.detail + '?id=' + encodeURIComponent(r.id), ext: false, style: 'ghost' })),
                    suggestions: ['Câu chuyện lịch sử', 'Tra cứu NTLS 3D']
                };
            }
        }

        // 11. Tổng quan bản đồ di tích
        if (containsAnySub(q, ['di tich', 'ban do', 'danh sach', 'bao nhieu', 'may diem', 'may di tich'])) {
            if (relics && relics.length) {
                const nNat = relics.filter((x) => getRankInfo(x).key === 'national').length;
                const nCity = relics.filter((x) => getRankInfo(x).key === 'city').length;
                const nRed = relics.filter((x) => getRankInfo(x).key === 'history').length;
                const nVr = relics.filter((x) => Boolean(getVrUrl(x))).length;
                return {
                    text: 'Bản đồ số xã Hòa Vang đang có ' + relics.length + ' di tích:\n• ' + nNat + ' di tích cấp Quốc gia\n• ' + nCity + ' di tích cấp Thành phố\n• ' + nRed + ' địa chỉ đỏ / di tích lịch sử\n• ' + nVr + ' điểm đã có VRTour 360°',
                    buttons: [{ label: 'Mở Bản đồ di tích', url: CONFIG.pages.relics, ext: false, style: 'primary' }],
                    suggestions: ['Di tích có VRTour 360°', 'Di tích cấp Quốc gia', 'Hội nghị số']
                };
            }
            return {
                text: 'Chưa nạp được danh sách chi tiết từ data.js. Bạn bấm vào đây để mở trực tiếp Bản đồ số Di tích nhé:',
                buttons: [{ label: 'Mở Bản đồ di tích', url: CONFIG.pages.relics, ext: false, style: 'primary' }]
            };
        }

        // 12. Trợ giúp chung
        if (containsAnySub(q, ['huong dan', 'giup', 'lam duoc gi', 'chuc nang', 'menu'])) {
            return {
                text: 'Bạn có thể hỏi nhanh:\n• Tên từng di tích (thông tin, chỉ đường, VRTour 360°, video, tài liệu)\n• Hội nghị số & tài liệu cuộc họp trên Drive\n• Văn hóa & Du lịch Phú Túc\n• Tra cứu Nghĩa trang liệt sĩ 3D\n• Ký ức & Câu chuyện lịch sử\n• Cài app điện thoại & liên hệ Đoàn xã',
                suggestions: CONFIG.quickPrompts.slice(0, 6)
            };
        }

        // 13. Ngoài phạm vi cục bộ
        return {
            text: 'Mình chưa tìm thấy thông tin khớp trong dữ liệu hiện có trên tuoitresohoavang.com. Bạn thử gõ ngắn gọn hơn (vd: “Bồ Bản”, “Ông Ích Đường”, “Hội nghị số”, “Phú Túc”, “NTLS”), hoặc nhắn trực tiếp Đoàn xã để được giải đáp nhé!',
            buttons: [
                { label: 'Nhắn Zalo OA ↗', url: CONFIG.zaloOaUrl, ext: true, style: 'vr' },
                { label: 'Facebook Đoàn xã ↗', url: CONFIG.facebookUrl, ext: true, style: 'ghost' }
            ],
            suggestions: ['Di tích có VRTour 360°', 'Hội nghị số', 'Du lịch Phú Túc', 'Tra cứu NTLS 3D']
        };
    }

    // =========================================================
    // GỌI AI THẬT QUA BACKEND TRUNG GIAN (NẾU BẬT aiEndpoint)
    // =========================================================
    async function callAiEndpoint(userText, history, relics) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), CONFIG.aiTimeoutMs);
        try {
            const compactHistory = history
                .filter((h) => h && h.text)
                .slice(-6)
                .map((h) => ({ role: h.role === 'user' ? 'user' : 'assistant', text: String(h.text).slice(0, 400) }));

            const compactRelics = (relics || []).map((r) => ({
                id: r.id,
                ten: r.ten,
                xepHang: r.xepHang || r.loai,
                diaChi: r.diaChi,
                vrTour: getVrUrl(r) ? 'có' : 'chưa',
                moTa: truncate(r.moTa, 240)
            }));

            const res = await fetch(CONFIG.aiEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userText,
                    history: compactHistory,
                    relics: compactRelics
                }),
                signal: controller.signal
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            const answer = data && (data.reply || data.answer || data.text);
            if (!answer || !String(answer).trim()) throw new Error('Empty AI reply');

            const found = searchRelics(normalizeVi(userText), relics);
            const cards = found.items.length === 1 ? [buildRelicCard(found.items[0], '')] : [];
            return {
                text: String(answer).trim(),
                cards: cards,
                isAi: true,
                suggestions: ['Di tích có VRTour 360°', 'Hội nghị số', 'Liên hệ Đoàn xã']
            };
        } finally {
            clearTimeout(timer);
        }
    }

    // =========================================================
    // GIAO DIỆN PHẲNG, SẠCH CHỮ
    // =========================================================
    function injectStyles() {
        if (document.getElementById('hvcb-styles-v2')) return;
        const css = `
            :root { --hvcb-bottom: calc(80px + env(safe-area-inset-bottom)); }
            .hvcb-root, .hvcb-root * {
                box-sizing: border-box;
                font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
            }
            .hvcb-launcher {
                position: fixed;
                right: 16px;
                bottom: var(--hvcb-bottom);
                z-index: 70;
                height: 48px;
                min-width: 48px;
                padding: 0 15px;
                border-radius: 999px;
                border: 1px solid rgba(255, 255, 255, 0.85);
                background: #0066CC;
                color: #FFFFFF;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 7px;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(0, 76, 153, 0.24);
                transition: transform 0.16s ease, background 0.18s ease, box-shadow 0.18s ease;
                -webkit-tap-highlight-color: transparent;
            }
            .hvcb-launcher:hover { background: #004C99; transform: translateY(-1px); box-shadow: 0 6px 18px rgba(0, 76, 153, 0.3); }
            .hvcb-launcher:active { transform: scale(0.96); }
            .hvcb-launcher svg { width: 20px; height: 20px; flex-shrink: 0; }
            .hvcb-launcher-label { font-size: 0.82rem; font-weight: 700; white-space: nowrap; }
            .hvcb-launcher.is-open { width: 48px; padding: 0; background: #0F172A; }
            .hvcb-launcher.is-open .hvcb-launcher-label { display: none; }

            .hvcb-panel {
                position: fixed;
                right: 16px;
                bottom: calc(var(--hvcb-bottom) + 58px);
                z-index: 75;
                width: min(382px, calc(100vw - 24px));
                height: min(540px, calc(100vh - var(--hvcb-bottom) - 80px));
                height: min(540px, calc(100dvh - var(--hvcb-bottom) - 80px));
                min-height: 290px;
                background: #FFFFFF;
                border: 1px solid #DBEAFE;
                border-radius: 18px;
                box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                opacity: 0;
                transform: translateY(12px) scale(0.98);
                pointer-events: none;
                transition: opacity 0.18s ease, transform 0.18s ease;
            }
            .hvcb-panel.is-open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }

            .hvcb-header {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px 14px;
                background: #FFFFFF;
                border-bottom: 1px solid #E2E8F0;
                flex-shrink: 0;
            }
            .hvcb-avatar {
                width: 34px;
                height: 34px;
                border-radius: 10px;
                background: #EBF5FF;
                color: #0066CC;
                border: 1px solid #BFDBFE;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .hvcb-avatar svg { width: 18px; height: 18px; }
            .hvcb-head-text { flex: 1; min-width: 0; line-height: 1.25; }
            .hvcb-head-row { display: flex; align-items: center; gap: 6px; }
            .hvcb-head-title { font-size: 0.9rem; font-weight: 800; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .hvcb-mode-pill {
                font-size: 0.62rem;
                font-weight: 700;
                padding: 1px 6px;
                border-radius: 999px;
                background: #DCFCE7;
                color: #166534;
                flex-shrink: 0;
            }
            .hvcb-mode-pill.is-ai { background: #EBF5FF; color: #004C99; }
            .hvcb-head-sub { font-size: 0.7rem; color: #64748B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
            .hvcb-icon-btn {
                width: 30px;
                height: 30px;
                border-radius: 8px;
                border: 1px solid #E2E8F0;
                background: #F8FAFC;
                color: #475569;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                flex-shrink: 0;
                transition: background 0.15s, color 0.15s;
            }
            .hvcb-icon-btn:hover { background: #EBF5FF; color: #0066CC; border-color: #BFDBFE; }
            .hvcb-icon-btn svg { width: 15px; height: 15px; }

            .hvcb-messages {
                flex: 1;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                padding: 14px 12px 10px;
                background: #F8FAFC;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .hvcb-msg { display: flex; flex-direction: column; max-width: 92%; }
            .hvcb-msg.is-bot { align-self: flex-start; }
            .hvcb-msg.is-user { align-self: flex-end; }
            .hvcb-bubble {
                padding: 9px 12px;
                border-radius: 14px;
                font-size: 0.84rem;
                line-height: 1.52;
                white-space: pre-line;
                word-wrap: break-word;
            }
            .hvcb-msg.is-bot .hvcb-bubble {
                background: #FFFFFF;
                color: #0F172A;
                border: 1px solid #E2E8F0;
                border-top-left-radius: 4px;
            }
            .hvcb-msg.is-user .hvcb-bubble {
                background: #0066CC;
                color: #FFFFFF;
                border-top-right-radius: 4px;
            }

            .hvcb-typing {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 10px 14px;
                background: #FFFFFF;
                border: 1px solid #E2E8F0;
                border-radius: 14px;
                border-top-left-radius: 4px;
            }
            .hvcb-typing span {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #64748B;
                animation: hvcbBounce 1.1s infinite ease-in-out both;
            }
            .hvcb-typing span:nth-child(2) { animation-delay: 0.16s; }
            .hvcb-typing span:nth-child(3) { animation-delay: 0.32s; }
            @keyframes hvcbBounce {
                0%, 80%, 100% { transform: scale(0.65); opacity: 0.45; }
                40% { transform: scale(1); opacity: 1; }
            }

            .hvcb-card {
                margin-top: 7px;
                padding: 10px;
                border-radius: 12px;
                background: #FFFFFF;
                border: 1px solid #DBEAFE;
            }
            .hvcb-card-top { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 6px; }
            .hvcb-card-thumb {
                width: 64px;
                height: 48px;
                border-radius: 8px;
                object-fit: cover;
                flex-shrink: 0;
                background: #EBF5FF;
            }
            .hvcb-card-info { flex: 1; min-width: 0; }
            .hvcb-card-badges { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px; }
            .hvcb-badge {
                display: inline-block;
                padding: 1px 7px;
                border-radius: 999px;
                font-size: 0.65rem;
                font-weight: 700;
            }
            .hvcb-badge.is-national { background: #FEF3C7; color: #92400E; }
            .hvcb-badge.is-city { background: #EBF5FF; color: #004C99; }
            .hvcb-badge.is-history { background: #FEE2E2; color: #991B1B; }
            .hvcb-badge.is-vr { background: #ECFEFF; color: #0E7490; }
            .hvcb-card-title { font-size: 0.86rem; font-weight: 800; color: #0F172A; line-height: 1.3; }
            .hvcb-card-meta {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 0.71rem;
                color: #64748B;
                margin-top: 2px;
                line-height: 1.3;
            }
            .hvcb-card-meta svg { width: 12px; height: 12px; flex-shrink: 0; color: #0066CC; }
            .hvcb-card-desc { font-size: 0.76rem; color: #334155; line-height: 1.44; margin-bottom: 7px; }

            .hvcb-actions { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
            .hvcb-act {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 6px 10px;
                border-radius: 8px;
                font-size: 0.72rem;
                font-weight: 700;
                text-decoration: none;
                border: 1px solid #CBD5E1;
                transition: background 0.14s, border-color 0.14s;
                white-space: nowrap;
            }
            .hvcb-act.is-primary { background: #0066CC; border-color: #0066CC; color: #FFFFFF; }
            .hvcb-act.is-primary:hover { background: #004C99; }
            .hvcb-act.is-vr { background: #0F766E; border-color: #0F766E; color: #FFFFFF; }
            .hvcb-act.is-vr:hover { background: #115E59; }
            .hvcb-act.is-ghost { background: #FFFFFF; color: #1E293B; }
            .hvcb-act.is-ghost:hover { background: #EBF5FF; border-color: #93C5FD; color: #004C99; }

            .hvcb-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px; }
            .hvcb-chip {
                border: 1px solid #DBEAFE;
                background: #FFFFFF;
                color: #004C99;
                padding: 5px 10px;
                border-radius: 999px;
                font-size: 0.72rem;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.14s, border-color 0.14s;
            }
            .hvcb-chip:hover { background: #EBF5FF; border-color: #93C5FD; }

            .hvcb-form {
                display: flex;
                align-items: center;
                gap: 7px;
                padding: 9px 10px;
                border-top: 1px solid #E2E8F0;
                background: #FFFFFF;
                flex-shrink: 0;
            }
            .hvcb-input {
                flex: 1;
                min-width: 0;
                height: 38px;
                padding: 0 13px;
                border-radius: 10px;
                border: 1px solid #CBD5E1;
                background: #F8FAFC;
                color: #0F172A;
                font-size: 0.85rem;
                outline: none;
            }
            .hvcb-input:focus { border-color: #0066CC; background: #FFFFFF; }
            .hvcb-input:disabled { opacity: 0.65; }
            .hvcb-send {
                width: 38px;
                height: 38px;
                border-radius: 10px;
                border: none;
                background: #0066CC;
                color: #FFFFFF;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                flex-shrink: 0;
                transition: background 0.14s;
            }
            .hvcb-send:hover { background: #004C99; }
            .hvcb-send:disabled { background: #94A3B8; cursor: not-allowed; }
            .hvcb-send svg { width: 17px; height: 17px; }

            @media (max-width: 600px) {
                .hvcb-launcher { width: 48px; height: 48px; min-width: 48px; padding: 0; right: 12px; }
                .hvcb-launcher-label { display: none; }
                .hvcb-panel { right: 10px; width: calc(100vw - 20px); bottom: calc(var(--hvcb-bottom) + 56px); }
            }
        `;
        const styleEl = document.createElement('style');
        styleEl.id = 'hvcb-styles-v2';
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
    }

    function updateBottomOffset() {
        let bottomOffset = 20;
        const candidates = document.querySelectorAll('.bottom-nav, .mobile-sticky-bar, nav, footer');
        for (let i = 0; i < candidates.length; i++) {
            const el = candidates[i];
            if (el.hidden || el.closest('.hvcb-root')) continue;
            const cs = window.getComputedStyle(el);
            if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.height >= 40 && rect.height <= 130 && rect.width >= window.innerWidth * 0.55 && rect.bottom >= window.innerHeight - 12) {
                const needed = Math.ceil(window.innerHeight - rect.top) + 12;
                if (needed > bottomOffset) bottomOffset = needed;
            }
        }
        document.documentElement.style.setProperty('--hvcb-bottom', bottomOffset + 'px');
    }

    function initChatbot() {
        injectStyles();

        const root = document.createElement('div');
        root.className = 'hvcb-root';
        root.innerHTML = `
            <section class="hvcb-panel" id="hvcbPanel" role="dialog" aria-modal="false" aria-label="${escapeHtml(CONFIG.botName)}">
                <header class="hvcb-header">
                    <span class="hvcb-avatar" aria-hidden="true">${SVG.spark}</span>
                    <div class="hvcb-head-text">
                        <div class="hvcb-head-row">
                            <span class="hvcb-head-title">${escapeHtml(CONFIG.botName)}</span>
                            <span class="hvcb-mode-pill${HAS_AI ? ' is-ai' : ''}">${HAS_AI ? 'AI' : 'Nhanh'}</span>
                        </div>
                        <div class="hvcb-head-sub">${escapeHtml(CONFIG.botSub)}</div>
                    </div>
                    <button type="button" class="hvcb-icon-btn" id="hvcbReset" title="Làm mới hội thoại" aria-label="Làm mới hội thoại">${SVG.reset}</button>
                    <button type="button" class="hvcb-icon-btn" id="hvcbClose" title="Đóng" aria-label="Đóng hộp chat">${SVG.close}</button>
                </header>
                <div class="hvcb-messages" id="hvcbMessages" aria-live="polite"></div>
                <form class="hvcb-form" id="hvcbForm" autocomplete="off">
                    <input type="text" class="hvcb-input" id="hvcbInput" maxlength="400" placeholder="Hỏi về di tích, hội nghị số, Phú Túc…" aria-label="Nhập câu hỏi">
                    <button type="submit" class="hvcb-send" id="hvcbSend" aria-label="Gửi câu hỏi">${SVG.send}</button>
                </form>
            </section>
            <button type="button" class="hvcb-launcher" id="hvcbLauncher" aria-expanded="false" aria-controls="hvcbPanel" aria-label="Mở trợ lý hỏi đáp">
                <span id="hvcbLauncherIcon">${SVG.chat}</span>
                <span class="hvcb-launcher-label">Hỏi đáp</span>
            </button>
        `;
        document.body.appendChild(root);

        const panel = document.getElementById('hvcbPanel');
        const launcher = document.getElementById('hvcbLauncher');
        const launcherIcon = document.getElementById('hvcbLauncherIcon');
        const closeBtn = document.getElementById('hvcbClose');
        const resetBtn = document.getElementById('hvcbReset');
        const messagesEl = document.getElementById('hvcbMessages');
        const form = document.getElementById('hvcbForm');
        const input = document.getElementById('hvcbInput');
        const sendBtn = document.getElementById('hvcbSend');

        let isOpen = false;
        let isBusy = false;
        let history = loadHistory();

        function scrollBottom() {
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function renderActionsHtml(actions) {
            if (!actions || !actions.length) return '';
            return '<div class="hvcb-actions">' + actions.map((a) => {
                const href = safeUrl(a.url) || '#';
                const target = a.ext ? ' target="_blank" rel="noopener noreferrer"' : '';
                const cls = a.style === 'vr' ? 'is-vr' : (a.style === 'primary' ? 'is-primary' : 'is-ghost');
                return `<a class="hvcb-act ${cls}" href="${escapeHtml(href)}"${target} data-hvcb-link="1">${escapeHtml(a.label)}</a>`;
            }).join('') + '</div>';
        }

        function renderUserBubble(text) {
            const wrap = document.createElement('div');
            wrap.className = 'hvcb-msg is-user';
            wrap.innerHTML = `<div class="hvcb-bubble">${escapeHtml(text)}</div>`;
            messagesEl.appendChild(wrap);
        }

        function renderBotBubble(reply) {
            const wrap = document.createElement('div');
            wrap.className = 'hvcb-msg is-bot';
            let html = `<div class="hvcb-bubble">${escapeHtml(reply.text || '')}</div>`;

            if (reply.cards && reply.cards.length) {
                reply.cards.forEach((c) => {
                    const thumb = c.img
                        ? `<img class="hvcb-card-thumb" src="${escapeHtml(c.img)}" alt="" loading="lazy" data-hvcb-img="1">`
                        : '';
                    html += `
                        <div class="hvcb-card">
                            <div class="hvcb-card-top">
                                ${thumb}
                                <div class="hvcb-card-info">
                                    <div class="hvcb-card-badges">
                                        <span class="hvcb-badge ${escapeHtml(c.badgeCls)}">${escapeHtml(c.badge)}</span>
                                        ${c.hasVr ? '<span class="hvcb-badge is-vr">360°</span>' : ''}
                                    </div>
                                    <div class="hvcb-card-title">${escapeHtml(c.title)}</div>
                                    <div class="hvcb-card-meta">${SVG.pin}<span>${escapeHtml(c.meta)}</span></div>
                                </div>
                            </div>
                            ${c.desc ? `<div class="hvcb-card-desc">${escapeHtml(c.desc)}</div>` : ''}
                            ${renderActionsHtml(c.actions)}
                        </div>
                    `;
                });
            }

            if (reply.buttons && reply.buttons.length) {
                html += renderActionsHtml(reply.buttons);
            }

            if (reply.suggestions && reply.suggestions.length) {
                html += '<div class="hvcb-chips">' + reply.suggestions.map((s) =>
                    `<button type="button" class="hvcb-chip" data-hvcb-q="${escapeHtml(s)}">${escapeHtml(s)}</button>`
                ).join('') + '</div>';
            }

            wrap.innerHTML = html;
            wrap.querySelectorAll('img[data-hvcb-img]').forEach((img) => {
                img.addEventListener('error', () => { img.remove(); }, { once: true });
            });
            messagesEl.appendChild(wrap);
            return wrap;
        }

        function showWelcome() {
            history = [];
            saveHistory(history);
            messagesEl.innerHTML = '';
            renderBotBubble({
                text: 'Xin chào! Mình là trợ lý Không gian Tuổi trẻ số Hòa Vang.\nGõ tên di tích (vd: Bồ Bản, Túy Loan, 575…) hoặc chọn nhanh chủ đề bên dưới:',
                suggestions: CONFIG.quickPrompts
            });
        }

        function restoreView() {
            if (!history.length) {
                showWelcome();
                return;
            }
            messagesEl.innerHTML = '';
            history.forEach((entry) => {
                if (entry.role === 'user') renderUserBubble(entry.text);
                else if (entry.reply) renderBotBubble(entry.reply);
            });
            scrollBottom();
        }

        function showTyping() {
            const node = document.createElement('div');
            node.className = 'hvcb-msg is-bot';
            node.id = 'hvcbTyping';
            node.innerHTML = '<div class="hvcb-typing" aria-label="Đang trả lời"><span></span><span></span><span></span></div>';
            messagesEl.appendChild(node);
            scrollBottom();
            return node;
        }

        function setBusy(state) {
            isBusy = state;
            input.disabled = state;
            sendBtn.disabled = state;
        }

        function handleQuery(rawText) {
            const text = String(rawText || '').trim();
            if (!text || isBusy) return;

            renderUserBubble(text);
            history.push({ role: 'user', text });
            saveHistory(history);
            scrollBottom();
            track('chatbot_ask', { query_text: truncate(text, 60), mode: HAS_AI ? 'ai' : 'local' });

            const typingNode = showTyping();
            setBusy(true);

            ensureDataLoaded(async (relics) => {
                let reply = null;
                if (HAS_AI) {
                    try {
                        reply = await callAiEndpoint(text, history.slice(0, -1), relics);
                    } catch (err) {
                        reply = buildLocalReply(text, relics);
                    }
                } else {
                    await new Promise((r) => setTimeout(r, 180));
                    reply = buildLocalReply(text, relics);
                }

                if (typingNode && typingNode.parentNode) typingNode.remove();
                const el = renderBotBubble(reply);
                history.push({ role: 'bot', text: reply.text, reply });
                saveHistory(history);
                setBusy(false);

                if (el.offsetHeight > messagesEl.clientHeight * 0.7) {
                    messagesEl.scrollTop = Math.max(0, el.offsetTop - 10);
                } else {
                    scrollBottom();
                }
            });
        }

        function setOpen(nextOpen) {
            isOpen = nextOpen;
            updateBottomOffset();
            panel.classList.toggle('is-open', isOpen);
            launcher.classList.toggle('is-open', isOpen);
            launcher.setAttribute('aria-expanded', String(isOpen));
            launcher.setAttribute('aria-label', isOpen ? 'Đóng trợ lý hỏi đáp' : 'Mở trợ lý hỏi đáp');
            launcherIcon.innerHTML = isOpen ? SVG.close : SVG.chat;

            if (isOpen) {
                ensureDataLoaded(() => {});
                scrollBottom();
                track('chatbot_open');
                if (window.innerWidth >= 720) {
                    setTimeout(() => input.focus(), 100);
                }
            }
        }

        launcher.addEventListener('click', () => setOpen(!isOpen));
        closeBtn.addEventListener('click', () => setOpen(false));
        resetBtn.addEventListener('click', () => {
            if (!isBusy) showWelcome();
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = input.value;
            input.value = '';
            handleQuery(val);
        });

        messagesEl.addEventListener('click', (e) => {
            const chip = e.target.closest('[data-hvcb-q]');
            if (chip) {
                handleQuery(chip.getAttribute('data-hvcb-q'));
                return;
            }
            const link = e.target.closest('[data-hvcb-link]');
            if (link) {
                track('chatbot_click_link', { label: truncate(link.textContent, 40) });
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) setOpen(false);
        });

        window.addEventListener('resize', updateBottomOffset);
        window.addEventListener('orientationchange', () => setTimeout(updateBottomOffset, 120));
        window.addEventListener('load', updateBottomOffset);

        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', () => {
                if (!isOpen) return;
                const vh = window.visualViewport.height;
                panel.style.maxHeight = Math.max(240, vh - 120) + 'px';
                scrollBottom();
            });
        }

        restoreView();
        updateBottomOffset();
        setTimeout(updateBottomOffset, 300);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
