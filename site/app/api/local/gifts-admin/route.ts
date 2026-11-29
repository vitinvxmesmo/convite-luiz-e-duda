import { handler } from "../../../../netlify/functions/gifts-admin";

async function run(request: Request) {
  const result = await handler({ httpMethod: request.method, headers: Object.fromEntries(request.headers.entries()), body: request.method === "GET" ? null : await request.text() });
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
}

export const GET = run;
export const POST = run;
export const PUT = run;
export const PATCH = run;
export const DELETE = run;
