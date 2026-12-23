// Retire the old URLs before Pages can serve a cached document.
export function onRequest() {
  return new Response(null, {
    status: 410,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
