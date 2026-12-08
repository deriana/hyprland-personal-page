export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const target = url.searchParams.get('url');
    if (!target || !/^https?:\/\//i.test(target)) {
      return new Response('Invalid URL', { status: 400 });
    }

    const imgRes = await fetch(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Referer: new URL(target).origin,
      },
    });
    if (!imgRes.ok) {
      return new Response('Failed to fetch image', { status: imgRes.status });
    }

    const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
    const buf = await imgRes.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch {
    return new Response('Image proxy error', { status: 500 });
  }
}
