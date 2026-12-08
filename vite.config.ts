import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

interface YtSearchItem {
  videoId: string;
  title: string;
  author: string;
  duration: string;
  thumbnail: string;
}

function extractMusicItems(node: unknown, out: YtSearchItem[] = []): YtSearchItem[] {
  if (!node || typeof node !== 'object' || out.length >= 10) return out;

  if (Array.isArray(node)) {
    for (const item of node) {
      if (out.length >= 10) break;
      extractMusicItems(item, out);
    }
    return out;
  }

  const obj = node as Record<string, unknown>;
  if (obj.musicResponsiveListItemRenderer && typeof obj.musicResponsiveListItemRenderer === 'object') {
    const r = obj.musicResponsiveListItemRenderer as Record<string, any>;
    const videoId =
      r.playlistItemData?.videoId ||
      r.overlay?.musicItemThumbnailOverlayRenderer?.content?.musicPlayButtonRenderer
        ?.playNavigationEndpoint?.watchEndpoint?.videoId;
    const cols = Array.isArray(r.flexColumns) ? r.flexColumns : [];
    const title = cols[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.[0]?.text;
    const subRuns = cols[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs;
    const subText = Array.isArray(subRuns) ? subRuns.map((x: any) => x.text).join('') : '';
    const parts = subText
      .split('•')
      .map((s: string) => s.trim())
      .filter(Boolean);
    const lastPart = parts[parts.length - 1] || '';
    const duration = /^\d+:\d{2}(:\d{2})?$/.test(lastPart) ? parts.pop() || '' : '';
    const author = parts[0] || 'YouTube Music';
    const thumbs = r.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails;
    const thumbnail =
      Array.isArray(thumbs) && thumbs.length > 0 ? thumbs[thumbs.length - 1].url : '';

    if (videoId && title) {
      out.push({ videoId, title, author, duration, thumbnail });
    }
    return out;
  }

  for (const val of Object.values(obj)) {
    if (out.length >= 10) break;
    extractMusicItems(val, out);
  }
  return out;
}

async function fetchSafebooruPosts(tags: string, pid = 0): Promise<Array<Record<string, any>>> {
  const safebooruUrl = `https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=24&pid=${pid}${tags ? `&tags=${encodeURIComponent(tags)}` : ''}`;
  const sbRes = await fetch(safebooruUrl, {
    headers: { 'User-Agent': 'HyprPortfolio/1.0' },
  });
  const sbText = await sbRes.text();
  if (sbRes.ok && sbText.trim().startsWith('[')) {
    return JSON.parse(sbText) as Array<Record<string, any>>;
  }
  return [];
}

async function fetchSafebooruAutocomplete(query: string): Promise<string[]> {
  const acUrl = `https://safebooru.org/autocomplete.php?q=${encodeURIComponent(query)}`;
  const res = await fetch(acUrl, {
    headers: { 'User-Agent': 'HyprPortfolio/1.0' },
  });
  const text = await res.text();
  if (res.ok && text.trim().startsWith('[')) {
    const json = JSON.parse(text) as Array<{ value?: string }>;
    return json.map((item) => item.value || '').filter(Boolean);
  }
  return [];
}

async function searchSafebooruSmart(rawQuery: string, pid = 0): Promise<Array<Record<string, any>>> {
  const directTags = rawQuery.split(/\s+/).filter(Boolean).slice(0, 4).join(' ');
  const direct = await fetchSafebooruPosts(directTags, pid);
  if (direct.length > 0) return direct;

  // Safebooru tags use underscores and parenthesized series (e.g. nahida_(genshin_impact))
  const words = rawQuery.toLowerCase().split(/[\s-]+/).filter(Boolean);
  if (words.length === 0) return [];

  if (words.length > 1) {
    const underscored = words.join('_');
    const underRes = await fetchSafebooruPosts(underscored, pid);
    if (underRes.length > 0) return underRes;
  }

  const acQueries = words.length >= 2 ? [words.slice(0, 2).join('_'), words[0]] : [words[0]];
  const candidates: string[] = [];
  for (const aq of acQueries) {
    const list = await fetchSafebooruAutocomplete(aq);
    for (const tag of list) {
      if (!candidates.includes(tag)) candidates.push(tag);
    }
  }

  if (candidates.length > 0) {
    const scored = candidates
      .map((tag) => {
        const lower = tag.toLowerCase();
        const hits = words.filter((w) => lower.includes(w)).length;
        return { tag, hits };
      })
      .sort((a, b) => b.hits - a.hits);

    const best = scored[0].tag;
    const remaining = words.filter((w) => !best.toLowerCase().includes(w));
    if (remaining.length > 0) {
      const combinedRes = await fetchSafebooruPosts(`${best} ${remaining.join('_')}`, pid);
      if (combinedRes.length > 0) return combinedRes;
    }
    const bestRes = await fetchSafebooruPosts(best, pid);
    if (bestRes.length > 0) return bestRes;
  }

  return fetchSafebooruPosts(`${words[0]}*`, pid);
}

function youtubeSearchPlugin(): Plugin {
  return {
    name: 'youtube-search-scraper',
    configureServer(server) {
      server.middlewares.use('/api/yt-search', async (req, res) => {
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const query = url.searchParams.get('q')?.trim();
          if (!query) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing query parameter q' }));
            return;
          }

          const response = await fetch(
            'https://music.youtube.com/youtubei/v1/search?prettyPrint=false',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'User-Agent':
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                Origin: 'https://music.youtube.com',
                Referer: 'https://music.youtube.com/',
              },
              body: JSON.stringify({
                context: {
                  client: {
                    clientName: 'WEB_REMIX',
                    clientVersion: '1.20240415.01.00',
                  },
                },
                query,
                // Songs-only filter on YouTube Music
                params: 'EgWKAQIIAWoKEAMQBBAJEAoQBQ%3D%3D',
              }),
            }
          );

          if (!response.ok) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Could not reach YouTube Music', results: [] }));
            return;
          }

          const data = await response.json();
          const results = extractMusicItems(data);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ results }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Failed to scrape YouTube',
              results: [],
            })
          );
        }
      });

      server.middlewares.use('/api/booru-search', async (req, res) => {
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const rawQuery = url.searchParams.get('q')?.trim() || '';
          const isRandom = !rawQuery || rawQuery.toLowerCase() === 'random';
          const pageParam = Number.parseInt(url.searchParams.get('page') || '', 10);
          const pid =
            !Number.isNaN(pageParam) && pageParam >= 0
              ? pageParam
              : isRandom
                ? Math.floor(Math.random() * 30)
                : 0;

          const sbJson = isRandom
            ? await fetchSafebooruPosts('', pid)
            : await searchSafebooruSmart(rawQuery, pid);

          let items = sbJson
            .filter((p) => p.image && /\.(jpe?g|png|webp)$/i.test(String(p.image)))
            .map((p) => {
              const fileUrl =
                p.file_url ||
                `https://safebooru.org/images/${p.directory}/${p.image}`;
              const previewUrl =
                p.preview_url ||
                `https://safebooru.org/thumbnails/${p.directory}/thumbnail_${p.image}`;
              return {
                id: String(p.id),
                previewUrl: String(previewUrl),
                fileUrl: String(fileUrl),
                tags: String(p.tags || ''),
                width: Number(p.width || 0),
                height: Number(p.height || 0),
              };
            });

          // Shuffle for fun random ordering
          for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
          }
          items = items.slice(0, 18);

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ results: items }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Failed to search Safebooru',
              results: [],
            })
          );
        }
      });

      server.middlewares.use('/api/image-proxy', async (req, res) => {
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const target = url.searchParams.get('url');
          if (!target || !/^https?:\/\//i.test(target)) {
            res.statusCode = 400;
            res.end('Invalid URL');
            return;
          }
          const imgRes = await fetch(target, {
            headers: {
              'User-Agent': 'Mozilla/5.0',
              Referer: new URL(target).origin,
            },
          });
          if (!imgRes.ok) {
            res.statusCode = imgRes.status;
            res.end('Failed to fetch image');
            return;
          }
          const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
          const buf = Buffer.from(await imgRes.arrayBuffer());
          res.statusCode = 200;
          res.setHeader('Content-Type', contentType);
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.end(buf);
        } catch {
          res.statusCode = 500;
          res.end('Image proxy error');
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), youtubeSearchPlugin()],
});
