import { NextRequest, NextResponse } from "next/server";
import { getIdeas } from "@/features/ideas/queries";
import { parsePage, parsePageSize, parseSort } from "@/features/ideas/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = parsePage(searchParams.get("page[number]") ?? searchParams.get("page"));
  const size = parsePageSize(searchParams.get("page[size]") ?? searchParams.get("size"));
  const sort = parseSort(searchParams.get("sort"));

  const result = await getIdeas({ page, size, sort });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json(result.data, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
