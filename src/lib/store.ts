import { RouteMapping } from "@/types/route";

import { promises as fs } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), ".syrup", "routes.json");

async function ensureDataFile() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf8");
  }
}

async function readAll(): Promise<RouteMapping[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RouteMapping[]) : [];
  } catch {
    return [];
  }
}

async function writeAll(routes: RouteMapping[]) {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(routes, null, 2), "utf8");
}

function genId() {
  return Math.random().toString(36).substring(2, 9);
}

function normalizeNameFromPath(routePath: string) {
  return routePath.replace(/^\//, "");
}

export const routeStore = {
  async getAll(): Promise<RouteMapping[]> {
    return readAll();
  },

  async get(id: string): Promise<RouteMapping | undefined> {
    const all = await readAll();
    return all.find((r) => r.id === id);
  },

  async create(route: { path: string; targetUrl: string; name?: string }): Promise<RouteMapping> {
    const all = await readAll();
    const id = genId();
    const name = route.name ?? normalizeNameFromPath(route.path);
    const newRoute: RouteMapping = {
      id,
      path: route.path,
      targetUrl: route.targetUrl,
      name,
    };
    all.push(newRoute);
    await writeAll(all);
    return newRoute;
  },

  async update(id: string, data: Partial<Omit<RouteMapping, "id">>): Promise<RouteMapping | null> {
    const all = await readAll();
    const idx = all.findIndex((r) => r.id === id);
    if (idx === -1) return null;

    const definedOnly = Object.fromEntries(
      Object.entries(data).filter(([, v]) => v !== undefined)
    ) as Partial<Omit<RouteMapping, "id">>;

    const updated: RouteMapping = { ...all[idx], ...definedOnly };
    all[idx] = updated;
    await writeAll(all);
    return updated;
  },

  async delete(id: string): Promise<boolean> {
    const all = await readAll();
    const next = all.filter((r) => r.id !== id);
    if (next.length === all.length) return false;
    await writeAll(next);
    return true;
  },

  async findByPath(pathname: string): Promise<RouteMapping | undefined> {
    const all = await readAll();
    return all.find((r) => r.path.toLowerCase() === pathname.toLowerCase());
  },

};
