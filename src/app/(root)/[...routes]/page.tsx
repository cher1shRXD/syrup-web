import { routeStore } from "@/lib/store";

export default async function Routes({
  params,
}: {
  params: Promise<{ routes: string[] }>;
}) {
  const { routes } = await params;
  const path = `/${routes[0]}`;

  const route = await routeStore.findByPath(path);

  if (!route) {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-semibold text-neutral-900">
          서비스를 찾을 수 없습니다
        </h1>
        <p className="text-sm text-neutral-600">
          요청하신 경로에 해당하는 서비스가 존재하지 않습니다.
        </p>
      </div>
    );
  }

  const subPath = routes.slice(1).join("/");
  const iframeSrc = subPath ? `${route.targetUrl}/${subPath}` : route.targetUrl;

  return (
    <iframe src={iframeSrc} className="h-[calc(100vh-65px)] w-full border-0" />
  );
}
