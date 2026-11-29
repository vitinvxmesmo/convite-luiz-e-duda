import { handler } from "../../../../netlify/functions/rsvp-public";

export async function POST(request: Request) {
  const result = await handler({ httpMethod: "POST", headers: Object.fromEntries(request.headers.entries()), body: await request.text() });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
}
