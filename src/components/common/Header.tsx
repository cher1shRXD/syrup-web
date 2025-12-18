"use client";

import { Link } from "@cher1shrxd/loading";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { RouteMapping } from "@/types/route";

export default function Header() {
  const pathname = usePathname();
  const [routes, setRoutes] = useState<RouteMapping[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/routes", { cache: "no-store" });
        const data = (await res.json()) as RouteMapping[];
        if (!cancelled) setRoutes(Array.isArray(data) ? data : []);
      } catch {
        if (!cancelled) setRoutes([]);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const sortedRoutes = useMemo(() => {
    return [...routes].sort((a, b) => a.path.localeCompare(b.path));
  }, [routes]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl border border-neutral-200 bg-neutral-50" />
          <span className="text-sm font-semibold tracking-tight text-neutral-950">
            Syrup
          </span>
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <div className="flex min-w-0 items-center gap-1 overflow-x-auto rounded-2xl border border-neutral-200 bg-white px-1 py-1">
            {!loaded ? (
              <div className="px-3 py-2 text-xs text-neutral-500">불러오는 중…</div>
            ) : sortedRoutes.length === 0 ? (
              <div className="px-3 py-2 text-xs text-neutral-500">
                등록된 서비스가 없습니다
              </div>
            ) : (
              sortedRoutes.map((route) => {
                const isActive = pathname === route.path;
                return (
                  <Link
                    key={route.id}
                    href={route.path}
                    className={
                      "whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition " +
                      (isActive
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900")
                    }
                  >
                    {route.name}
                  </Link>
                );
              })
            )}
          </div>

          <Link
            href="/admin"
            className={
              "rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50 " +
              (pathname === "/admin" ? "ring-1 ring-neutral-200" : "")
            }
          >
            설정
          </Link>
        </nav>
      </div>
    </header>
  );
}