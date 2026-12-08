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
  const renderer = obj.musicResponsiveListItemRenderer as Record<string, unknown> | undefined;
  if (renderer && typeof renderer === 'object') {
    const playlistItemData = renderer.playlistItemData as { videoId?: string } | undefined;
    const overlay = renderer.overlay as
      | {
          musicItemThumbnailOverlayRenderer?: {
            content?: {
              musicPlayButtonRenderer?: {
                playNavigationEndpoint?: { watchEndpoint?: { videoId?: string } };
              };
            };
          };
        }
      | undefined;

    const videoId =
      playlistItemData?.videoId ||
      overlay?.musicItemThumbnailOverlayRenderer?.content?.musicPlayButtonRenderer
        ?.playNavigationEndpoint?.watchEndpoint?.videoId;

    const cols = Array.isArray(renderer.flexColumns)
      ? (renderer.flexColumns as Array<{
          musicResponsiveListItemFlexColumnRenderer?: {
            text?: { runs?: Array<{ text?: string }> };
          };
        }>)
      : [];

    const title = cols[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.[0]?.text;
    const subRuns = cols[1]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs;
    const subText = Array.isArray(subRuns) ? subRuns.map((x) => x.text || '').join('') : '';
    const parts = subText
      .split('•')
      .map((s) => s.trim())
      .filter(Boolean);
    const lastPart = parts[parts.length - 1] || '';
    const duration = /^\d+:\d{2}(:\d{2})?$/.test(lastPart) ? parts.pop() || '' : '';
    const author = parts[0] || 'YouTube Music';

    const thumbObj = renderer.thumbnail as
      | { musicThumbnailRenderer?: { thumbnail?: { thumbnails?: Array<{ url?: string }> } } }
      | undefined;
    const thumbs = thumbObj?.musicThumbnailRenderer?.thumbnail?.thumbnails;
    const thumbnail =
      Array.isArray(thumbs) && thumbs.length > 0 ? thumbs[thumbs.length - 1].url || '' : '';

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

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const query = url.searchParams.get('q')?.trim();
    if (!query) {
      return Response.json({ error: 'Missing query parameter q', results: [] }, { status: 400 });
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
          params: 'EgWKAQIIAWoKEAMQBBAJEAoQBQ%3D%3D',
        }),
      }
    );

    if (!response.ok) {
      return Response.json(
        { error: 'Could not reach YouTube Music', results: [] },
        { status: 502 }
      );
    }

    const data = await response.json();
    const results = extractMusicItems(data);
    return Response.json({ results });
  } catch (err) {
    return Response.json(
      {
        error: err instanceof Error ? err.message : 'Failed to scrape YouTube',
        results: [],
      },
      { status: 500 }
    );
  }
}
