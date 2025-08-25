export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // ✅ check if user has a session cookie
    const cookie = request.headers.get("Cookie") || "";
    const session = cookie.match(/session=([^;]+)/)?.[1];

    if (!session) {
      // ❌ not logged in → redirect to LinkedIn/Auth0 login
      return Response.redirect("https://auth.yourdomain.com/login", 302);
    }

    // (Optional) verify JWT here with Auth0 public key
    // if invalid → redirect to login again

    // ✅ logged in → proxy request to Bullet
    const bulletUrl = "https://yourproject.bullet.so" + url.pathname + url.search;
    return fetch(bulletUrl, {
      headers: request.headers,
    });
  }
};
