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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Explicitly serve only public theme assets (CSS, JS, demo, screenshot)
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/demo', express.static(path.join(__dirname, 'demo')));
app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});
app.get('/screenshot.png', (req, res) => {
  res.sendFile(path.join(__dirname, 'screenshot.png'));
});
app.get('/theme.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'theme.json'));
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
  return {
    site: siteConfig,
    categories: categoriesWithCounts,
    recentPosts: posts.slice(0, 4),
    currentPath: req.path,
    searchQuery: typeof req.query.s === 'string' ? req.query.s : '',
    activeCategory: '',
    subscribed: req.query.subscribed === '1',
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
    const randomPost = posts[Math.floor(Math.random() * posts.length)];
    return res.redirect(`/post/${randomPost.slug}`);
  }

  const searchQuery = typeof req.query.s === 'string' ? req.query.s.trim() : '';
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
        p.content.toLowerCase().includes(q) ||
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
      pageTitle: searchQuery ? `Search: ${searchQuery} — ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`,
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

// Post a new comment (in-memory)
app.post('/post/:slug/comments', (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) {
    return res.status(404).render('404', getCommonViewData(req, { pageTitle: `404 — ${siteConfig.name}` }));
  }

  const author = String(req.body.author || '').trim().slice(0, 80);
  const email = String(req.body.email || '').trim().slice(0, 120);
  const url = sanitizeWebsiteUrl(req.body.url);
  const commentText = String(req.body.comment || '').trim().slice(0, 2000);
  const parentId = req.body.parentId ? parseInt(String(req.body.parentId), 10) : null;

  if (!author || !email || !commentText) {
    return res.redirect(`/post/${post.slug}#comments`);
  }

  const list = commentsStore.get(post.slug) || [];
  const now = new Date();
  const dateDisplay = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const newComment = {
    id: Date.now(),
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
  res.redirect(`/post/${post.slug}#comments`);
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

// Newsletter subscription route (in-memory)
app.post('/subscribe', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 160);
  if (email && email.includes('@')) {
    subscribers.add(email);
  }
  res.redirect('/?subscribed=1');
});

// 404 Catch-All
app.use((req, res) => {
  res.status(404).render('404', getCommonViewData(req, { pageTitle: `Page Not Found — ${siteConfig.name}` }));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mimrot server running at http://0.0.0.0:${PORT}`);
});
