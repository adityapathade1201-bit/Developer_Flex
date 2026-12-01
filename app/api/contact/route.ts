const resendEndpoint = "https://api.resend.com/emails";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
};

function getText(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 320;
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 12_000) {
    return Response.json({ message: "Request body is too large." }, { status: 413 });
  }

  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const name = getText(payload.name, 100);
  const email = getText(payload.email, 320);
  const message = getText(payload.message, 5000);
  const company = getText(payload.company, 200);

  if (company) return Response.json({ message: "Thanks — your message has been received." });

  if (name.length < 2 || !isEmail(email) || message.length < 10) {
    return Response.json({ message: "Please provide a valid name, email address, and message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return Response.json({ message: "Email delivery is not configured yet. Please try again once this portfolio’s contact service is activated." }, { status: 503 });
  }

  try {
    const response = await fetch(resendEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      return Response.json({ message: "Email delivery is temporarily unavailable. Please try again later." }, { status: 502 });
    }
  } catch {
    return Response.json({ message: "Email delivery is temporarily unavailable. Please try again later." }, { status: 502 });
  }

  return Response.json({ message: "Thanks — your message has been sent." });
}
