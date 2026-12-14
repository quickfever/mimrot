import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  siteConfig,
  categories,
  posts,
  pages,
  commentsStore,
  subscribers,
  estimateReadingTime,
  getCategoriesWithCounts,
} from './data/content.js';
import { buildWordPressThemeZip } from './lib/wpThemeZip.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MAX_COMMENTS_PER_POST = 100;
const MAX_SUBSCRIBERS = 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f6821f"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>`;

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Security headers (iframe-safe)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.json({ limit: '16kb' }));

// Explicitly serve only public theme assets
const staticOptions = { etag: true, maxAge: '1h' };
app.use('/assets', express.static(path.join(__dirname, 'assets'), staticOptions));
app.use('/demo', express.static(path.join(__dirname, 'demo'), staticOptions));

app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});
app.get('/screenshot.png', (req, res) => {
  res.sendFile(path.join(__dirname, 'screenshot.png'));
});
app.get('/theme.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'theme.json'));
});
app.get('/favicon.svg', (req, res) => {
  res.type('image/svg+xml').setHeader('Cache-Control', 'public, max-age=86400').send(FAVICON_SVG);
});
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// Lightweight health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.3.0' });
});

// Clean WordPress Theme ZIP Download (only WP theme files under mimrot/)
app.get('/download-wp-theme', (req, res) => {
  const zipBuffer = buildWordPressThemeZip(__dirname);
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="mimrot-wp-theme-v1.3.0.zip"');
  res.setHeader('Content-Length', String(zipBuffer.length));
  res.send(zipBuffer);
});

function sanitizeWebsiteUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function getCommonViewData(req, extra = {}) {
  const categoriesWithCounts = getCategoriesWithCounts();
  const host = req.get('host');
  const permalink = host ? `${req.protocol}://${host}${req.path}` : req.path;
  return {
    site: siteConfig,
    categories: categoriesWithCounts,
    recentPosts: posts.slice(0, 4),
    currentPath: req.path,
    permalink,
    searchQuery: typeof req.query.s === 'string' ? req.query.s.trim() : '',
    activeCategory: '',
    subscribed: req.query.subscribed === '1',
    subscribeError: req.query.subscribeError === '1',
    commentPosted: req.query.commentPosted === '1',
    commentError: req.query.commentError === '1',
    isSingle: false,
    pageTitle: siteConfig.name,
    metaDescription: siteConfig.description,
    estimateReadingTime,
    ...extra,
  };
}

// Standalone interactive HTML demo shortcut
app.get('/demo', (req, res) => {
  res.redirect('/demo/');
});

// Homepage, search (?s=), random post redirect (?random=1), and pagination
app.get('/', (req, res) => {
  if (req.query.random === '1' && posts.length > 0) {
    let excludeSlug = typeof req.query.exclude === 'string' ? req.query.exclude.trim() : '';
    if (!excludeSlug) {
      const referer = req.get('referer') || '';
      const match = referer.match(/\/post\/([^/?#]+)/);
      if (match) excludeSlug = decodeURIComponent(match[1]);
    }
    const candidates = posts.length > 1 && excludeSlug
      ? posts.filter((p) => p.slug !== excludeSlug)
      : posts;
    const pool = candidates.length > 0 ? candidates : posts;
    const randomPost = pool[Math.floor(Math.random() * pool.length)];
    return res.redirect(`/post/${randomPost.slug}`);
  }

  const searchQuery = typeof req.query.s === 'string' ? req.query.s.trim().slice(0, 120) : '';
  const categorySlug = typeof req.query.category === 'string' ? req.query.category.trim() : '';

  let filteredPosts = [...posts];
  let archiveTitle = siteConfig.tagline;
  let archiveDescription = siteConfig.description;

  if (categorySlug) {
    const matchedCat = categories.find((c) => c.slug === categorySlug);
    if (matchedCat) {
      filteredPosts = filteredPosts.filter((p) => p.categories.includes(categorySlug));
      archiveTitle = `Topic: ${matchedCat.name}`;
      archiveDescription = `Articles categorized under ${matchedCat.name}.`;
    }
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.replace(/<[^>]+>/g, ' ').toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
    );
    archiveTitle = `Search results for "${searchQuery}"`;
    archiveDescription = `Found ${filteredPosts.length} matching article${filteredPosts.length === 1 ? '' : 's'}.`;
  }

  const perPage = 4;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage));
  const parsedPage = parseInt(String(req.query.page || '1'), 10);
  const currentPage = Number.isNaN(parsedPage) ? 1 : Math.min(Math.max(1, parsedPage), totalPages);
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * perPage, currentPage * perPage);

  const buildPageUrl = (pageNum) => {
    const params = new URLSearchParams();
    params.set('page', String(pageNum));
    if (searchQuery) params.set('s', searchQuery);
    if (categorySlug) params.set('category', categorySlug);
    return `/?${params.toString()}`;
  };

  res.render(
    'index',
    getCommonViewData(req, {
      posts: paginatedPosts,
      archiveTitle,
      archiveDescription,
      activeCategory: categorySlug,
      searchQuery,
      currentPage,
      totalPages,
      buildPageUrl,
      pageTitle: searchQuery
        ? `Search: ${searchQuery} — ${siteConfig.name}`
        : `${siteConfig.name} — ${siteConfig.tagline}`,
    })
  );
});

// Category Archive route
app.get('/category/:slug', (req, res) => {
  const matchedCat = categories.find((c) => c.slug === req.params.slug);
  if (!matchedCat) {
    return res.status(404).render('404', getCommonViewData(req, { pageTitle: `404 — ${siteConfig.name}` }));
  }

  const filteredPosts = posts.filter((p) => p.categories.includes(matchedCat.slug));

  res.render(
    'index',
    getCommonViewData(req, {
      posts: filteredPosts,
      archiveTitle: matchedCat.name,
      archiveDescription: `Deep dives and technical articles in ${matchedCat.name}.`,
      activeCategory: matchedCat.slug,
      currentPage: 1,
      totalPages: 1,
      buildPageUrl: (p) => `/category/${matchedCat.slug}?page=${p}`,
      pageTitle: `${matchedCat.name} — ${siteConfig.name}`,
    })
  );
});

// Single Post route (3-column layout with TOC & comments)
app.get('/post/:slug', (req, res) => {
  const postIndex = posts.findIndex((p) => p.slug === req.params.slug);
  if (postIndex === -1) {
    return res.status(404).render('404', getCommonViewData(req, { pageTitle: `404 — ${siteConfig.name}` }));
  }

  const post = posts[postIndex];
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null;
  const nextPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;
  const postCategories = post.categories
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter(Boolean);
  const comments = commentsStore.get(post.slug) || [];

  res.render(
    'single',
    getCommonViewData(req, {
      post,
      postCategories,
      prevPost,
      nextPost,
      comments,
      readingTime: estimateReadingTime(post.content),
      isSingle: true,
      pageTitle: `${post.title} — ${siteConfig.name}`,
      metaDescription: post.excerpt,
    })
  );
});

// Post a new comment (in-memory, bounded)
app.post('/post/:slug/comments', (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) {
    return res.status(404).render('404', getCommonViewData(req, { pageTitle: `404 — ${siteConfig.name}` }));
  }

  const author = String(req.body.author || '').trim().slice(0, 80);
  const email = String(req.body.email || '').trim().slice(0, 120);
  const url = sanitizeWebsiteUrl(req.body.url);
  const commentText = String(req.body.comment || '').trim().slice(0, 2000);
  const rawParentId = req.body.parentId ? Number(req.body.parentId) : null;
  const parentId = rawParentId !== null && Number.isInteger(rawParentId) && rawParentId > 0 ? rawParentId : null;

  if (!author || !EMAIL_REGEX.test(email) || !commentText) {
    return res.redirect(`/post/${post.slug}?commentError=1#respond`);
  }

  const list = commentsStore.get(post.slug) || [];
  const totalCount = list.reduce((sum, item) => sum + 1 + (item.replies ? item.replies.length : 0), 0);
  if (totalCount >= MAX_COMMENTS_PER_POST) {
    return res.redirect(`/post/${post.slug}?commentError=1#comments`);
  }

  const now = new Date();
  const dateDisplay = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const newComment = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    author,
    url,
    dateDisplay,
    content: commentText,
    replies: [],
  };

  if (parentId) {
    const parent = list.find((c) => c.id === parentId);
    if (parent) {
      parent.replies = parent.replies || [];
      parent.replies.push(newComment);
    } else {
      list.push(newComment);
    }
  } else {
    list.push(newComment);
  }

  commentsStore.set(post.slug, list);
  res.redirect(`/post/${post.slug}?commentPosted=1#comment-${newComment.id}`);
});

// Standard Page route
app.get('/page/:slug', (req, res) => {
  const page = pages[req.params.slug];
  if (!page) {
    return res.status(404).render('404', getCommonViewData(req, { pageTitle: `404 — ${siteConfig.name}` }));
  }

  res.render(
    'page',
    getCommonViewData(req, {
      page,
      isSingle: true,
      pageTitle: `${page.title} — ${siteConfig.name}`,
    })
  );
});

// Newsletter subscription route (in-memory, bounded)
app.post('/subscribe', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 160);
  if (!EMAIL_REGEX.test(email)) {
    return res.redirect('/?subscribeError=1');
  }
  if (subscribers.size < MAX_SUBSCRIBERS) {
    subscribers.add(email);
  }
  res.redirect('/?subscribed=1');
});

// 404 Catch-All
app.use((req, res) => {
  res.status(404).render('404', getCommonViewData(req, { pageTitle: `Page Not Found — ${siteConfig.name}` }));
});

// Express Error Handler (never leaks stack traces)
app.use((err, req, res, _next) => {
  const status = err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
  console.error(`[Mimrot] Request error (${status}):`, err?.message || 'Unexpected error');
  if (req.path.startsWith('/api/')) {
    return res.status(status).json({ error: status === 400 ? 'Invalid request payload' : 'Internal server error' });
  }
  res.status(status).render('404', getCommonViewData(req, { pageTitle: `Error ${status} — ${siteConfig.name}` }));
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mimrot server running at http://0.0.0.0:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
