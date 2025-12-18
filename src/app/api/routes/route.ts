import { routeStore } from "@/lib/store";
import { NextResponse } from "next/server";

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

export async function GET() {
  const routes = await routeStore.getAll();
  return NextResponse.json(routes);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { path, targetUrl, name } = body;

  const pathValidation = validatePath(path);
  if (!pathValidation.valid) {
    return NextResponse.json({ error: pathValidation.message }, { status: 400 });
  }

  const urlValidation = validateUrl(targetUrl);
  if (!urlValidation.valid) {
    return NextResponse.json({ error: urlValidation.message }, { status: 400 });
  }

  const normalizedPath = normalizePath(path);

  const derivedName =
    typeof name === "string" && name.trim().length > 0
      ? name.trim()
      : normalizedPath.slice(1);

  const existing = await routeStore.findByPath(normalizedPath);
  if (existing) {
    return NextResponse.json({ error: "이미 등록된 경로입니다" }, { status: 400 });
  }

  const route = await routeStore.create({ path: normalizedPath, targetUrl, name: derivedName });
  return NextResponse.json(route, { status: 201 });
}
