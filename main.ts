// Twin Worlds — spot-the-difference game server entry (Deno)
const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));
Deno.serve({ port: 8000 }, () =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
);
