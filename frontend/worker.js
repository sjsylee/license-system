// Static assets, including Next.js navigation payloads, are served before this fallback.
const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = /^\/admin\/programs\/([1-9]\d*)\/?$/.exec(url.pathname);
    if (match && Number.isSafeInteger(Number(match[1]))) {
      url.pathname = "/admin/programs";
      url.searchParams.set("id", match[1]);
      return Response.redirect(url, 302);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
