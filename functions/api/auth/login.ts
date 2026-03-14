
export async function onRequestPost(context) {
  try {
    const { email, password } = await context.request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: "Missing email/password" }), { status: 400 });

    const user = await context.env.DB.prepare(
      "SELECT id, hashed_password FROM users WHERE email = ?"
    ).bind(email).first();

    if (!user) return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });

    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashedPassword = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    if (user.hashed_password !== hashedPassword) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
    }

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
    await context.env.DB.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
    ).bind(sessionId, user.id, expiresAt).run();

    return new Response(JSON.stringify({ success: true, token: sessionId, user: { id: user.id, email } }), { 
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}