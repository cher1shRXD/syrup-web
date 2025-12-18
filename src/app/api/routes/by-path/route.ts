import { routeStore } from "@/lib/store";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path");

  if (!path) {
    return NextResponse.json({ error: "path 파라미터가 필요합니다" }, { status: 400 });
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const route = await routeStore.findByPath(normalizedPath);

  if (!route) {
    return NextResponse.json({ error: "라우트를 찾을 수 없습니다" }, { status: 404 });
  }

  return NextResponse.json(route);
}
