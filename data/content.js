/**
 * In-memory content store for Mimrot blog posts, categories, pages, and comments.
 */

export const siteConfig = {
  name: 'Mimrot',
  tagline: 'Latest Engineering & AI Insights',
  description: 'Deep dives, architectural breakdowns, and announcements from our technical teams.',
  accentColor: '#f6821f',
  tocTitle: 'ON THIS PAGE',
  headerButtonText: 'Demo Preview',
  headerButtonUrl: '/demo/',
  enableRandomPostBtn: true,
  enableGoogleSourceBtn: true,
  googleSourceUrl: 'https://news.google.com/',
  footerColumns: [
    {
      title: 'PRODUCTS',
      links: [
        { label: 'Application Services', url: '/category/cloud-security' },
        { label: 'AI & Workers', url: '/category/agents' },
        { label: 'Zero Trust', url: '/category/zero-trust' },
        { label: 'Network Services', url: '/category/developer-tools' },
      ],
    },
    {
      title: 'RESOURCES',
      links: [
        { label: 'Theme Interactive Demo', url: '/demo/' },
        { label: 'Engineering Resources', url: '/page/resources' },
        { label: 'Pricing Overview', url: '/page/pricing' },
        { label: 'About Mimrot', url: '/page/about' },
      ],
    },
    {
      title: 'COMPANY',
      links: [
        { label: 'About Us', url: '/page/about' },
        { label: 'Engineering Blog', url: '/' },
        { label: 'Privacy Policy', url: '/page/privacy' },
        { label: 'Terms of Service', url: '/page/terms' },
      ],
    },
  ],
};

export const categories = [
  { slug: 'agents', name: 'Agents' },
  { slug: 'ai-bots', name: 'AI Bots' },
  { slug: 'cloud-security', name: 'Cloud Security' },
  { slug: 'zero-trust', name: 'Zero Trust' },
  { slug: 'developer-tools', name: 'Developer Tools' },
];

export const posts = [
  {
    id: 1,
    slug: 'unveiling-good-and-bad-behaviors-on-the-agentic-internet',
    title: 'Unveiling good and bad behaviors on the Agentic Internet',
    date: '2026-08-07',
    dateDisplay: 'AUGUST 7, 2026',
    cardDate: 'Aug 7, 2026',
    author: 'Jin-Hee Lee',
    coAuthor: 'Marina Elmore',
    categories: ['agents', 'ai-bots', 'cloud-security'],
    excerpt:
      "The Internet isn't a single lane of traffic. Evaluating autonomous agents requires distinguishing transparent, value-creating automation from stealthy scraping and credential abuse.",
    content: `
      <p>
        The Internet isn't a single lane of traffic. For a long time, the rule of thumb in web security was that bots are bad, while humans are good. Of course, we're far past this generalization. Humans can be fraudulent, and bots can be helpful at different levels. Site owners actively want some automated traffic to interact with their sites to make the Internet functional and discoverable.
      </p>

      <h2 id="defining-risk-and-trust">Defining Risk and Trust</h2>
      <p>
        When evaluating agentic systems, risk isn't static. An agent performing data collection for search indexing presents a drastically lower risk profile than an autonomous agent attempting high-frequency credential stuffing. Trust must be earned dynamically through cryptographic signatures and verified behavioral patterns.
      </p>

      <h3>Cryptographic Verification at the Perimeter</h3>
      <p>
        HTTP Message Signatures allow automated clients to attach verifiable public-key proofs to every request, separating legitimate developer agents from spoofed traffic without relying on brittle IP allowlists.
      </p>

      <h4>Key Rotation &amp; Replay Protection</h4>
      <p>
        Short-lived key identifiers paired with monotonic timestamps ensure captured signatures cannot be replayed across endpoints or reused after credential revocation.
      </p>

      <pre data-lang="javascript"><code><span class="token keyword">export async function</span> <span class="token function">verifyAgentSignature</span>(request, publicKey) {
  <span class="token keyword">const</span> signature = request.headers.<span class="token function">get</span>(<span class="token string">'Signature'</span>);
  <span class="token keyword">const</span> input = request.headers.<span class="token function">get</span>(<span class="token string">'Signature-Input'</span>);
  <span class="token keyword">if</span> (!signature || !input) <span class="token keyword">return</span> { verified: <span class="token boolean">false</span>, tier: <span class="token string">'untrusted'</span> };
  <span class="token keyword">return</span> <span class="token function">verifyHttpMessage</span>(signature, input, publicKey);
}</code></pre>

      <h2 id="good-behaviors-rooted-in-transparency">Good behaviors, rooted in transparency</h2>
      <p>
        Well-behaved agents declare their identity clearly in user-agent strings, honor <code>robots.txt</code> directives, respect rate limits, and identify the operator responsible for the workload. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or use the search icon in the header to explore related articles.
      </p>
      <blockquote>
        "Transparency is the cornerstone of the agentic web. If an agent disguises its intent, it forfeits trust."
      </blockquote>

      <h2 id="bad-behaviors-blatant-stealthy-and-everything-in-between">Bad behaviors: blatant, stealthy, and everything in between</h2>
      <p>
        On the opposite end, malicious bots attempt fingerprint spoofing, IP rotation across residential proxy networks, and aggressive content scraping without attribution or consent.
      </p>

      <table>
        <thead>
          <tr>
            <th>Signal</th>
            <th>Verified Agent</th>
            <th>Stealth Scraper</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Identity Header</td>
            <td>Signed cryptographic key</td>
            <td>Spoofed browser User-Agent</td>
          </tr>
          <tr>
            <td>Rate Compliance</td>
            <td>Respects <code>Retry-After</code></td>
            <td>Rotates residential IPs</td>
          </tr>
          <tr>
            <td>Policy Honoring</td>
            <td>Parses <code>robots.txt</code></td>
            <td>Ignores crawl rules</td>
          </tr>
        </tbody>
      </table>

      <h2 id="adaptive-intelligence-is-coming-soon">Adaptive Intelligence at the Edge</h2>
      <p>
        Next-generation edge security models use machine learning inference directly at the network perimeter to continuously update threat scores without adding latency to legitimate human and agent traffic.
      </p>

      <h2 id="moving-beyond-determinism-to-influence-bot-behavior">Moving beyond determinism to influence bot behavior</h2>
      <p>
        Instead of binary blocking, modern web platforms employ dynamic challenge suites, structured rate limits, and agentic negotiations to guide automated traffic safely.
      </p>

      <h2 id="establish-the-trust-ecosystem-that-works-for-you">Establish the Trust ecosystem that works for you</h2>
      <p>
        By adopting granular security rules and automated agent management, site owners can capture the benefits of AI automation while safeguarding origin infrastructure.
      </p>
    `,
  },
  {
    id: 2,
    slug: 'building-zero-trust-access-for-ai-agents-at-scale',
    title: 'How we built Zero Trust Access for AI Agents at scale',
    date: '2026-08-14',
    dateDisplay: 'AUGUST 14, 2026',
    cardDate: 'Aug 14, 2026',
    author: 'Elena Rostova',
    coAuthor: 'Editorial Staff',
    categories: ['zero-trust', 'agents', 'cloud-security'],
    excerpt:
      'Issuing short-lived scoped tokens, enforcing per-tool authorization policies, and auditing autonomous execution traces across distributed edge workers.',
    content: `
      <p>
        Traditional identity providers were designed around interactive human sessions lasting hours or days. Autonomous agents operate on a completely different rhythm: spawning dozens of short-lived tool calls per second across heterogeneous APIs.
      </p>

      <h2 id="ephemeral-workload-identity">Ephemeral Workload Identity</h2>
      <p>
        Rather than distributing static API keys that linger in environment files, every agent session receives a cryptographically bound token scoped to a single task graph and a strict 120-second expiration window.
      </p>

      <h2 id="policy-enforcement-at-every-hop">Policy Enforcement at Every Hop</h2>
      <p>
        Every outbound tool call passes through an edge policy gateway that evaluates destination domain, HTTP verb, payload schema, and user delegation claims before forwarding the request.
      </p>

      <pre data-lang="javascript"><code><span class="token comment">// Edge policy evaluation rule</span>
<span class="token keyword">const</span> decision = <span class="token function">evaluatePolicy</span>({
  principal: session.agentId,
  delegatedBy: session.userId,
  action: <span class="token string">'db:read'</span>,
  resource: <span class="token string">'reports/q3'</span>
});</code></pre>

      <h2 id="auditable-execution-trails">Auditable Execution Trails</h2>
      <p>
        Each decision emits an immutable structured trace linking the originating human prompt, the intermediate agent plan, and the exact API mutation approved by policy.
      </p>
    `,
  },
  {
    id: 3,
    slug: 'improving-web-performance-with-edge-kv-and-smart-routing',
    title: 'Improving Web performance with Edge KV and smart routing',
    date: '2026-08-21',
    dateDisplay: 'AUGUST 21, 2026',
    cardDate: 'Aug 21, 2026',
    author: 'Marcus Vance',
    coAuthor: 'Editorial Staff',
    categories: ['developer-tools', 'cloud-security'],
    excerpt:
      'Cutting P99 Time to First Byte by 62% using tiered read-through caches, stale-while-revalidate headers, and latency-aware origin routing.',
    content: `
      <p>
        Latency compounds quickly when rendering dynamic technical documentation and media-rich articles for a global audience. Moving read-heavy state closer to the edge eliminates round trips across oceans.
      </p>

      <h2 id="tiered-caching-architecture">Tiered Caching Architecture</h2>
      <p>
        By pairing in-memory isolate caches with regionally replicated key-value stores, hot article payloads resolve in under 4 milliseconds without touching the origin database.
      </p>

      <h2 id="measuring-p99-improvements">Measuring P99 Improvements</h2>
      <p>
        Synthetic monitoring across 42 global points of presence showed consistent tail-latency drops immediately after enabling smart origin failover.
      </p>

      <table>
        <thead>
          <tr>
            <th>Region</th>
            <th>Origin Direct (P99)</th>
            <th>Edge KV + Smart Routing</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>North America</td>
            <td>210 ms</td>
            <td>64 ms</td>
          </tr>
          <tr>
            <td>Europe</td>
            <td>340 ms</td>
            <td>88 ms</td>
          </tr>
          <tr>
            <td>Asia-Pacific</td>
            <td>495 ms</td>
            <td>112 ms</td>
          </tr>
        </tbody>
      </table>

      <h2 id="cache-invalidation-without-thundering-herds">Cache Invalidation Without Thundering Herds</h2>
      <p>
        Single-flight request coalescing ensures that when an article is updated, only one background revalidation fetches fresh content from origin while concurrent readers continue receiving instant responses.
      </p>
    `,
  },
  {
    id: 4,
    slug: 'designing-minimal-technical-typography-for-developer-docs',
    title: 'Designing minimal technical typography for developer docs',
    date: '2026-09-02',
    dateDisplay: 'SEPTEMBER 2, 2026',
    cardDate: 'Sep 2, 2026',
    author: 'Sora Takahashi',
    coAuthor: 'Editorial Staff',
    categories: ['developer-tools'],
    excerpt:
      'How a crisp 3-column grid, monospace metadata accents, dark-mode syntax contrast, and scroll-spy tables of contents make long-form engineering posts effortless to scan.',
    content: `
      <p>
        Developer documentation and engineering blogs live or die by scannability. Readers rarely start at paragraph one and read linearly—they jump between architecture diagrams, code blocks, and configuration tables.
      </p>

      <h2 id="pairing-geometric-headings-with-readable-sans">Pairing Geometric Headings with Readable Sans</h2>
      <p>
        Using <code>Space Grotesk</code> for display headings, <code>Inter</code> for long-form prose, and <code>Fira Code</code> for inline identifiers establishes instant visual hierarchy without heavy decorative chrome.
      </p>

      <h2 id="scroll-spy-orientation">Scroll-Spy Orientation</h2>
      <p>
        A sticky right-hand table of contents with an animated active bar gives readers constant spatial awareness inside 3,000-word postmortems and RFCs.
      </p>

      <h2 id="accessible-dark-and-light-contrast">Accessible Dark and Light Contrast</h2>
      <p>
        Both light and dark themes share semantic CSS custom properties so surface borders, muted metadata, and syntax tokens remain legible under any ambient lighting condition.
      </p>
    `,
  },
];

export const pages = {
  about: {
    slug: 'about',
    title: 'About Mimrot',
    content: `
      <p>
        <strong>Mimrot</strong> is a high-performance, developer-focused technical publishing platform and theme built around a crisp technical grid aesthetic, dark/light design system, and a 3-column reading experience.
      </p>
      <h2 id="architecture-principles">Architecture Principles</h2>
      <p>
        Every template emphasizes fast rendering, clean semantic markup, readable long-form typography, and distraction-free navigation with automated scroll-spy tables of contents.
      </p>
      <h2 id="key-capabilities">Key Capabilities</h2>
      <p>
        Includes responsive navigation with hover submenus, instant search modal, random article discovery, syntax-ready code blocks, structured tables, and threaded reader comments.
      </p>
    `,
  },
  resources: {
    slug: 'resources',
    title: 'Developer Resources',
    content: `
      <p>
        Explore technical references, interactive theme previews, and layout guidelines designed for engineering teams publishing deep dives and architectural breakdowns.
      </p>
      <h2 id="interactive-theme-demo">Interactive Theme Demo</h2>
      <p>
        Visit the <a href="/demo/">Standalone Interactive Demo</a> to test live customizer controls, widget toggles, custom logo switching, and dark mode transitions.
      </p>
      <h2 id="typography-and-code-blocks">Typography and Code Blocks</h2>
      <p>
        Built-in formatting rules style inline <code>code</code>, keyboard shortcuts like <kbd>Esc</kbd>, fenced code blocks, and responsive tables consistently across light and dark modes.
      </p>
    `,
  },
  pricing: {
    slug: 'pricing',
    title: 'Open Source & Licensing',
    content: `
      <p>
        Mimrot is distributed under the GNU General Public License v2 or later, making it free to use, customize, and deploy for personal engineering blogs and company technical hubs alike.
      </p>
      <h2 id="whats-included">What Is Included</h2>
      <table>
        <thead>
          <tr>
            <th>Capability</th>
            <th>Community (GPLv2+)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3-Column Technical Grid Layout</td>
            <td>Included</td>
          </tr>
          <tr>
            <td>Animated Scroll-Spy Table of Contents</td>
            <td>Included</td>
          </tr>
          <tr>
            <td>Dark &amp; Light Mode Design System</td>
            <td>Included</td>
          </tr>
          <tr>
            <td>Code &amp; Table Formatting Engine</td>
            <td>Included</td>
          </tr>
        </tbody>
      </table>
    `,
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    content: `
      <p>
        This preview runs locally with in-memory storage for reader comments and newsletter signups. Theme preferences (<code>mimrot_theme</code>) are saved strictly in your browser's local storage.
      </p>
    `,
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    content: `
      <p>
        Content and layout templates in Mimrot are provided under the GNU General Public License v2 or later for demonstration and publishing use.
      </p>
    `,
  },
};

// In-memory comments keyed by post slug
export const commentsStore = new Map([
  [
    'unveiling-good-and-bad-behaviors-on-the-agentic-internet',
    [
      {
        id: 101,
        author: 'Alex Rivera',
        url: 'https://example.com',
        dateDisplay: 'August 8, 2026 at 10:14 am',
        content:
          'Cryptographic HTTP message signatures for verified AI agents are long overdue. Static IP allowlists simply do not scale anymore.',
        replies: [
          {
            id: 102,
            author: 'Jin-Hee Lee',
            url: '',
            dateDisplay: 'August 8, 2026 at 11:02 am',
            content:
              'Completely agree—moving identity verification to signed request headers also makes it much easier for smaller origin operators to adopt safely.',
          },
        ],
      },
    ],
  ],
]);

// In-memory newsletter subscribers
export const subscribers = new Set();

export function estimateReadingTime(htmlContent) {
  const plainText = htmlContent.replace(/<[^>]+>/g, ' ').trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} MINUTE READ`;
}

export function getCategoriesWithCounts() {
  return categories.map((cat) => ({
    ...cat,
    count: posts.filter((p) => p.categories.includes(cat.slug)).length,
  }));
}
