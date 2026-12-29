import { NextRequest, NextResponse } from "next/server";
import { parsePage, parsePageSize, parseSort } from "@/types/ideas";

const UPSTREAM_API = "https://suitmedia-backend.suitdev.com/api/ideas";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = parsePage(searchParams.get("page[number]") ?? searchParams.get("page"));
  const size = parsePageSize(searchParams.get("page[size]") ?? searchParams.get("size"));
  const sort = parseSort(searchParams.get("sort"));

  const upstreamUrl = new URL(UPSTREAM_API);
  upstreamUrl.searchParams.set("page[number]", String(page));
  upstreamUrl.searchParams.set("page[size]", String(size));
  upstreamUrl.searchParams.append("append[]", "small_image");
  upstreamUrl.searchParams.append("append[]", "medium_image");
  upstreamUrl.searchParams.set("sort", sort);

  try {
    const upstreamResponse = await fetch(upstreamUrl.toString(), {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 },
    });

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        { error: `Upstream API responded with status ${upstreamResponse.status}` },
        { status: upstreamResponse.status }
      );
    }

    const payload = await upstreamResponse.json();
    return NextResponse.json(payload, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach Suitmedia Ideas API." },
      { status: 502 }
    );
  }
}
