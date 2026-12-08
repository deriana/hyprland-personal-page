type SafebooruPost = Record<string, unknown>;

async function fetchSafebooruPosts(tags: string, pid = 0): Promise<SafebooruPost[]> {
  const safebooruUrl = `https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=24&pid=${pid}${
    tags ? `&tags=${encodeURIComponent(tags)}` : ''
  }`;
  const sbRes = await fetch(safebooruUrl, {
    headers: { 'User-Agent': 'HyprPortfolio/1.0' },
  });
  const sbText = await sbRes.text();
  if (sbRes.ok && sbText.trim().startsWith('[')) {
    return JSON.parse(sbText) as SafebooruPost[];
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

async function searchSafebooruSmart(rawQuery: string, pid = 0): Promise<SafebooruPost[]> {
  const directTags = rawQuery.split(/\s+/).filter(Boolean).slice(0, 4).join(' ');
  const direct = await fetchSafebooruPosts(directTags, pid);
  if (direct.length > 0) return direct;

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

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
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
          (p.file_url as string | undefined) ||
          `https://safebooru.org/images/${String(p.directory)}/${String(p.image)}`;
        const previewUrl =
          (p.preview_url as string | undefined) ||
          `https://safebooru.org/thumbnails/${String(p.directory)}/thumbnail_${String(p.image)}`;
        return {
          id: String(p.id),
          previewUrl: String(previewUrl),
          fileUrl: String(fileUrl),
          tags: String(p.tags || ''),
          width: Number(p.width || 0),
          height: Number(p.height || 0),
        };
      });

    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    items = items.slice(0, 18);

    return Response.json({ results: items });
  } catch (err) {
    return Response.json(
      {
        error: err instanceof Error ? err.message : 'Failed to search Safebooru',
        results: [],
      },
      { status: 500 }
    );
  }
}
