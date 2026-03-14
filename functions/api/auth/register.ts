
export async function onRequestPost(context) {
  try {
    const { email, password } = await context.request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: "Missing email/password" }), { status: 400 });

    // SHA-256 for edge compatibility
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashedPassword = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    const id = crypto.randomUUID();
    
    await context.env.DB.prepare(
      "INSERT INTO users (id, email, hashed_password) VALUES (?, ?, ?)"
    ).bind(id, email, hashedPassword).run();

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
    await context.env.DB.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
    ).bind(sessionId, id, expiresAt).run();

    return new Response(JSON.stringify({ success: true, token: sessionId, user: { id, email } }), { 
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    if (e.message.includes('UNIQUE constraint failed')) {
      return new Response(JSON.stringify({ error: "Email already in use" }), { status: 400 });
    }
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}