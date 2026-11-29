import { handler } from "../../../../netlify/functions/rsvp-admin";

async function run(request: Request) {
  const url = new URL(request.url);
  const result = await handler({ httpMethod: request.method, queryStringParameters: Object.fromEntries(url.searchParams.entries()), body: request.method === "GET" ? null : await request.text() });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
}

export const GET = run;
export const PATCH = run;
export const DELETE = run;
