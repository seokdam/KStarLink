// KStarLink Magazine - Content Data

export interface Article {
  id: number;
  slug: string;
  title: { ko: string; en: string };
  excerpt: { ko: string; en: string };
  content: { ko: string; en: string };
  category: string;
  tags: string[];
  thumbnail: string;
  date: string;
  author: string;
  featured?: boolean;
}

export interface Category {
  slug: string;
  name: { ko: string; en: string };
  color: string;
}

export const categories: Category[] = [
  { slug: 'k-drama', name: { ko: 'K-드라마', en: 'K-DRAMA' }, color: '#DD183B' },
  { slug: 'k-movie', name: { ko: 'K-영화', en: 'K-MOVIE' }, color: '#0F172A' },
  { slug: 'k-pop', name: { ko: 'K-POP', en: 'K-POP' }, color: '#7C3AED' },
  { slug: 'concert', name: { ko: '콘서트', en: 'CONCERT' }, color: '#D97706' },
  { slug: 'news', name: { ko: '뉴스', en: 'NEWS' }, color: '#059669' },
  { slug: 'column', name: { ko: '칼럼', en: 'COLUMN' }, color: '#2563EB' },
  { slug: 'community', name: { ko: '커뮤니티', en: 'COMMUNITY' }, color: '#DB2777' },
];

export const articles: Article[] = [
  {
    id: 1476,
    slug: 'how-to-read-kpop-comeback-teaser-timeline',
    title: {
      ko: '컴백 티저 타임라인 읽는 법: K-팝 프로모션 일정이 의미하는 것',
      en: 'How to Read a K-pop Comeback Teaser Timeline (and What Each Drop Really Means)'
    },
    excerpt: {
      ko: '컴백은 단순히 음원 발매일이 아닙니다. 포스터·티저·트랙리스트·메들리·MV 티저·쇼케이스가 순서대로 공개되며, 각 단계는 다른 감정과 기대를 겨냥합니다.',
      en: 'In K-pop, a comeback rarely begins on release day. It unfolds as a paced story over two to four weeks, with each content drop targeting specific emotional beats.'
    },
    content: {
      ko: `## 한눈에 보는 컴백 타임라인

컴백은 '음원이 나오는 날'만이 아니라 그 전후 2~4주에 걸친 메시지 설계입니다. 포스터·티저·트랙리스트·메들리·MV 티저·쇼케이스가 순서대로 공개되며, 각 단계는 다른 감정과 기대를 겨냥합니다.

## 단계별로 무엇을 의미하나

**1. 컴백 공지 / 일정 공개 (D-21~28)**
"컴백 확정"이라는 사실 자체가 뉴스. 팬덤과 미디어의 초기 관심을 확보하는 단계입니다.

**2. 콘셉트 포토 / 티저 이미지 (D-14~21)**
시각적 세계관을 처음으로 드러냅니다. 색감, 의상, 분위기가 앨범의 전체 톤을 암시합니다.

**3. 트랙리스트 공개 (D-7~14)**
수록곡 제목만으로도 팬들은 앨범 방향성을 추측하기 시작합니다.

**4. MV 티저 (D-3~7)**
30초~1분 분량의 영상으로 타이틀곡의 훅을 미리 들려줍니다. 스트리밍 플랫폼 사전 저장 유도와 맞물립니다.

**5. 앨범 발매 + MV 공개 (D-Day)**
공식 활동 시작. 음악방송 출연, 팬사인회, 쇼케이스가 이어집니다.

## 왜 이 구조가 중요한가

각 단계는 단순한 홍보가 아닙니다. 팬덤 참여도를 측정하고, 음원 차트 성적을 최적화하며, 글로벌 미디어 노출을 극대화하는 정교한 마케팅 시스템입니다.`,
      en: `## The comeback is a narrative, not just a release date

In K-pop, a comeback rarely begins on release day. It unfolds as a paced story over two to four weeks, with each content drop targeting specific emotional beats and audience segments.

## What each phase signals

**Phase 1: Comeback announcement (D-21 to D-28)**
The confirmation itself is news. This phase captures initial media attention and sets fan anticipation in motion.

**Phase 2: Concept photos / teaser images (D-14 to D-21)**
Visual world-building begins. Color palette, styling, and mood hint at the album's overall tone and concept direction.

**Phase 3: Track list reveal (D-7 to D-14)**
Song titles alone generate speculation. Fans analyze word choices for thematic clues before a single note is heard.

**Phase 4: MV teaser (D-3 to D-7)**
A 30-to-60-second preview delivers the hook and visual signature of the title track, timed to drive pre-saves on streaming platforms.

**Phase 5: Release day (D-Day)**
Full MV drops simultaneously with the album. Music show performances, showcases, and fan sign events follow in the weeks after.

## Why the structure matters

Each phase isn't just promotion — it's a data point. Engagement metrics at every stage inform real-time adjustments to the marketing strategy.`
    },
    category: 'k-pop',
    tags: ['컴백', '티저', 'K-POP', '마케팅'],
    thumbnail: '/uploads/NEWS-01_ko_comeback-teaser-timeline-explained.jpg',
    date: '2026-02-08',
    author: 'KStarLink Editorial',
    featured: true
  },
  {
    id: 1451,
    slug: 'k-pop-guide-comeback-teaser-terms',
    title: {
      ko: 'K-POP 입문 가이드: 컴백·티저·타이틀곡 용어 한 번에 정리',
      en: 'K-POP Beginner\'s Guide: Comeback, Teaser, Title Track — All Terms Explained'
    },
    excerpt: {
      ko: 'K-POP은 컴백을 중심으로 티저→타이틀곡→음악방송/콘텐츠→팬활동이 한 사이클로 돌아갑니다. 아래 용어만 알면 공지/기사/팬 커뮤니티를 훨씬 편하게 읽을 수 있어요.',
      en: 'K-POP revolves around comebacks — a cycle of teasers, title tracks, music shows, and fan activities. Learn the key terms to navigate announcements, articles, and fan communities.'
    },
    content: {
      ko: `## K-POP 핵심 용어 사전

### 컴백 (Comeback)
새 앨범/싱글로 활동을 시작하는 것. 보통은 정기적인 신곡 활동 전반을 의미합니다.

### 타이틀곡 (Title Track)
앨범의 대표곡. 뮤직비디오 제작과 음악방송 활동의 중심이 됩니다.

### 티저 (Teaser)
정식 공개 전에 미리 공개하는 짧은 영상·이미지. 팬들의 기대감을 높이는 역할을 합니다.

### 쇼케이스 (Showcase)
컴백에 맞춰 진행하는 소규모 공연 및 미디어 행사.

### 음악방송 (Music Show)
뮤직뱅크, 인기가요, 엠카운트다운 등 지상파/케이블 음악 순위 프로그램.

### 팬사인회 (Fan Sign Event)
팬들과 직접 만나 CD에 사인해주는 행사.

### 챌린지 (Challenge)
SNS에서 팬들이 따라하는 댄스·밈 캠페인.

## 컴백 사이클 한눈에 보기

1. **컴백 공지** → 2. **콘셉트 포토** → 3. **트랙리스트** → 4. **MV 티저** → 5. **발매 + MV** → 6. **음악방송 활동** → 7. **팬사인회/콘서트**`,
      en: `## K-POP Key Terms Dictionary

### Comeback
The start of a new promotional cycle with a new album or single release.

### Title Track
The lead single representing the album, featuring a music video and music show performances.

### Teaser
Short preview video or image released before the official content to build anticipation.

### Showcase
A small-scale performance and media event held around the comeback date.

### Music Show
Weekly music ranking programs like Music Bank, Inkigayo, or M Countdown where artists perform.

### Fan Sign Event
An intimate event where artists sign CDs and interact directly with fans.

### Challenge
A dance or meme campaign designed for fans to recreate and share on social media.

## The Comeback Cycle at a Glance

1. **Announcement** → 2. **Concept Photos** → 3. **Track List** → 4. **MV Teaser** → 5. **Release + MV** → 6. **Music Shows** → 7. **Fan Events/Concerts**`
    },
    category: 'k-pop',
    tags: ['K-POP', '입문', '용어', '가이드'],
    thumbnail: '/uploads/NEWS-01_en_how-to-read-kpop-comeback-teaser-timeline.jpg',
    date: '2026-02-07',
    author: 'KStarLink Editorial',
    featured: true
  },
  {
    id: 3,
    slug: 'kstarlink-about',
    title: {
      ko: 'KStarLink: K-컬처를 세계와 잇다',
      en: 'KStarLink: Connecting K-Culture with the World'
    },
    excerpt: {
      ko: 'KStarLink는 K-드라마, K-팝, K-영화 등 한국 콘텐츠의 최신 소식과 깊이 있는 분석을 한국어와 영어로 전달하는 K-컬처 매거진입니다.',
      en: 'KStarLink is a bilingual K-culture magazine delivering the latest news and in-depth analysis of K-drama, K-pop, and Korean film in both Korean and English.'
    },
    content: {
      ko: `## KStarLink 소개

KStarLink는 K-드라마, K-팝, K-영화 등 한국 콘텐츠의 최신 소식과 깊이 있는 분석을 한국어와 영어로 전달하는 K-컬처 전문 매거진입니다.

## 우리가 다루는 것

- **K-드라마**: 최신 드라마 리뷰, 배우 인터뷰, 제작 비화
- **K-POP**: 컴백 분석, 아티스트 소식, 산업 트렌드
- **K-영화**: 개봉작 리뷰, 감독 인터뷰, 영화제 소식
- **콘서트**: 공연 리뷰, 투어 일정, 티켓 정보
- **커뮤니티**: 팬 문화, 이슈 토론`,
      en: `## About KStarLink

KStarLink is a bilingual K-culture magazine delivering the latest news and in-depth analysis of Korean content including K-drama, K-pop, and Korean film.

## What We Cover

- **K-Drama**: Latest drama reviews, actor interviews, behind-the-scenes
- **K-POP**: Comeback analysis, artist news, industry trends
- **K-Movie**: New release reviews, director interviews, festival coverage
- **Concert**: Performance reviews, tour schedules, ticket information
- **Community**: Fan culture, issue discussions`
    },
    category: 'news',
    tags: ['KStarLink', '소개', '매거진'],
    thumbnail: '/uploads/kstarlink-logo.png',
    date: '2026-02-01',
    author: 'KStarLink',
    featured: false
  },
  {
    id: 4,
    slug: 'k-drama-2026-preview',
    title: {
      ko: '2026년 상반기 기대작 K-드라마 총정리',
      en: '2026 First Half K-Drama Preview: Most Anticipated Shows'
    },
    excerpt: {
      ko: '2026년 상반기를 장식할 기대작 K-드라마들을 한눈에 정리했습니다. 넷플릭스부터 지상파까지, 놓치면 안 될 작품들을 소개합니다.',
      en: 'A comprehensive look at the most anticipated K-dramas set to air in the first half of 2026, from Netflix originals to major network productions.'
    },
    content: {
      ko: `## 2026 상반기 K-드라마 기대작

한국 드라마는 글로벌 스트리밍 플랫폼과 함께 그 영향력이 더욱 커졌습니다. 2026년 상반기에도 다양한 장르의 기대작들이 줄줄이 대기 중입니다.

## 장르별 기대작

### 로맨스/멜로
치밀한 감정 묘사와 세련된 영상미로 글로벌 팬들의 마음을 사로잡을 작품들이 준비되어 있습니다.

### 스릴러/미스터리
반전에 반전을 거듭하는 한국식 미스터리 장르는 2025년에 이어 2026년에도 강세를 보일 전망입니다.

### 시대극/사극
한국의 역사와 문화를 배경으로 한 웅장한 스케일의 사극들도 기대를 모으고 있습니다.

## 주요 스트리밍 플랫폼

- **넷플릭스**: 글로벌 동시 공개 오리지널 시리즈
- **디즈니+**: 한국 오리지널 콘텐츠 확대
- **KBS/MBC/SBS**: 전통적인 지상파 드라마의 귀환`,
      en: `## 2026 First Half K-Drama Preview

Korean dramas have expanded their global influence alongside major streaming platforms. The first half of 2026 promises a diverse lineup across multiple genres.

## By Genre

### Romance/Melodrama
Works with intricate emotional storytelling and sophisticated cinematography are set to capture global audiences.

### Thriller/Mystery
Korean mystery dramas with twist-heavy narratives are expected to continue their dominance from 2025.

### Historical Drama
Grand-scale period pieces showcasing Korean history and culture are generating significant anticipation.

## Major Streaming Platforms

- **Netflix**: Global simultaneous release original series
- **Disney+**: Expanding Korean original content
- **KBS/MBC/SBS**: Return of traditional network drama excellence`
    },
    category: 'k-drama',
    tags: ['K-드라마', '2026', '프리뷰', '넷플릭스'],
    thumbnail: '/uploads/hero-bg-01.jpg',
    date: '2026-02-10',
    author: 'KStarLink Editorial',
    featured: true
  },
  {
    id: 5,
    slug: 'concert-guide-2026',
    title: {
      ko: '2026 K-POP 콘서트 가이드: 전 세계 투어 일정 총정리',
      en: '2026 K-POP Concert Guide: Global Tour Schedule Roundup'
    },
    excerpt: {
      ko: '2026년 전 세계를 누빌 K-POP 아티스트들의 콘서트 투어 일정을 정리했습니다. 아시아부터 북미, 유럽까지 글로벌 K-POP의 현주소를 확인해보세요.',
      en: 'A comprehensive roundup of K-POP artist concert tours set to span the globe in 2026, from Asia to North America and Europe.'
    },
    content: {
      ko: `## 2026 K-POP 글로벌 투어 가이드

K-POP 콘서트는 더 이상 아시아만의 문화가 아닙니다. 2026년에는 더욱 많은 아티스트들이 전 세계 팬들을 직접 만날 예정입니다.

## 지역별 투어 하이라이트

### 아시아 투어
서울, 도쿄, 방콕, 마닐라 등 아시아 주요 도시를 아우르는 투어들이 예정되어 있습니다.

### 북미 투어
LA, 뉴욕, 시카고, 토론토 등 북미 대도시의 대형 아레나 공연이 기대됩니다.

### 유럽 투어
런던, 파리, 베를린 등 유럽 주요 도시에서도 K-POP 팬들을 만날 수 있을 전망입니다.

## 티켓 구매 팁

1. 공식 팬클럽 프리세일 활용
2. 신뢰할 수 있는 공식 판매처 이용
3. 암표 주의 및 가격 비교
4. 이른 예매로 좋은 좌석 확보`,
      en: `## 2026 K-POP Global Tour Guide

K-POP concerts are no longer just an Asian phenomenon. In 2026, more artists than ever are planning to meet fans around the world in person.

## Regional Tour Highlights

### Asia Tour
Tours spanning major Asian cities including Seoul, Tokyo, Bangkok, and Manila are scheduled.

### North America Tour
Large arena performances in major North American cities like LA, New York, Chicago, and Toronto are anticipated.

### Europe Tour
European fans in London, Paris, Berlin, and other major cities can expect K-POP visits this year.

## Ticket Buying Tips

1. Utilize official fan club pre-sales
2. Purchase only from trusted official outlets
3. Beware of scalpers and compare prices
4. Book early for better seats`
    },
    category: 'concert',
    tags: ['콘서트', '투어', '2026', 'K-POP'],
    thumbnail: '/uploads/co-working-space-social.jpg',
    date: '2026-02-12',
    author: 'KStarLink Editorial',
    featured: false
  },
  {
    id: 6,
    slug: 'k-movie-awards-2025-review',
    title: {
      ko: '2025 한국 영화 결산: 수상의 계절이 남긴 것들',
      en: '2025 Korean Film Year in Review: What the Awards Season Left Behind'
    },
    excerpt: {
      ko: '2025년 한국 영화는 국내외 영화제에서 다시 한번 존재감을 드러냈습니다. 주요 수상작들과 함께 2025년 한국 영화계의 흐름을 돌아봅니다.',
      en: 'Korean cinema made its presence felt at domestic and international film festivals throughout 2025. A look back at major award winners and the trends that shaped the year.'
    },
    content: {
      ko: `## 2025 한국 영화 결산

2025년 한국 영화는 다양한 장르에서 두각을 나타내며 글로벌 영화계에서 확고한 입지를 다졌습니다.

## 주요 수상 및 화제작

### 국제 영화제
칸, 베니스, 베를린 등 3대 영화제에서 한국 영화는 꾸준히 초청과 수상의 영예를 안았습니다.

### 국내 영화제
청룡영화상, 백상예술대상 등 권위 있는 국내 영화제에서도 다양한 작품들이 조명을 받았습니다.

## 장르별 트렌드

2025년 한국 영화는 장르의 경계를 허무는 혼합 장르물의 강세가 특징이었습니다. 사회적 메시지를 담은 오락 영화부터 실험적인 독립 영화까지 다양한 스펙트럼을 보여주었습니다.

## 2026년을 향해

2025년의 성과를 바탕으로 2026년 한국 영화계는 더욱 다양한 시도와 도전을 이어갈 것으로 기대됩니다.`,
      en: `## 2025 Korean Film Year in Review

Korean cinema established a firm position in the global film landscape in 2025, excelling across diverse genres.

## Major Awards and Highlights

### International Film Festivals
Korean films continued to receive invitations and honors at the top three festivals: Cannes, Venice, and Berlin.

### Domestic Film Awards
A variety of films were celebrated at prestigious domestic ceremonies including the Blue Dragon Film Awards and Baeksang Arts Awards.

## Genre Trends

2025 was characterized by the strength of genre-blending films that break down traditional boundaries — from socially conscious entertainment to experimental independent cinema.

## Looking Ahead to 2026

Building on 2025's achievements, Korean cinema is expected to continue pursuing diverse approaches and bold new directions in 2026.`
    },
    category: 'k-movie',
    tags: ['K-영화', '2025', '결산', '영화제'],
    thumbnail: '/uploads/about-bg.jpg',
    date: '2026-02-05',
    author: 'KStarLink Editorial',
    featured: false
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter(a => a.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter(a => a.featured);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function formatDate(dateStr: string, lang: string = 'ko'): string {
  const date = new Date(dateStr);
  if (lang === 'ko') {
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  }
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
