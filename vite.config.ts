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

function extractVideoRenderers(node: unknown, out: YtSearchItem[] = []): YtSearchItem[] {
  if (!node || typeof node !== 'object' || out.length >= 8) return out;

  if (Array.isArray(node)) {
    for (const item of node) {
      if (out.length >= 8) break;
      extractVideoRenderers(item, out);
    }
    return out;
  }

  const obj = node as Record<string, unknown>;
  if (obj.videoRenderer && typeof obj.videoRenderer === 'object') {
    const vr = obj.videoRenderer as Record<string, any>;
    const videoId = vr.videoId;
    const title = vr.title?.runs?.[0]?.text || vr.title?.simpleText;
    const author =
      vr.ownerText?.runs?.[0]?.text || vr.longBylineText?.runs?.[0]?.text || 'YouTube';
    const duration = vr.lengthText?.simpleText || '';
    const thumbs = vr.thumbnail?.thumbnails;
    const thumbnail = Array.isArray(thumbs) && thumbs.length > 0 ? thumbs[thumbs.length - 1].url : '';

    if (videoId && title) {
      out.push({ videoId, title, author, duration, thumbnail });
    }
    return out;
  }

  for (const val of Object.values(obj)) {
    if (out.length >= 8) break;
    extractVideoRenderers(val, out);
  }
  return out;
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

          const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
          const response = await fetch(ytUrl, {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
              'Accept-Language': 'en-US,en;q=0.9',
            },
          });

          const html = await response.text();
          const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
          if (!match) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Could not parse YouTube search results', results: [] }));
            return;
          }

          const data = JSON.parse(match[1]);
          const results = extractVideoRenderers(data);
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
          const tags = isRandom
            ? ''
            : rawQuery
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 4)
                .join(' ');
          const pid = isRandom ? Math.floor(Math.random() * 30) : 0;

          const safebooruUrl = `https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=24&pid=${pid}${tags ? `&tags=${encodeURIComponent(tags)}` : ''}`;
          let items: Array<{
            id: string;
            previewUrl: string;
            fileUrl: string;
            tags: string;
            width: number;
            height: number;
          }> = [];

          const sbRes = await fetch(safebooruUrl, {
            headers: { 'User-Agent': 'HyprPortfolio/1.0' },
          });
          const sbText = await sbRes.text();
          if (sbRes.ok && sbText.trim().startsWith('[')) {
            const sbJson = JSON.parse(sbText) as Array<Record<string, any>>;
            items = sbJson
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
          }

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
