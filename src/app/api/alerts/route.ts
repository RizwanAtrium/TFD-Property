import { trackingId } from "@/lib/utils";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return Response.json({
    ok: true,
    trackingId: trackingId("alert"),
    routedTo: ["Twilio SMS alert", "Property API watcher"],
    received: body,
  });
}
