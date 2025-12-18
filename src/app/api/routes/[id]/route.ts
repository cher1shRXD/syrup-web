import { routeStore } from "@/lib/store";
import { NextResponse } from "next/server";
import type { RouteMapping } from "@/types/route";

const RESERVED_PATHS = ["admin"];

function normalizePath(path: string): string {
  let normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized.endsWith("/") && normalized.length > 1) {
    normalized = normalized.slice(0, -1);
  }
  return normalized;
}

function validatePath(path: string): { valid: boolean; message: string } {
  const normalized = normalizePath(path);
  const pathWithoutSlash = normalized.slice(1);

  if (pathWithoutSlash.length === 0) {
    return { valid: false, message: "경로를 입력해주세요" };
  }

  if (pathWithoutSlash.includes("/")) {
    return { valid: false, message: "하위 경로는 사용할 수 없습니다" };
  }

  if (!/^[a-zA-Z]+$/.test(pathWithoutSlash)) {
    return { valid: false, message: "경로는 영문자만 포함해야 합니다" };
  }

  if (RESERVED_PATHS.includes(pathWithoutSlash.toLowerCase())) {
    return { valid: false, message: `"${pathWithoutSlash}"는 예약된 경로입니다` };
  }

  return { valid: true, message: "" };
}

function validateUrl(url: string): { valid: boolean; message: string } {
  try {
    const parsed = new URL(url);

    const rawAllow =
      process.env.SYRUP_ALLOWED_HOSTS ??
      process.env.SYRUP_ALLOWED_TARGET_HOSTS ??
      "";
    const allow = rawAllow
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const isLocalhost =
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "::1";
    const allowHttp = process.env.NODE_ENV !== "production" && isLocalhost;

    if (parsed.protocol !== "https:" && !allowHttp) {
      return { valid: false, message: "https URL만 허용됩니다" };
    }

    if (allow.length > 0 && !allow.includes(parsed.hostname)) {
      return { valid: false, message: "허용되지 않은 호스트입니다" };
    }

    return { valid: true, message: "" };
  } catch {
    return { valid: false, message: "유효한 URL을 입력해주세요" };
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const route = await routeStore.get(id);

  if (!route) {
    return NextResponse.json({ error: "라우트를 찾을 수 없습니다" }, { status: 404 });
  }

  return NextResponse.json(route);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { path, targetUrl, name } = body;

  const existing = await routeStore.get(id);
  if (!existing) {
    return NextResponse.json({ error: "라우트를 찾을 수 없습니다" }, { status: 404 });
  }

  let normalizedPath: string | undefined;

  if (path) {
    normalizedPath = normalizePath(path);

    if (normalizedPath !== existing.path) {
      const pathValidation = validatePath(path);
      if (!pathValidation.valid) {
        return NextResponse.json({ error: pathValidation.message }, { status: 400 });
      }

      const duplicate = await routeStore.findByPath(normalizedPath);
      if (duplicate && duplicate.id !== id) {
        return NextResponse.json({ error: "이미 등록된 경로입니다" }, { status: 400 });
      }
    }
  }

  if (targetUrl) {
    const urlValidation = validateUrl(targetUrl);
    if (!urlValidation.valid) {
      return NextResponse.json({ error: urlValidation.message }, { status: 400 });
    }
  }

  const trimmedName = typeof name === "string" ? name.trim() : undefined;
  const resolvedName =
    trimmedName && trimmedName.length > 0
      ? trimmedName
      : normalizedPath
        ? normalizedPath.slice(1)
        : undefined;

  const payload: Partial<Omit<RouteMapping, "id">> = {};
  if (normalizedPath !== undefined) payload.path = normalizedPath;
  if (targetUrl !== undefined) payload.targetUrl = targetUrl;
  if (resolvedName !== undefined) payload.name = resolvedName;

  const updated = await routeStore.update(id, payload);
  return NextResponse.json(updated);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await routeStore.delete(id);

  if (!deleted) {
    return NextResponse.json({ error: "라우트를 찾을 수 없습니다" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
