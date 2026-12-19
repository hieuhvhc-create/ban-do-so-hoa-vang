<!DOCTYPE html>
<html lang="vi">
<head>
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-VZHXVRX7XZ"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-VZHXVRX7XZ');
    </script>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>Chi tiết Di tích – Không gian Tuổi trẻ số Hòa Vang</title>

    <!-- Open Graph mặc định cho chia sẻ Facebook / Zalo -->
    <meta property="og:title" content="Di tích Lịch sử – Văn hóa xã Hòa Vang" />
    <meta property="og:description" content="Khám phá chi tiết lịch sử, kiến trúc, vị trí bản đồ và video giới thiệu các di tích trên địa bàn xã Hòa Vang. Công trình của Đoàn TNCS Hồ Chí Minh xã Hòa Vang." />
    <meta property="og:image" content="https://tuoitresohoavang.com/images/bia-di-tich.jpg" />
    <meta property="og:url" content="https://tuoitresohoavang.com/di-tich.html" />
    <meta property="og:type" content="article" />

    <!-- Font tiếng Việt hiện đại -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    <style>
        :root {
            --primary: #0066CC;
            --primary-dark: #004C99;
            --primary-light: #EBF5FF;
            --primary-border: #BFDBFE;
            --amber-bg: #FEF3C7;
            --amber-text: #92400E;
            --amber-border: #FCD34D;
            --red-bg: #FEE2E2;
            --red-text: #991B1B;
            --red-border: #FCA5A5;
            --bg: #EEF4FB;
            --surface: #FFFFFF;
            --text: #0F172A;
            --text-body: #334155;
            --muted: #64748B;
            --border: #E2E8F0;
            --bottom-bar-h: 68px;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
            font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
            background: var(--bg);
            color: var(--text);
            -webkit-font-smoothing: antialiased;
            line-height: 1.5;
        }

        /* KHUNG CHÍNH (TRÀN VIỀN TRÊN ĐIỆN THOẠI, GỌN GIỮA TRÊN MÁY TÍNH) */
        .page-shell {
            width: 100%;
            max-width: 820px;
            margin: 0 auto;
            background: var(--surface);
            min-height: 100vh;
            position: relative;
        }

        /* THANH BRAND NHỎ CHỈ HIỆN TRÊN MÁY TÍNH */
        .desktop-topbar {
            display: none;
            align-items: center;
            justify-content: space-between;
            padding: 12px 24px;
            background: rgba(255, 255, 255, 0.94);
            border-bottom: 1px solid var(--border);
        }
        .desktop-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            color: var(--primary-dark);
            font-weight: 800;
            font-size: 0.95rem;
        }
        .desktop-brand img {
            width: 30px;
            height: 30px;
            object-fit: contain;
        }
        .desktop-nav {
            display: flex;
            align-items: center;
            gap: 16px;
            font-size: 0.85rem;
            font-weight: 600;
        }
        .desktop-nav a {
            color: var(--text-body);
            text-decoration: none;
            transition: color 0.18s;
        }
        .desktop-nav a:hover { color: var(--primary); }

        /* KHU VỰC ẢNH HERO TRÀN VIỀN */
        .hero-media {
            position: relative;
            width: 100%;
            aspect-ratio: 4 / 3;
            max-height: 410px;
            min-height: 255px;
            background: #0F2540;
            overflow: hidden;
            cursor: zoom-in;
        }
        .hero-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 42%;
            display: block;
            transition: transform 0.4s ease;
        }
        .hero-media:hover img { transform: scale(1.02); }
        .hero-fallback {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            color: rgba(255, 255, 255, 0.92);
            background: linear-gradient(135deg, #004C99 0%, #0F2540 100%);
        }
        .hero-fallback svg { width: 56px; height: 56px; opacity: 0.85; }
        .hero-scrim-top {
            position: absolute;
            inset: 0 0 auto 0;
            height: 92px;
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.56) 0%, rgba(15, 23, 42, 0) 100%);
            pointer-events: none;
        }
        .hero-scrim-bottom {
            position: absolute;
            inset: auto 0 0 0;
            height: 80px;
            background: linear-gradient(0deg, rgba(15, 23, 42, 0.36) 0%, rgba(15, 23, 42, 0) 100%);
            pointer-events: none;
        }

        /* NÚT NỔI TRÊN ẢNH (QUAY LẠI + CHIA SẺ) */
        .hero-float-bar {
            position: absolute;
            top: calc(12px + env(safe-area-inset-top));
            left: 12px;
            right: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            z-index: 5;
            pointer-events: none;
        }
        .float-btn {
            pointer-events: auto;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.35);
            background: rgba(15, 23, 42, 0.52);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            color: #FFFFFF;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            text-decoration: none;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            transition: background 0.2s, transform 0.15s;
        }
        .float-btn:hover { background: rgba(0, 102, 204, 0.88); }
        .float-btn:active { transform: scale(0.94); }
        .float-btn svg { width: 20px; height: 20px; }

        .zoom-hint {
            position: absolute;
            right: 14px;
            bottom: 34px;
            z-index: 4;
            background: rgba(15, 23, 42, 0.58);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.25);
            border-radius: 999px;
            padding: 5px 10px;
            font-size: 0.72rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            pointer-events: none;
        }
        .zoom-hint svg { width: 13px; height: 13px; }

        /* TỜ NỘI DUNG BO GÓC VẮT LÊN ĐÁY ẢNH */
        .content-sheet {
            position: relative;
            z-index: 3;
            background: var(--surface);
            border-radius: 24px 24px 0 0;
            margin-top: -24px;
            padding: 22px 20px calc(var(--bottom-bar-h) + env(safe-area-inset-bottom) + 28px);
        }

        /* NHÃN XẾP HẠNG */
        .rank-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.15px;
            margin-bottom: 12px;
            line-height: 1.3;
        }
        .rank-pill svg { width: 14px; height: 14px; flex-shrink: 0; }
        .rank-pill.national {
            background: var(--amber-bg);
            color: var(--amber-text);
            border: 1px solid var(--amber-border);
        }
        .rank-pill.city {
            background: var(--primary-light);
            color: var(--primary-dark);
            border: 1px solid var(--primary-border);
        }
        .rank-pill.history {
            background: var(--red-bg);
            color: var(--red-text);
            border: 1px solid var(--red-border);
        }

        /* TIÊU ĐỀ & ĐỊA CHỈ */
        .site-title {
            font-size: clamp(1.48rem, 5vw, 2.05rem);
            font-weight: 800;
            line-height: 1.24;
            color: var(--text);
            letter-spacing: -0.02em;
            margin-bottom: 8px;
        }
        .site-rank-full {
            font-size: 0.85rem;
            font-weight: 500;
            color: var(--muted);
            margin-bottom: 10px;
            line-height: 1.45;
        }
        .site-address-link {
            display: inline-flex;
            align-items: flex-start;
            gap: 7px;
            font-size: 0.89rem;
            font-weight: 500;
            color: var(--text-body);
            text-decoration: none;
            margin-bottom: 18px;
            line-height: 1.42;
            transition: color 0.18s;
        }
        .site-address-link:hover { color: var(--primary); }
        .site-address-link svg {
            width: 17px;
            height: 17px;
            color: var(--primary);
            flex-shrink: 0;
            margin-top: 2px;
        }

        /* CỤM NÚT HÀNH ĐỘNG CHÍNH */
        .action-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 10px;
        }
        .action-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            padding: 12px 14px;
            border-radius: 14px;
            font-family: inherit;
            font-size: 0.88rem;
            font-weight: 700;
            text-decoration: none;
            cursor: pointer;
            border: 1px solid transparent;
            transition: all 0.18s ease;
            white-space: nowrap;
        }
        .action-btn svg { width: 17px; height: 17px; flex-shrink: 0; }
        .action-btn.primary {
            background: var(--primary);
            color: #FFFFFF;
            box-shadow: 0 6px 16px rgba(0, 102, 204, 0.24);
        }
        .action-btn.primary:hover { background: var(--primary-dark); }
        .action-btn.secondary {
            background: var(--primary-light);
            color: var(--primary-dark);
            border-color: var(--primary-border);
        }
        .action-btn.secondary:hover {
            background: #DCEEFF;
            border-color: #93C5FD;
        }

        .action-sub-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 22px;
        }
        .chip-action {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 13px;
            border-radius: 999px;
            border: 1px solid var(--border);
            background: #F8FAFC;
            color: var(--text-body);
            font-size: 0.81rem;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.18s;
        }
        .chip-action svg { width: 15px; height: 15px; color: var(--primary); flex-shrink: 0; }
        .chip-action:hover {
            border-color: var(--primary-border);
            background: var(--primary-light);
            color: var(--primary-dark);
        }

        /* 3 Ô THÔNG TIN NHANH */
        .meta-strip {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px;
            margin-bottom: 26px;
        }
        .meta-box {
            background: #F6F9FE;
            border: 1px solid #DBEAFE;
            border-radius: 14px;
            padding: 12px 10px;
            text-align: center;
        }
        .meta-label {
            display: block;
            font-size: 0.7rem;
            font-weight: 600;
            color: var(--muted);
            text-transform: uppercase;
            letter-spacing: 0.35px;
            margin-bottom: 4px;
        }
        .meta-value {
            display: block;
            font-size: 0.86rem;
            font-weight: 800;
            color: var(--primary-dark);
            line-height: 1.3;
        }

        /* PHÂN MỤC NỘI DUNG */
        .content-section {
            margin-bottom: 28px;
        }
        .section-heading {
            font-size: 1.08rem;
            font-weight: 800;
            color: var(--text);
            border-left: 4px solid var(--primary);
            padding-left: 11px;
            margin-bottom: 13px;
            line-height: 1.3;
        }
        .article-body p {
            font-size: 0.96rem;
            color: var(--text-body);
            line-height: 1.76;
            margin-bottom: 13px;
            text-align: left;
        }
        .article-body p:last-child { margin-bottom: 0; }

        /* KHUNG VIDEO 16:9 */
        .video-wrap {
            border-radius: 16px;
            overflow: hidden;
            background: #0F172A;
            aspect-ratio: 16 / 9;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.14);
        }
        .video-wrap iframe {
            width: 100%;
            height: 100%;
            border: 0;
            display: block;
        }
        .video-fallback-link {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            margin-top: 9px;
            font-size: 0.81rem;
            font-weight: 600;
            color: var(--primary);
            text-decoration: none;
        }
        .video-fallback-link:hover { text-decoration: underline; }

        /* THẺ TÀI LIỆU THUYẾT MINH */
        .doc-card {
            display: flex;
            align-items: center;
            gap: 13px;
            padding: 14px 15px;
            border-radius: 16px;
            background: #F8FAFC;
            border: 1px solid var(--border);
            text-decoration: none;
            color: inherit;
            transition: all 0.18s;
        }
        .doc-card:hover {
            background: var(--primary-light);
            border-color: var(--primary-border);
            transform: translateY(-1px);
        }
        .doc-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: var(--primary);
            color: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .doc-icon svg { width: 22px; height: 22px; }
        .doc-info { flex: 1; min-width: 0; }
        .doc-info h3 {
            font-size: 0.92rem;
            font-weight: 700;
            color: var(--text);
            margin-bottom: 2px;
        }
        .doc-info p {
            font-size: 0.78rem;
            color: var(--muted);
        }
        .doc-arrow {
            color: var(--primary);
            font-weight: 800;
            font-size: 1rem;
            flex-shrink: 0;
        }

        /* KHÁM PHÁ THÊM DI TÍCH KHÁC */
        .related-list {
            display: grid;
            grid-template-columns: 1fr;
            gap: 10px;
        }
        .related-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            border-radius: 14px;
            border: 1px solid var(--border);
            background: #FFFFFF;
            text-decoration: none;
            color: inherit;
            transition: all 0.18s;
        }
        .related-card:hover {
            border-color: var(--primary-border);
            background: #F8FBFF;
            transform: translateX(2px);
        }
        .related-thumb {
            width: 78px;
            height: 56px;
            border-radius: 10px;
            overflow: hidden;
            background: #0F2540;
            flex-shrink: 0;
        }
        .related-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .related-info { flex: 1; min-width: 0; }
        .related-info h4 {
            font-size: 0.89rem;
            font-weight: 700;
            color: var(--text);
            line-height: 1.32;
            margin-bottom: 3px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
        .related-info span {
            font-size: 0.75rem;
            color: var(--muted);
            display: block;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* CHÂN TRANG GỌN CÓ FACEBOOK & ZALO OA */
        .detail-footer {
            border-top: 1px solid var(--border);
            padding-top: 20px;
            margin-top: 8px;
            text-align: center;
            font-size: 0.8rem;
            color: var(--muted);
            line-height: 1.55;
        }
        .detail-footer strong { color: var(--primary-dark); }
        .footer-social {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 12px;
        }
        .social-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 13px;
            border-radius: 999px;
            font-size: 0.77rem;
            font-weight: 700;
            text-decoration: none;
            border: 1px solid var(--border);
            background: #F8FAFC;
            color: var(--text-body);
            transition: all 0.18s;
        }
        .social-pill.fb { color: #1877F2; border-color: #BFDBFE; background: #EFF6FF; }
        .social-pill.zalo { color: #0068FF; border-color: #BFDBFE; background: #EFF6FF; }
        .social-pill:hover { transform: translateY(-1px); }

        /* THANH THAO TÁC DƯỚI ĐÁY TRÊN ĐIỆN THOẠI */
        .mobile-sticky-bar {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 40;
            background: rgba(255, 255, 255, 0.96);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-top: 1px solid var(--border);
            padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
            display: grid;
            grid-template-columns: auto 1fr auto;
            gap: 9px;
            box-shadow: 0 -4px 18px rgba(15, 23, 42, 0.08);
        }
        .sticky-btn {
            height: 44px;
            border-radius: 12px;
            font-family: inherit;
            font-size: 0.85rem;
            font-weight: 700;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            cursor: pointer;
            padding: 0 14px;
            border: 1px solid var(--border);
            background: #F8FAFC;
            color: var(--text-body);
        }
        .sticky-btn svg { width: 17px; height: 17px; flex-shrink: 0; }
        .sticky-btn.go {
            background: var(--primary);
            border-color: var(--primary);
            color: #FFFFFF;
        }

        /* TRẠNG THÁI LỖI / KHÔNG TÌM THẤY */
        .not-found-box {
            padding: 64px 24px;
            text-align: center;
        }
        .not-found-box h1 {
            font-size: 1.35rem;
            color: var(--text);
            margin-bottom: 8px;
        }
        .not-found-box p {
            color: var(--muted);
            font-size: 0.92rem;
            margin-bottom: 20px;
        }

        /* PHÓNG TO ẢNH TOÀN MÀN HÌNH (LIGHTBOX) */
        .lightbox {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: rgba(2, 6, 23, 0.93);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }
        .lightbox.open { display: flex; }
        .lightbox img {
            max-width: 100%;
            max-height: 90vh;
            border-radius: 10px;
            object-fit: contain;
        }
        .lightbox-close {
            position: absolute;
            top: calc(14px + env(safe-area-inset-top));
            right: 16px;
            width: 42px;
            height: 42px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.35);
            background: rgba(15, 23, 42, 0.7);
            color: #FFFFFF;
            font-size: 24px;
            line-height: 1;
            cursor: pointer;
        }

        /* THÔNG BÁO COPY LINK */
        .toast {
            position: fixed;
            left: 50%;
            bottom: calc(var(--bottom-bar-h) + env(safe-area-inset-bottom) + 14px);
            transform: translate(-50%, 14px);
            background: rgba(15, 23, 42, 0.94);
            color: #FFFFFF;
            padding: 9px 16px;
            border-radius: 999px;
            font-size: 0.8rem;
            font-weight: 600;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.2s, transform 0.2s;
            z-index: 60;
            white-space: nowrap;
        }
        .toast.show { opacity: 1; transform: translate(-50%, 0); }

        /* TỐI ƯU MÁY TÍNH & MÁY TÍNH BẢNG */
        @media (min-width: 720px) {
            body { padding: 20px 16px 36px; }
            .page-shell {
                border-radius: 22px;
                overflow: hidden;
                box-shadow: 0 12px 36px rgba(15, 23, 42, 0.08);
                border: 1px solid #DCE7F5;
                min-height: auto;
            }
            .desktop-topbar { display: flex; }
            .hero-media {
                aspect-ratio: 16 / 9;
                max-height: 440px;
            }
            .hero-float-bar { display: none; }
            .zoom-hint { bottom: 20px; right: 20px; }
            .content-sheet {
                border-radius: 0;
                margin-top: 0;
                padding: 28px 36px 30px;
            }
            .related-list {
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 12px;
            }
            .related-card {
                flex-direction: column;
                align-items: stretch;
                padding: 9px;
                gap: 8px;
            }
            .related-thumb {
                width: 100%;
                height: auto;
                aspect-ratio: 16 / 10;
            }
            .mobile-sticky-bar { display: none; }
            .toast { bottom: 24px; }
        }

        @media (max-width: 390px) {
            .content-sheet { padding: 20px 15px calc(var(--bottom-bar-h) + env(safe-area-inset-bottom) + 24px); }
            .action-btn { font-size: 0.82rem; padding: 11px 8px; gap: 5px; }
            .meta-box { padding: 10px 6px; }
            .meta-value { font-size: 0.8rem; }
        }
    </style>
</head>
<body>

    <div class="page-shell" id="appRoot">
        <!-- THANH ĐIỀU HƯỚNG TRÊN MÁY TÍNH -->
        <header class="desktop-topbar">
            <a href="index.html" class="desktop-brand">
                <img src="images/logo-doan.png" alt="Logo Đoàn TNCS Hồ Chí Minh" onerror="this.style.display='none'">
                <span>Không gian Tuổi trẻ số Hòa Vang</span>
            </a>
            <nav class="desktop-nav" aria-label="Điều hướng">
                <a href="di-tich.html">← Bản đồ di tích</a>
                <a href="index.html">Trang chủ</a>
            </nav>
        </header>

        <!-- NỘI DUNG SẼ ĐƯỢC JS ĐỔ TỰ ĐỘNG TỪ data.js -->
        <main id="detailContainer"></main>
    </div>

    <!-- THANH DÍNH DƯỚI ĐÁY (DÀNH CHO ĐIỆN THOẠI) -->
    <div class="mobile-sticky-bar" id="mobileStickyBar" style="display:none;">
        <a href="di-tich.html" class="sticky-btn" id="stickyBackBtn" aria-label="Quay lại bản đồ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            <span>Bản đồ</span>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" class="sticky-btn go" id="stickyDirectionsBtn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            <span>Chỉ đường</span>
        </a>
        <button type="button" class="sticky-btn" id="stickyShareBtn" aria-label="Chia sẻ trang">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        </button>
    </div>

    <!-- XEM ẢNH PHÓNG TO -->
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh lớn">
        <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Đóng ảnh">&times;</button>
        <img id="lightboxImg" src="" alt="">
    </div>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>

    <!-- NẠP FILE DỮ LIỆU const diTich = [...] -->
    <script src="data.js"></script>

    <script>
        (function () {
            const container = document.getElementById('detailContainer');
            const stickyBar = document.getElementById('mobileStickyBar');
            const toast = document.getElementById('toast');
            const currentFile = window.location.pathname.split('/').pop() || 'chi-tiet.html';
            let toastTimer = null;

            const FB_URL = 'https://www.facebook.com/profile.php?id=61577893046437';
            const ZALO_URL = 'https://zalo.me/927602871303709237';

            const ICON = {
                back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
                share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
                pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
                nav: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
                map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
                play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,
                doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
                star: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2.5 14.9 8.6 21.6 9.5 16.7 14.2 17.9 20.9 12 17.7 6.1 20.9 7.3 14.2 2.4 9.5 9.1 8.6 12 2.5"/></svg>`,
                shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
                flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
                zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
                landmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 21 8 3 8 12 3"/><line x1="6" y1="10" x2="6" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="18" y1="10" x2="18" y2="18"/><line x1="4" y1="18" x2="20" y2="18"/><line x1="3" y1="21" x2="21" y2="21"/></svg>`
            };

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
                if (/^(https?:\/\/|images\/|\.\/)/i.test(s)) return s;
                return '';
            }

            function normalizeVi(str) {
                return String(str || '')
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .replace(/đ/g, 'd')
                    .replace(/Đ/g, 'D')
                    .toLowerCase();
            }

            function showToast(msg) {
                toast.textContent = msg;
                toast.classList.add('show');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
            }

            function extractYoutubeId(url) {
                const str = String(url || '').trim();
                const match = str.match(/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
                return match ? match[1] : '';
            }

            function formatParagraphs(text) {
                const raw = String(text || '').trim();
                if (!raw) return '<p>Đang cập nhật nội dung giới thiệu.</p>';
                // Tránh cắt nhầm sau "TP." và không dùng lookbehind để tương thích iOS Safari cũ
                const protectedText = raw.replace(/\b(TP|P|Q|H|X)\.\s+/g, '$1__DOT__ ');
                const parts = protectedText.split(/\.\s+(?=[A-ZĐÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ])/);
                const sentences = parts
                    .map((s, idx) => (idx < parts.length - 1 ? s + '.' : s).replace(/__DOT__/g, '.').trim())
                    .filter(Boolean);

                if (sentences.length <= 2) {
                    return `<p>${escapeHtml(raw)}</p>`;
                }
                const paras = [];
                for (let i = 0; i < sentences.length; i += 2) {
                    paras.push(sentences.slice(i, i + 2).join(' '));
                }
                return paras.map(p => `<p>${escapeHtml(p)}</p>`).join('');
            }

            function getRankMeta(item) {
                const rankText = String(item.xepHang || item.loai || '').trim();
                const norm = normalizeVi(rankText + ' ' + (item.loai || ''));
                const yearMatch = String(item.xepHang || '').match(/năm\s*(\d{4})/i);
                const year = yearMatch ? yearMatch[1] : '';

                let tier = 'history';
                let tierLabel = 'Địa phương';
                let pillText = 'Di tích Lịch sử';
                let pillIcon = ICON.flag;

                if (norm.includes('quoc gia')) {
                    tier = 'national';
                    tierLabel = 'Quốc gia';
                    pillText = year ? `Di tích cấp Quốc gia · ${year}` : 'Di tích cấp Quốc gia';
                    pillIcon = ICON.star;
                } else if (norm.includes('thanh pho')) {
                    tier = 'city';
                    tierLabel = 'Thành phố';
                    pillText = year ? `Di tích cấp Thành phố · ${year}` : 'Di tích cấp Thành phố';
                    pillIcon = ICON.shield;
                } else if (norm.includes('dia chi do')) {
                    tier = 'history';
                    tierLabel = 'Địa chỉ đỏ';
                    pillText = 'Địa chỉ đỏ Cách mạng';
                    pillIcon = ICON.flag;
                } else if (norm.includes('van hoa')) {
                    pillText = 'Di tích Lịch sử – Văn hóa';
                }

                let loaiShort = 'Lịch sử';
                if (norm.includes('kien truc')) loaiShort = 'Kiến trúc nghệ thuật';
                else if (norm.includes('cach mang') || norm.includes('chien thang') || norm.includes('dia chi do')) loaiShort = 'Lịch sử cách mạng';
                else if (norm.includes('van hoa')) loaiShort = 'Lịch sử – Văn hóa';

                const thon = String(item.diaChi || '').split(',')[0].trim() || 'Hòa Vang';

                return {
                    tier,
                    pillText,
                    pillIcon,
                    card1: { label: 'Cấp xếp hạng', value: tierLabel },
                    card2: year
                        ? { label: 'Công nhận', value: `Năm ${year}` }
                        : { label: 'Loại hình', value: loaiShort },
                    card3: { label: 'Khu vực', value: thon }
                };
            }

            async function handleShare(title) {
                const url = window.location.href;
                if (typeof gtag === 'function') {
                    gtag('event', 'click_share', { item_title: title });
                }
                if (navigator.share) {
                    try {
                        await navigator.share({ title, text: `${title} – Không gian Tuổi trẻ số Hòa Vang`, url });
                        return;
                    } catch (e) {
                        if (e && e.name === 'AbortError') return;
                    }
                }
                try {
                    await navigator.clipboard.writeText(url);
                    showToast('Đã sao chép đường dẫn trang!');
                } catch (e) {
                    showToast('Hãy sao chép đường dẫn trên thanh địa chỉ.');
                }
            }

            function renderNotFound(msg) {
                container.innerHTML = `
                    <div class="not-found-box">
                        <h1>${escapeHtml(msg)}</h1>
                        <p>Bạn vui lòng quay lại bản đồ để chọn một di tích khác nhé.</p>
                        <a href="di-tich.html" class="action-btn primary" style="display:inline-flex;">
                            ${ICON.map}<span>Quay lại Bản đồ di tích</span>
                        </a>
                    </div>
                `;
            }

            if (typeof diTich === 'undefined' || !Array.isArray(diTich)) {
                renderNotFound('Chưa tải được dữ liệu di tích (data.js)');
                return;
            }

            const params = new URLSearchParams(window.location.search);
            const idParam = params.get('id');
            const item = diTich.find(d => String(d.id) === String(idParam));

            if (!item) {
                renderNotFound('Không tìm thấy thông tin di tích');
                return;
            }

            document.title = `${item.ten} – Không gian Tuổi trẻ số Hòa Vang`;
            const meta = getRankMeta(item);
            const imgUrl = safeUrl(item.hinhAnh);
            const mapsUrl = safeUrl(item.googleMaps) || (item.lat && item.lng ? `https://www.google.com/maps?q=${item.lat},${item.lng}` : '#');
            const docUrl = safeUrl(item.taiLieu);
            const ytId = extractYoutubeId(item.video);
            const mapJumpUrl = `di-tich.html?view=map&id=${encodeURIComponent(item.id)}`;

            // Gợi ý 3 di tích liên quan (ưu tiên cùng thôn, rồi cùng cấp)
            const curArea = normalizeVi(meta.card3.value);
            const related = diTich
                .filter(d => String(d.id) !== String(item.id))
                .sort((a, b) => {
                    const aArea = normalizeVi(String(a.diaChi || '').split(',')[0]) === curArea ? 1 : 0;
                    const bArea = normalizeVi(String(b.diaChi || '').split(',')[0]) === curArea ? 1 : 0;
                    if (aArea !== bArea) return bArea - aArea;
                    const aSame = getRankMeta(a).tier === meta.tier ? 1 : 0;
                    const bSame = getRankMeta(b).tier === meta.tier ? 1 : 0;
                    return bSame - aSame;
                })
                .slice(0, 3);

            const videoSectionHtml = ytId ? `
                <section class="content-section" id="videoSection">
                    <h2 class="section-heading">Video giới thiệu</h2>
                    <div class="video-wrap">
                        <iframe
                            src="https://www.youtube.com/embed/${ytId}?rel=0"
                            title="Video giới thiệu ${escapeHtml(item.ten)}"
                            loading="lazy"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowfullscreen>
                        </iframe>
                    </div>
                    <a href="https://www.youtube.com/watch?v=${ytId}" target="_blank" rel="noopener noreferrer" class="video-fallback-link">
                        Mở video trên YouTube ↗
                    </a>
                </section>
            ` : '';

            const docSectionHtml = docUrl ? `
                <section class="content-section">
                    <h2 class="section-heading">Tài liệu tham khảo</h2>
                    <a href="${escapeHtml(docUrl)}" target="_blank" rel="noopener noreferrer" class="doc-card" id="docLink">
                        <span class="doc-icon" aria-hidden="true">${ICON.doc}</span>
                        <div class="doc-info">
                            <h3>Tài liệu thuyết minh chi tiết</h3>
                            <p>Mở văn bản gốc trên Google Docs để đọc đầy đủ</p>
                        </div>
                        <span class="doc-arrow">↗</span>
                    </a>
                </section>
            ` : '';

            const subActionsHtml = (ytId || docUrl) ? `
                <div class="action-sub-row">
                    ${ytId ? `<a href="#videoSection" class="chip-action">${ICON.play}<span>Xem video</span></a>` : ''}
                    ${docUrl ? `<a href="${escapeHtml(docUrl)}" target="_blank" rel="noopener noreferrer" class="chip-action">${ICON.doc}<span>Tài liệu thuyết minh ↗</span></a>` : ''}
                </div>
            ` : '';

            const relatedHtml = related.map(r => {
                const rImg = safeUrl(r.hinhAnh);
                const rArea = String(r.diaChi || '').split(',')[0].trim();
                return `
                    <a href="${escapeHtml(currentFile)}?id=${encodeURIComponent(r.id)}" class="related-card">
                        <div class="related-thumb">
                            ${rImg ? `<img src="${escapeHtml(rImg)}" alt="${escapeHtml(r.ten)}" loading="lazy">` : ''}
                        </div>
                        <div class="related-info">
                            <h4>${escapeHtml(r.ten)}</h4>
                            <span>${escapeHtml(rArea)}</span>
                        </div>
                    </a>
                `;
            }).join('');

            container.innerHTML = `
                <div class="hero-media" id="heroMedia" role="button" tabindex="0" aria-label="Bấm để xem ảnh lớn">
                    <div class="hero-float-bar">
                        <a href="di-tich.html" class="float-btn" id="heroBackBtn" aria-label="Quay lại bản đồ di tích">${ICON.back}</a>
                        <button type="button" class="float-btn" id="heroShareBtn" aria-label="Chia sẻ">${ICON.share}</button>
                    </div>
                    <div class="hero-scrim-top"></div>
                    ${imgUrl
                        ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.ten)}" id="heroImg">`
                        : `<div class="hero-fallback">${ICON.landmark}</div>`
                    }
                    <div class="hero-scrim-bottom"></div>
                    ${imgUrl ? `<span class="zoom-hint">${ICON.zoom}<span>Xem ảnh lớn</span></span>` : ''}
                </div>

                <article class="content-sheet">
                    <span class="rank-pill ${meta.tier}">${meta.pillIcon}<span>${escapeHtml(meta.pillText)}</span></span>
                    <h1 class="site-title">${escapeHtml(item.ten)}</h1>
                    ${item.xepHang ? `<p class="site-rank-full">${escapeHtml(item.xepHang)}</p>` : ''}
                    <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="site-address-link">
                        ${ICON.pin}<span>${escapeHtml(item.diaChi)}</span>
                    </a>

                    <div class="action-grid">
                        <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="action-btn primary" id="mainDirBtn">
                            ${ICON.nav}<span>Chỉ đường</span>
                        </a>
                        <a href="${escapeHtml(mapJumpUrl)}" class="action-btn secondary">
                            ${ICON.map}<span>Xem bản đồ</span>
                        </a>
                    </div>
                    ${subActionsHtml}

                    <div class="meta-strip">
                        <div class="meta-box">
                            <span class="meta-label">${escapeHtml(meta.card1.label)}</span>
                            <span class="meta-value">${escapeHtml(meta.card1.value)}</span>
                        </div>
                        <div class="meta-box">
                            <span class="meta-label">${escapeHtml(meta.card2.label)}</span>
                            <span class="meta-value">${escapeHtml(meta.card2.value)}</span>
                        </div>
                        <div class="meta-box">
                            <span class="meta-label">${escapeHtml(meta.card3.label)}</span>
                            <span class="meta-value">${escapeHtml(meta.card3.value)}</span>
                        </div>
                    </div>

                    <section class="content-section">
                        <h2 class="section-heading">Giới thiệu di tích</h2>
                        <div class="article-body">
                            ${formatParagraphs(item.moTa)}
                        </div>
                    </section>

                    ${videoSectionHtml}
                    ${docSectionHtml}

                    ${related.length ? `
                        <section class="content-section">
                            <h2 class="section-heading">Khám phá thêm di tích</h2>
                            <div class="related-list">${relatedHtml}</div>
                        </section>
                    ` : ''}

                    <footer class="detail-footer">
                        <p><strong>Không gian Tuổi trẻ số Hòa Vang</strong></p>
                        <p>Công trình số hóa của Đoàn TNCS Hồ Chí Minh xã Hòa Vang</p>
                        <div class="footer-social">
                            <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="social-pill fb">Facebook Đoàn xã</a>
                            <a href="${ZALO_URL}" target="_blank" rel="noopener noreferrer" class="social-pill zalo">Zalo OA Tuổi trẻ Hòa Vang</a>
                        </div>
                    </footer>
                </article>
            `;

            // Hiện thanh dính đáy trên điện thoại
            stickyBar.style.display = '';
            document.getElementById('stickyDirectionsBtn').href = mapsUrl;

            // Xử lý lỗi tải ảnh chính
            const heroImg = document.getElementById('heroImg');
            const heroMedia = document.getElementById('heroMedia');
            if (heroImg) {
                heroImg.addEventListener('error', () => {
                    heroImg.outerHTML = `<div class="hero-fallback">${ICON.landmark}</div>`;
                    const hint = heroMedia.querySelector('.zoom-hint');
                    if (hint) hint.remove();
                }, { once: true });

                // Phóng to ảnh toàn màn hình
                const lightbox = document.getElementById('lightbox');
                const lbImg = document.getElementById('lightboxImg');
                const openLb = () => {
                    lbImg.src = heroImg.currentSrc || heroImg.src;
                    lbImg.alt = item.ten;
                    lightbox.classList.add('open');
                };
                heroMedia.addEventListener('click', (e) => {
                    if (e.target.closest('.hero-float-bar')) return;
                    if (document.getElementById('heroImg')) openLb();
                });
                heroMedia.addEventListener('keydown', (e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && document.getElementById('heroImg')) {
                        e.preventDefault();
                        openLb();
                    }
                });
                const closeLb = () => lightbox.classList.remove('open');
                document.getElementById('lightboxClose').addEventListener('click', closeLb);
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox) closeLb();
                });
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') closeLb();
                });
            }

            // Nút quay lại thông minh (nếu vào từ di-tich.html thì back về đúng vị trí cũ)
            const smartBack = (e) => {
                if (document.referrer && document.referrer.indexOf(window.location.origin) === 0 && window.history.length > 1) {
                    e.preventDefault();
                    window.history.back();
                }
            };
            const heroBackBtn = document.getElementById('heroBackBtn');
            const stickyBackBtn = document.getElementById('stickyBackBtn');
            if (heroBackBtn) heroBackBtn.addEventListener('click', smartBack);
            if (stickyBackBtn) stickyBackBtn.addEventListener('click', smartBack);

            // Chia sẻ
            const shareTrigger = () => handleShare(item.ten);
            document.getElementById('heroShareBtn').addEventListener('click', shareTrigger);
            document.getElementById('stickyShareBtn').addEventListener('click', shareTrigger);

            // Tracking GA4
            const trackDir = () => {
                if (typeof gtag === 'function') gtag('event', 'click_directions', { item_id: item.id, item_title: item.ten });
            };
            document.getElementById('mainDirBtn').addEventListener('click', trackDir);
            document.getElementById('stickyDirectionsBtn').addEventListener('click', trackDir);
            const docLink = document.getElementById('docLink');
            if (docLink) {
                docLink.addEventListener('click', () => {
                    if (typeof gtag === 'function') gtag('event', 'click_document', { item_id: item.id, item_title: item.ten });
                });
            }
        })();
    </script>
</body>
</html>
