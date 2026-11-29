import { handler } from "../../../../netlify/functions/gifts-list";

export async function GET() {
  const result = await handler();
  return new Response(result.body, { status: result.statusCode, headers: result.headers });
}
