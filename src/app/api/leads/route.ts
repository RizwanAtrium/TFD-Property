import { trackingId } from "@/lib/utils";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return Response.json({
    ok: true,
    trackingId: trackingId("lead"),
    routedTo: ["HubSpot", "Salesforce", "SEO funnel"],
    received: body,
  });
}
