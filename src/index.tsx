import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { html } from 'hono/html'
import { layout } from './layout'
import {
  articles, categories,
  getArticleBySlug, getArticlesByCategory,
  getFeaturedArticles, getCategoryBySlug, formatDate
} from './data'

const app = new Hono()

// Static files
app.use('/uploads/*', serveStatic({ root: './' }))

// ── Helpers ─────────────────────────────────────────

function catName(slug: string, lang: 'ko' | 'en') {
  const cat = getCategoryBySlug(slug)
  return cat ? cat.name[lang] : slug.toUpperCase()
}

function articleCard(a: typeof articles[0], lang: 'ko' | 'en', basePath = '') {
  return `
  <article class="article-card" onclick="location.href='${basePath}/article/${a.slug}'">
    <div class="card-thumb">
      <img src="${a.thumbnail}" alt="${a.title[lang]}" loading="lazy" />
      <span class="card-cat">${catName(a.category, lang)}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${a.title[lang]}</h3>
      <p class="card-excerpt">${a.excerpt[lang]}</p>
      <div class="card-meta">
        <span>${a.author}</span>
        <span class="dot"></span>
        <span>${formatDate(a.date, lang)}</span>
      </div>
    </div>
  </article>`
}

function renderMarkdown(md: string): string {
  return md
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^(\d+\..+)(\n\d+\..+)*/gm, (m) => {
      const items = m.split('\n').filter(Boolean)
      return '<ol>' + items.map(i => `<li>${i.replace(/^\d+\.\s*/, '')}</li>`).join('') + '</ol>'
    })
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gms, (m) => m.includes('<ol>') ? m : `<ul>${m}</ul>`)
    .split('\n\n')
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => p.startsWith('<') ? p : `<p>${p}</p>`)
    .join('\n')
}

// ── HOME (KO) ───────────────────────────────────────
app.get('/', (c) => {
  const lang: 'ko' = 'ko'
  const featured = getFeaturedArticles()
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const hero = featured[0]
  const sub1 = featured[1] || latest[1]
  const sub2 = latest[2]

  const content = `
  <!-- HERO -->
  <section class="hero-section">
    <div class="hero-grid">
      <a href="/article/${hero.slug}" class="hero-main">
        <img src="${hero.thumbnail}" alt="${hero.title[lang]}" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <span class="hero-cat-badge">${catName(hero.category, lang)}</span>
          <h2 class="hero-title">${hero.title[lang]}</h2>
          <div class="hero-meta">${hero.author} · ${formatDate(hero.date, lang)}</div>
        </div>
      </a>
      <div class="hero-sub">
        ${sub1 ? `<a href="/article/${sub1.slug}" class="hero-sub-item">
          <img src="${sub1.thumbnail}" alt="${sub1.title[lang]}" />
          <div class="hero-overlay"></div>
          <div class="hero-sub-content">
            <span class="hero-cat-badge">${catName(sub1.category, lang)}</span>
            <div class="hero-sub-title">${sub1.title[lang]}</div>
          </div>
        </a>` : ''}
        ${sub2 ? `<a href="/article/${sub2.slug}" class="hero-sub-item">
          <img src="${sub2.thumbnail}" alt="${sub2.title[lang]}" />
          <div class="hero-overlay"></div>
          <div class="hero-sub-content">
            <span class="hero-cat-badge">${catName(sub2.category, lang)}</span>
            <div class="hero-sub-title">${sub2.title[lang]}</div>
          </div>
        </a>` : ''}
      </div>
    </div>
  </section>

  <!-- LATEST ARTICLES -->
  <section class="section">
    <div class="section-header">
      <h2 class="section-title">최신 <span>기사</span></h2>
      <a href="/all" class="section-more">전체 보기 <i class="fas fa-arrow-right"></i></a>
    </div>
    <div class="articles-grid">
      ${latest.slice(0, 6).map(a => articleCard(a, lang)).join('')}
    </div>
  </section>

  <!-- CATEGORY STRIPS -->
  ${['k-pop', 'k-drama'].map(catSlug => {
    const catArticles = getArticlesByCategory(catSlug).slice(0, 3)
    if (!catArticles.length) return ''
    return `
  <section class="section" style="padding-top:0">
    <div class="section-header">
      <h2 class="section-title">${catName(catSlug, lang)}</h2>
      <a href="/category/${catSlug}" class="section-more">더 보기 <i class="fas fa-arrow-right"></i></a>
    </div>
    <div class="articles-grid">
      ${catArticles.map(a => articleCard(a, lang)).join('')}
    </div>
  </section>`
  }).join('')}
  `

  return c.html(String(layout(content, 'ko', 'KStarLink', 'K-컬처 매거진 — K-드라마, K-팝, K-영화 최신 소식')))
})

// ── HOME (EN) ───────────────────────────────────────
app.get('/en', (c) => {
  const lang: 'en' = 'en'
  const featured = getFeaturedArticles()
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const hero = featured[0]
  const sub1 = featured[1] || latest[1]
  const sub2 = latest[2]

  const content = `
  <section class="hero-section">
    <div class="hero-grid">
      <a href="/en/article/${hero.slug}" class="hero-main">
        <img src="${hero.thumbnail}" alt="${hero.title[lang]}" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <span class="hero-cat-badge">${catName(hero.category, lang)}</span>
          <h2 class="hero-title">${hero.title[lang]}</h2>
          <div class="hero-meta">${hero.author} · ${formatDate(hero.date, lang)}</div>
        </div>
      </a>
      <div class="hero-sub">
        ${sub1 ? `<a href="/en/article/${sub1.slug}" class="hero-sub-item">
          <img src="${sub1.thumbnail}" alt="${sub1.title[lang]}" />
          <div class="hero-overlay"></div>
          <div class="hero-sub-content">
            <span class="hero-cat-badge">${catName(sub1.category, lang)}</span>
            <div class="hero-sub-title">${sub1.title[lang]}</div>
          </div>
        </a>` : ''}
        ${sub2 ? `<a href="/en/article/${sub2.slug}" class="hero-sub-item">
          <img src="${sub2.thumbnail}" alt="${sub2.title[lang]}" />
          <div class="hero-overlay"></div>
          <div class="hero-sub-content">
            <span class="hero-cat-badge">${catName(sub2.category, lang)}</span>
            <div class="hero-sub-title">${sub2.title[lang]}</div>
          </div>
        </a>` : ''}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2 class="section-title">Latest <span>Articles</span></h2>
      <a href="/en/all" class="section-more">View All <i class="fas fa-arrow-right"></i></a>
    </div>
    <div class="articles-grid">
      ${latest.slice(0, 6).map(a => articleCard(a, lang, '/en')).join('')}
    </div>
  </section>

  ${['k-pop', 'k-drama'].map(catSlug => {
    const catArticles = getArticlesByCategory(catSlug).slice(0, 3)
    if (!catArticles.length) return ''
    return `
  <section class="section" style="padding-top:0">
    <div class="section-header">
      <h2 class="section-title">${catName(catSlug, lang)}</h2>
      <a href="/en/category/${catSlug}" class="section-more">More <i class="fas fa-arrow-right"></i></a>
    </div>
    <div class="articles-grid">
      ${catArticles.map(a => articleCard(a, lang, '/en')).join('')}
    </div>
  </section>`
  }).join('')}
  `

  return c.html(String(layout(content, 'en', 'KStarLink', 'K-Culture Magazine — K-Drama, K-Pop, Korean Film')))
})

// ── CATEGORY PAGES ──────────────────────────────────
app.get('/category/:slug', (c) => {
  const slug = c.req.param('slug')
  const lang: 'ko' = 'ko'
  const cat = getCategoryBySlug(slug)
  const catArticles = getArticlesByCategory(slug)

  const content = `
  <div class="breadcrumb">
    <a href="/">홈</a>
    <span>›</span>
    <span>${cat?.name.ko || slug}</span>
  </div>
  <div class="page-header">
    <div class="page-header-inner">
      <span class="page-header-badge">Category</span>
      <h1 class="page-header-title">${cat?.name.ko || slug.toUpperCase()}</h1>
      <p class="page-header-desc">KStarLink의 ${cat?.name.ko || slug} 관련 최신 기사를 만나보세요.</p>
    </div>
  </div>
  <section class="section">
    ${catArticles.length
      ? `<div class="articles-grid">${catArticles.map(a => articleCard(a, lang)).join('')}</div>`
      : `<div style="text-align:center;padding:80px 0;color:var(--gray-500)">
          <i class="fas fa-newspaper" style="font-size:48px;margin-bottom:16px;opacity:0.3"></i>
          <p>아직 기사가 없습니다.</p>
        </div>`
    }
  </section>`

  return c.html(String(layout(content, 'ko', cat?.name.ko || slug, `KStarLink ${cat?.name.ko} 기사`)))
})

app.get('/en/category/:slug', (c) => {
  const slug = c.req.param('slug')
  const lang: 'en' = 'en'
  const cat = getCategoryBySlug(slug)
  const catArticles = getArticlesByCategory(slug)

  const content = `
  <div class="breadcrumb">
    <a href="/en">Home</a>
    <span>›</span>
    <span>${cat?.name.en || slug.toUpperCase()}</span>
  </div>
  <div class="page-header">
    <div class="page-header-inner">
      <span class="page-header-badge">Category</span>
      <h1 class="page-header-title">${cat?.name.en || slug.toUpperCase()}</h1>
      <p class="page-header-desc">Explore the latest ${cat?.name.en || slug} articles from KStarLink.</p>
    </div>
  </div>
  <section class="section">
    ${catArticles.length
      ? `<div class="articles-grid">${catArticles.map(a => articleCard(a, lang, '/en')).join('')}</div>`
      : `<div style="text-align:center;padding:80px 0;color:var(--gray-500)">
          <i class="fas fa-newspaper" style="font-size:48px;margin-bottom:16px;opacity:0.3"></i>
          <p>No articles yet.</p>
        </div>`
    }
  </section>`

  return c.html(String(layout(content, 'en', cat?.name.en || slug, `KStarLink ${cat?.name.en} Articles`)))
})

// ── ALL ARTICLES ─────────────────────────────────────
app.get('/all', (c) => {
  const lang: 'ko' = 'ko'
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const content = `
  <div class="breadcrumb"><a href="/">홈</a><span>›</span><span>전체 기사</span></div>
  <div class="page-header">
    <div class="page-header-inner">
      <span class="page-header-badge">ALL</span>
      <h1 class="page-header-title">전체 기사</h1>
    </div>
  </div>
  <section class="section">
    <div class="articles-grid">
      ${latest.map(a => articleCard(a, lang)).join('')}
    </div>
  </section>`
  return c.html(String(layout(content, 'ko', '전체 기사')))
})

app.get('/en/all', (c) => {
  const lang: 'en' = 'en'
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const content = `
  <div class="breadcrumb"><a href="/en">Home</a><span>›</span><span>All Articles</span></div>
  <div class="page-header">
    <div class="page-header-inner">
      <span class="page-header-badge">ALL</span>
      <h1 class="page-header-title">All Articles</h1>
    </div>
  </div>
  <section class="section">
    <div class="articles-grid">
      ${latest.map(a => articleCard(a, lang, '/en')).join('')}
    </div>
  </section>`
  return c.html(String(layout(content, 'en', 'All Articles')))
})

// ── ARTICLE DETAIL (KO) ──────────────────────────────
app.get('/article/:slug', (c) => {
  const slug = c.req.param('slug')
  const lang: 'ko' = 'ko'
  const article = getArticleBySlug(slug)
  if (!article) return c.html(String(layout('<div class="section" style="text-align:center;padding:100px 24px"><h1>404</h1><p>기사를 찾을 수 없습니다.</p><a href="/" style="color:var(--red)">홈으로</a></div>', 'ko', '404')), 404)

  const related = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3)
  const bodyHtml = renderMarkdown(article.content[lang])

  const content = `
  <div class="breadcrumb">
    <a href="/">홈</a><span>›</span>
    <a href="/category/${article.category}">${catName(article.category, lang)}</a>
    <span>›</span><span>${article.title[lang].substring(0, 30)}…</span>
  </div>

  <div class="article-detail">
    <div class="article-detail-header">
      <a href="/category/${article.category}" class="article-detail-cat">${catName(article.category, lang)}</a>
      <h1 class="article-detail-title">${article.title[lang]}</h1>
      <div class="article-detail-meta">
        <span><i class="fas fa-user" style="margin-right:6px;font-size:11px"></i>${article.author}</span>
        <span>·</span>
        <span><i class="fas fa-calendar" style="margin-right:6px;font-size:11px"></i>${formatDate(article.date, lang)}</span>
        <span>·</span>
        <a href="/en/article/${article.slug}" style="color:var(--red);font-size:11px;font-weight:700">EN →</a>
      </div>
    </div>
    <img class="article-detail-thumb" src="${article.thumbnail}" alt="${article.title[lang]}" />
    <div class="article-detail-body">${bodyHtml}</div>
    <div class="article-tags">
      ${article.tags.map(t => `<span class="tag-chip">#${t}</span>`).join('')}
    </div>
  </div>

  ${related.length ? `
  <div class="related-section">
    <div class="related-inner">
      <div class="section-header" style="margin-bottom:24px">
        <h2 class="section-title">관련 <span>기사</span></h2>
      </div>
      <div class="articles-grid">
        ${related.map(a => articleCard(a, lang)).join('')}
      </div>
    </div>
  </div>` : ''}`

  return c.html(String(layout(content, 'ko', article.title[lang], article.excerpt[lang], article.thumbnail)))
})

// ── ARTICLE DETAIL (EN) ──────────────────────────────
app.get('/en/article/:slug', (c) => {
  const slug = c.req.param('slug')
  const lang: 'en' = 'en'
  const article = getArticleBySlug(slug)
  if (!article) return c.html(String(layout('<div class="section" style="text-align:center;padding:100px 24px"><h1>404</h1><p>Article not found.</p><a href="/en" style="color:var(--red)">Go Home</a></div>', 'en', '404')), 404)

  const related = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3)
  const bodyHtml = renderMarkdown(article.content[lang])

  const content = `
  <div class="breadcrumb">
    <a href="/en">Home</a><span>›</span>
    <a href="/en/category/${article.category}">${catName(article.category, lang)}</a>
    <span>›</span><span>${article.title[lang].substring(0, 30)}…</span>
  </div>

  <div class="article-detail">
    <div class="article-detail-header">
      <a href="/en/category/${article.category}" class="article-detail-cat">${catName(article.category, lang)}</a>
      <h1 class="article-detail-title">${article.title[lang]}</h1>
      <div class="article-detail-meta">
        <span><i class="fas fa-user" style="margin-right:6px;font-size:11px"></i>${article.author}</span>
        <span>·</span>
        <span><i class="fas fa-calendar" style="margin-right:6px;font-size:11px"></i>${formatDate(article.date, lang)}</span>
        <span>·</span>
        <a href="/article/${article.slug}" style="color:var(--red);font-size:11px;font-weight:700">KO →</a>
      </div>
    </div>
    <img class="article-detail-thumb" src="${article.thumbnail}" alt="${article.title[lang]}" />
    <div class="article-detail-body">${bodyHtml}</div>
    <div class="article-tags">
      ${article.tags.map(t => `<span class="tag-chip">#${t}</span>`).join('')}
    </div>
  </div>

  ${related.length ? `
  <div class="related-section">
    <div class="related-inner">
      <div class="section-header" style="margin-bottom:24px">
        <h2 class="section-title">Related <span>Articles</span></h2>
      </div>
      <div class="articles-grid">
        ${related.map(a => articleCard(a, lang, '/en')).join('')}
      </div>
    </div>
  </div>` : ''}`

  return c.html(String(layout(content, 'en', article.title[lang], article.excerpt[lang], article.thumbnail)))
})

// ── API ──────────────────────────────────────────────
app.get('/api/articles', (c) => c.json(articles))
app.get('/api/categories', (c) => c.json(categories))
app.get('/api/articles/:slug', (c) => {
  const a = getArticleBySlug(c.req.param('slug'))
  return a ? c.json(a) : c.json({ error: 'Not found' }, 404)
})

export default app
