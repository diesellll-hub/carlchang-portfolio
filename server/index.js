const worker = {
  async fetch(request, env) {
    if (!env?.ASSETS) {
      return new Response("Missing static assets binding", { status: 500 });
    }

    const url = new URL(request.url);
    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    if (!url.pathname.includes(".")) {
      const indexUrl = new URL("/index.html", request.url);
      return env.ASSETS.fetch(new Request(indexUrl, request));
    }

    return assetResponse;
  }
};

export default worker;
