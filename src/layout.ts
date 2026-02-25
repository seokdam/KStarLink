import { html } from 'hono/html'
import type { Category } from './data'

export const layout = (
  content: string,
  lang: 'ko' | 'en' = 'ko',
  title: string = 'KStarLink',
  description: string = 'K-컬처 매거진 | K-Culture Magazine',
  ogImage: string = '/uploads/kstarlink-logo.png'
) => html`<!DOCTYPE html>
<html lang="${lang === 'ko' ? 'ko-KR' : 'en-US'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | KStarLink</title>
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${title} | KStarLink" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/uploads/A_icon_512.png" type="image/png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&family=Noto+Serif+KR:wght@400;700&family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --red: #DD183B;
      --red-dark: #B01530;
      --navy: #0F172A;
      --dark: #1a1a1a;
      --gray-900: #111827;
      --gray-700: #374151;
      --gray-500: #6B7280;
      --gray-300: #D1D5DB;
      --gray-100: #F3F4F6;
      --white: #FFFFFF;
      --font-sans: 'Inter', 'Noto Sans KR', sans-serif;
      --font-serif: 'Noto Serif KR', serif;
      --font-display: 'Bebas Neue', 'Inter', sans-serif;
    }

    html { font-size: 16px; scroll-behavior: smooth; }
    body {
      font-family: var(--font-sans);
      color: var(--dark);
      background: var(--white);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    a { text-decoration: none; color: inherit; }
    img { max-width: 100%; height: auto; display: block; }

    /* ── TICKER ── */
    .ticker-wrap {
      background: var(--red);
      color: white;
      overflow: hidden;
      padding: 6px 0;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.05em;
    }
    .ticker-inner {
      display: flex;
      align-items: center;
      white-space: nowrap;
      animation: ticker-move 30s linear infinite;
    }
    .ticker-inner:hover { animation-play-state: paused; }
    .ticker-item { padding: 0 40px; }
    .ticker-item::after { content: '◆'; margin-left: 40px; opacity: 0.5; }
    @keyframes ticker-move {
      0% { transform: translateX(100vw); }
      100% { transform: translateX(-100%); }
    }

    /* ── HEADER ── */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: white;
      border-bottom: 1px solid var(--gray-300);
      box-shadow: 0 1px 8px rgba(0,0,0,0.06);
    }
    .header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      height: 64px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .header-logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .header-logo img {
      height: 36px;
      width: auto;
    }
    .logo-text {
      font-family: var(--font-display);
      font-size: 26px;
      letter-spacing: 0.08em;
      color: var(--navy);
      line-height: 1;
    }
    .logo-text span { color: var(--red); }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .lang-switch {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
      color: var(--gray-500);
    }
    .lang-switch a {
      padding: 4px 8px;
      border-radius: 4px;
      transition: all 0.2s;
    }
    .lang-switch a.active,
    .lang-switch a:hover {
      background: var(--navy);
      color: white;
    }
    .header-search-btn {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 18px;
      color: var(--gray-700);
      padding: 6px;
      transition: color 0.2s;
    }
    .header-search-btn:hover { color: var(--red); }

    /* ── NAV ── */
    .site-nav {
      border-top: 1px solid var(--gray-100);
      background: white;
    }
    .nav-inner {
      display: flex;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      overflow-x: auto;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .nav-inner::-webkit-scrollbar { display: none; }
    .nav-link {
      display: block;
      padding: 12px 18px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--gray-700);
      white-space: nowrap;
      border-bottom: 2px solid transparent;
      transition: all 0.2s;
    }
    .nav-link:hover,
    .nav-link.active {
      color: var(--red);
      border-bottom-color: var(--red);
    }
    .nav-link.all { color: var(--navy); }
    .nav-link.all:hover { color: var(--red); }

    /* ── MOBILE MENU ── */
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 22px;
      color: var(--navy);
    }
    .mobile-nav {
      display: none;
      flex-direction: column;
      padding: 8px 0;
      border-top: 1px solid var(--gray-100);
    }
    .mobile-nav.open { display: flex; }
    .mobile-nav .nav-link {
      border-bottom: none;
      border-left: 3px solid transparent;
      padding: 12px 24px;
    }
    .mobile-nav .nav-link:hover,
    .mobile-nav .nav-link.active {
      border-left-color: var(--red);
      border-bottom-color: transparent;
      background: var(--gray-100);
    }

    /* ── HERO ── */
    .hero-section {
      max-width: 1400px;
      margin: 0 auto;
      padding: 32px 24px 0;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 4px;
    }
    .hero-main {
      position: relative;
      aspect-ratio: 16/10;
      overflow: hidden;
      cursor: pointer;
    }
    .hero-main img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .hero-main:hover img { transform: scale(1.03); }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
    }
    .hero-content {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 28px;
      color: white;
    }
    .hero-cat-badge {
      display: inline-block;
      background: var(--red);
      color: white;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 10px;
      margin-bottom: 10px;
    }
    .hero-title {
      font-family: var(--font-serif);
      font-size: clamp(18px, 2.5vw, 28px);
      font-weight: 700;
      line-height: 1.35;
      margin-bottom: 8px;
      text-shadow: 0 1px 4px rgba(0,0,0,0.4);
    }
    .hero-meta {
      font-size: 12px;
      opacity: 0.8;
    }

    .hero-sub {
      display: grid;
      grid-template-rows: 1fr 1fr;
      gap: 4px;
    }
    .hero-sub-item {
      position: relative;
      overflow: hidden;
      cursor: pointer;
    }
    .hero-sub-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .hero-sub-item:hover img { transform: scale(1.05); }
    .hero-sub-item .hero-overlay { background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%); }
    .hero-sub-content {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 16px;
      color: white;
    }
    .hero-sub-content .hero-cat-badge { font-size: 10px; padding: 3px 8px; }
    .hero-sub-title {
      font-size: clamp(13px, 1.4vw, 15px);
      font-weight: 700;
      line-height: 1.4;
    }

    /* ── SECTION ── */
    .section {
      max-width: 1400px;
      margin: 0 auto;
      padding: 48px 24px;
    }
    .section-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 24px;
      padding-bottom: 12px;
      border-bottom: 2px solid var(--navy);
    }
    .section-title {
      font-family: var(--font-display);
      font-size: 28px;
      letter-spacing: 0.06em;
      color: var(--navy);
    }
    .section-title span { color: var(--red); }
    .section-more {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--red);
      display: flex;
      align-items: center;
      gap: 4px;
      transition: gap 0.2s;
    }
    .section-more:hover { gap: 8px; }

    /* ── ARTICLE CARDS ── */
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 28px;
    }
    .articles-grid.cols-4 {
      grid-template-columns: repeat(4, 1fr);
    }

    .article-card {
      cursor: pointer;
      transition: transform 0.2s;
    }
    .article-card:hover { transform: translateY(-3px); }
    .card-thumb {
      position: relative;
      aspect-ratio: 16/10;
      overflow: hidden;
      margin-bottom: 14px;
    }
    .card-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .article-card:hover .card-thumb img { transform: scale(1.05); }
    .card-cat {
      position: absolute;
      top: 12px;
      left: 12px;
      background: var(--red);
      color: white;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 3px 8px;
    }
    .card-body {}
    .card-title {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.45;
      color: var(--dark);
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      transition: color 0.2s;
    }
    .article-card:hover .card-title { color: var(--red); }
    .card-excerpt {
      font-size: 13px;
      color: var(--gray-500);
      line-height: 1.6;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 10px;
    }
    .card-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      color: var(--gray-500);
      font-weight: 500;
    }
    .card-meta .dot { width: 3px; height: 3px; background: var(--gray-300); border-radius: 50%; }

    /* ── FEATURED STRIP (horizontal big card) ── */
    .featured-strip {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: 2px;
      margin-bottom: 4px;
    }
    .strip-main {
      position: relative;
      aspect-ratio: 16/9;
      overflow: hidden;
      cursor: pointer;
    }
    .strip-main img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s;
    }
    .strip-main:hover img { transform: scale(1.04); }
    .strip-side {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .strip-side-item {
      flex: 1;
      position: relative;
      overflow: hidden;
      cursor: pointer;
    }
    .strip-side-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s;
    }
    .strip-side-item:hover img { transform: scale(1.05); }

    /* ── CATEGORY PAGE ── */
    .page-header {
      background: var(--navy);
      color: white;
      padding: 48px 24px;
      margin-bottom: 0;
    }
    .page-header-inner {
      max-width: 1400px;
      margin: 0 auto;
    }
    .page-header-badge {
      display: inline-block;
      background: var(--red);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 4px 12px;
      margin-bottom: 12px;
    }
    .page-header-title {
      font-family: var(--font-display);
      font-size: clamp(36px, 5vw, 60px);
      letter-spacing: 0.04em;
      line-height: 1;
    }
    .page-header-desc {
      margin-top: 12px;
      font-size: 15px;
      opacity: 0.7;
    }

    /* ── ARTICLE DETAIL ── */
    .article-detail {
      max-width: 800px;
      margin: 0 auto;
      padding: 48px 24px;
    }
    .article-detail-header { margin-bottom: 32px; }
    .article-detail-cat {
      display: inline-block;
      background: var(--red);
      color: white;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 12px;
      margin-bottom: 16px;
    }
    .article-detail-title {
      font-family: var(--font-serif);
      font-size: clamp(24px, 4vw, 38px);
      font-weight: 700;
      line-height: 1.35;
      color: var(--navy);
      margin-bottom: 16px;
    }
    .article-detail-meta {
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 13px;
      color: var(--gray-500);
      padding-bottom: 24px;
      border-bottom: 1px solid var(--gray-300);
    }
    .article-detail-thumb {
      width: 100%;
      aspect-ratio: 16/9;
      object-fit: cover;
      margin-bottom: 36px;
    }
    .article-detail-body {
      font-size: 17px;
      line-height: 1.85;
      color: var(--gray-900);
    }
    .article-detail-body h2 {
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 700;
      margin: 36px 0 14px;
      color: var(--navy);
      padding-bottom: 8px;
      border-bottom: 2px solid var(--gray-100);
    }
    .article-detail-body h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 28px 0 10px;
      color: var(--navy);
    }
    .article-detail-body p { margin-bottom: 20px; }
    .article-detail-body strong { font-weight: 700; color: var(--navy); }
    .article-detail-body ul, .article-detail-body ol {
      padding-left: 24px;
      margin-bottom: 20px;
    }
    .article-detail-body li { margin-bottom: 8px; }

    .article-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 36px;
      padding-top: 24px;
      border-top: 1px solid var(--gray-300);
    }
    .tag-chip {
      background: var(--gray-100);
      color: var(--gray-700);
      font-size: 12px;
      font-weight: 600;
      padding: 5px 12px;
      border-radius: 100px;
      transition: all 0.2s;
    }
    .tag-chip:hover {
      background: var(--red);
      color: white;
    }

    /* ── RELATED ── */
    .related-section {
      background: var(--gray-100);
      padding: 48px 24px;
    }
    .related-inner {
      max-width: 1400px;
      margin: 0 auto;
    }

    /* ── FOOTER ── */
    .site-footer {
      background: var(--navy);
      color: rgba(255,255,255,0.7);
      padding: 48px 24px 24px;
    }
    .footer-inner {
      max-width: 1400px;
      margin: 0 auto;
    }
    .footer-top {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 40px;
      padding-bottom: 40px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .footer-brand .logo-text {
      font-size: 28px;
      color: white;
      margin-bottom: 12px;
    }
    .footer-desc {
      font-size: 13px;
      line-height: 1.7;
      margin-bottom: 20px;
    }
    .footer-sns {
      display: flex;
      gap: 12px;
    }
    .footer-sns a {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: rgba(255,255,255,0.6);
      transition: all 0.2s;
    }
    .footer-sns a:hover {
      background: var(--red);
      border-color: var(--red);
      color: white;
    }
    .footer-col-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: white;
      margin-bottom: 16px;
    }
    .footer-col ul { list-style: none; }
    .footer-col li { margin-bottom: 10px; }
    .footer-col a {
      font-size: 13px;
      transition: color 0.2s;
    }
    .footer-col a:hover { color: white; }
    .footer-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 24px;
      font-size: 12px;
      gap: 12px;
      flex-wrap: wrap;
    }
    .footer-bottom a { transition: color 0.2s; }
    .footer-bottom a:hover { color: white; }

    /* ── BREADCRUMB ── */
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--gray-500);
      max-width: 1400px;
      margin: 0 auto;
      padding: 16px 24px 0;
    }
    .breadcrumb a:hover { color: var(--red); }
    .breadcrumb span { opacity: 0.5; }

    /* ── PAGINATION ── */
    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      padding: 40px 0;
    }
    .pagination a, .pagination span {
      width: 38px;
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--gray-300);
      font-size: 13px;
      font-weight: 600;
      transition: all 0.2s;
    }
    .pagination a:hover, .pagination .current {
      background: var(--red);
      border-color: var(--red);
      color: white;
    }

    /* ── SCROLL TOP ── */
    #scroll-top {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 44px;
      height: 44px;
      background: var(--navy);
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s;
      z-index: 999;
    }
    #scroll-top.visible {
      opacity: 1;
      transform: translateY(0);
    }
    #scroll-top:hover { background: var(--red); }

    /* ── RESPONSIVE ── */
    @media (max-width: 1200px) {
      .articles-grid.cols-4 { grid-template-columns: repeat(3, 1fr); }
      .footer-top { grid-template-columns: 1fr 1fr; gap: 32px; }
    }
    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr; }
      .hero-sub { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr; }
      .articles-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
      .articles-grid.cols-4 { grid-template-columns: repeat(2, 1fr); }
      .featured-strip { grid-template-columns: 1fr; }
      .strip-side { flex-direction: row; }
      .site-nav { display: none; }
      .mobile-menu-btn { display: block; }
    }
    @media (max-width: 600px) {
      .header-top { padding: 0 16px; height: 56px; }
      .hero-section { padding: 16px 16px 0; }
      .hero-sub { grid-template-columns: 1fr; }
      .articles-grid { grid-template-columns: 1fr; }
      .section { padding: 32px 16px; }
      .footer-top { grid-template-columns: 1fr; gap: 28px; }
      .footer-bottom { flex-direction: column; align-items: flex-start; }
    }
  </style>
</head>
<body>

  <!-- TICKER -->
  <div class="ticker-wrap">
    <div class="ticker-inner">
      <span class="ticker-item">K-DRAMA 2026 라인업 공개</span>
      <span class="ticker-item">K-POP 글로벌 투어 티켓 오픈</span>
      <span class="ticker-item">한국 영화 국제영화제 초청</span>
      <span class="ticker-item">2026 K-Culture Awards 개최 예정</span>
      <span class="ticker-item">KStarLink 매거진 오픈</span>
      <span class="ticker-item">K-DRAMA 2026 라인업 공개</span>
      <span class="ticker-item">K-POP 글로벌 투어 티켓 오픈</span>
    </div>
  </div>

  <!-- HEADER -->
  <header class="site-header">
    <div class="header-top">
      <a href="/${lang === 'en' ? 'en' : ''}" class="header-logo">
        <img src="/uploads/A_logo_600x160.png" alt="KStarLink" onerror="this.style.display='none'" />
        <span class="logo-text">KSTAR<span>LINK</span></span>
      </a>
      <div class="header-actions">
        <div class="lang-switch">
          <a href="/" class="${lang === 'ko' ? 'active' : ''}">KO</a>
          <span>/</span>
          <a href="/en" class="${lang === 'en' ? 'active' : ''}">EN</a>
        </div>
        <button class="header-search-btn" onclick="document.getElementById('search-bar').classList.toggle('open')" aria-label="검색">
          <i class="fas fa-search"></i>
        </button>
        <button class="mobile-menu-btn" onclick="document.getElementById('mobile-nav').classList.toggle('open')" aria-label="메뉴">
          <i class="fas fa-bars"></i>
        </button>
      </div>
    </div>

    <!-- DESKTOP NAV -->
    <nav class="site-nav">
      <div class="nav-inner">
        <a href="${lang === 'ko' ? '/' : '/en'}" class="nav-link all">HOME</a>
        <a href="${lang === 'ko' ? '/category/k-drama' : '/en/category/k-drama'}" class="nav-link">K-DRAMA</a>
        <a href="${lang === 'ko' ? '/category/k-movie' : '/en/category/k-movie'}" class="nav-link">K-MOVIE</a>
        <a href="${lang === 'ko' ? '/category/k-pop' : '/en/category/k-pop'}" class="nav-link">K-POP</a>
        <a href="${lang === 'ko' ? '/category/concert' : '/en/category/concert'}" class="nav-link">CONCERT</a>
        <a href="${lang === 'ko' ? '/category/news' : '/en/category/news'}" class="nav-link">NEWS</a>
        <a href="${lang === 'ko' ? '/category/column' : '/en/category/column'}" class="nav-link">COLUMN</a>
        <a href="${lang === 'ko' ? '/category/community' : '/en/category/community'}" class="nav-link">COMMUNITY</a>
      </div>
    </nav>

    <!-- MOBILE NAV -->
    <nav class="mobile-nav" id="mobile-nav">
      <a href="${lang === 'ko' ? '/' : '/en'}" class="nav-link all">HOME</a>
      <a href="${lang === 'ko' ? '/category/k-drama' : '/en/category/k-drama'}" class="nav-link">K-DRAMA</a>
      <a href="${lang === 'ko' ? '/category/k-movie' : '/en/category/k-movie'}" class="nav-link">K-MOVIE</a>
      <a href="${lang === 'ko' ? '/category/k-pop' : '/en/category/k-pop'}" class="nav-link">K-POP</a>
      <a href="${lang === 'ko' ? '/category/concert' : '/en/category/concert'}" class="nav-link">CONCERT</a>
      <a href="${lang === 'ko' ? '/category/news' : '/en/category/news'}" class="nav-link">NEWS</a>
      <a href="${lang === 'ko' ? '/category/column' : '/en/category/column'}" class="nav-link">COLUMN</a>
      <a href="${lang === 'ko' ? '/category/community' : '/en/category/community'}" class="nav-link">COMMUNITY</a>
      <div style="padding: 12px 24px; display: flex; gap: 12px;">
        <a href="/" style="font-size:12px;font-weight:700;color:var(--navy)">KO</a>
        <a href="/en" style="font-size:12px;font-weight:700;color:var(--gray-500)">EN</a>
      </div>
    </nav>
  </header>

  <!-- MAIN CONTENT -->
  <main>
    ${{ toString: () => content }}
  </main>

  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="logo-text">KSTAR<span style="color:var(--red)">LINK</span></div>
          <p class="footer-desc">
            K-드라마, K-팝, K-영화 등 한국 콘텐츠의 최신 소식과 깊이 있는 분석을 전달하는 K-컬처 전문 매거진입니다.<br/>
            A bilingual K-culture magazine covering K-drama, K-pop, and Korean film.
          </p>
          <div class="footer-sns">
            <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="Twitter/X"><i class="fab fa-x-twitter"></i></a>
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">Categories</div>
          <ul>
            <li><a href="/category/k-drama">K-Drama</a></li>
            <li><a href="/category/k-movie">K-Movie</a></li>
            <li><a href="/category/k-pop">K-POP</a></li>
            <li><a href="/category/concert">Concert</a></li>
            <li><a href="/category/news">News</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">More</div>
          <ul>
            <li><a href="/category/column">Column</a></li>
            <li><a href="/category/community">Community</a></li>
            <li><a href="/en">English</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">Info</div>
          <ul>
            <li><a href="#">소개 / About</a></li>
            <li><a href="#">문의 / Contact</a></li>
            <li><a href="#">개인정보처리방침</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 KStarLink. All rights reserved.</span>
        <div style="display:flex;gap:16px">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </div>
  </footer>

  <button id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="맨 위로">
    <i class="fas fa-chevron-up"></i>
  </button>

  <script>
    // Scroll top button
    window.addEventListener('scroll', () => {
      const btn = document.getElementById('scroll-top');
      if (window.scrollY > 400) btn.classList.add('visible');
      else btn.classList.remove('visible');
    });

    // Active nav
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && href !== '/' && href !== '/en' && path.startsWith(href)) {
        link.classList.add('active');
      }
    });
  </script>
</body>
</html>`
