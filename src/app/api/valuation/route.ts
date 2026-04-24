import { trackingId } from "@/lib/utils";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return Response.json({
    ok: true,
    trackingId: trackingId("valuation"),
    routedTo: ["Salesforce seller pipeline", "Pricing desk"],
    received: body,
  });
}
