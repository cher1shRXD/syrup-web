import Link from "next/link";

const features = [
  {
    title: "설정은 딱 두 가지",
    description:
      "사용자는 path와 마이크로서비스의 배포된 https 주소만 등록하면 됩니다.",
  },
  {
    title: "하나의 앱처럼 보이는 헤더",
    description:
      "각 마이크로서비스로 진입할 수 있는 링크를 헤더에 자동으로 구성합니다.",
  },
  {
    title: "라우팅 동기화",
    description:
      "마이크로서비스 내부에서 라우팅이 일어나면 본 앱의 URL path도 함께 변경됩니다.",
  },
] as const;

const steps = [
  {
    title: "Path & URL 등록",
    description: "예: /billing → https://billing.example.com",
  },
  {
    title: "헤더 네비 자동 생성",
    description: "등록된 서비스가 곧 탭/링크가 됩니다.",
  },
  {
    title: "내부 라우팅 감지",
    description: "서비스 안에서 이동하면…",
  },
  {
    title: "호스트 URL 반영",
    description: "브라우저 주소창 path도 동일하게 유지됩니다.",
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-dvh bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <section>
          <div className="rounded-3xl border border-neutral-200 bg-linear-to-b from-white to-neutral-50 p-10">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-neutral-600">
                Microservices, but feels like one product
              </p>
              <h1 className="mt-3 text-balance text-4xl font-semibold tracking-wider sm:text-5xl leading-16">
                마이크로서비스를 <span className="underline decoration-neutral-200 underline-offset-8">하나의 앱</span>
                처럼 연결합니다
              </h1>
              <p className="mt-4 text-pretty text-base leading-7 text-neutral-600 sm:text-lg">
                사용자는 서비스의 <span className="font-medium text-neutral-900">path</span>와
                <span className="font-medium text-neutral-900"> https 주소</span>만 설정하세요.
                Syrup은 상단 헤더 네비게이션과 라우팅 동기화를 제공해, 각각의 마이크로서비스가
                하나의 제품처럼 이어지게 만듭니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/admin"
                  className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  지금 설정하기
                </Link>
                <a
                  href="#how"
                  className="rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                >
                  어떻게 동작하나요
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6"
                >
                  <div className="text-sm font-semibold tracking-tight">
                    {f.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-neutral-600">
                    {f.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mt-14">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-neutral-200 bg-white p-8">
              <h2 className="text-xl font-semibold tracking-tight">
                사용자가 설정하는 것
              </h2>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                설정의 단위는 “마이크로서비스 1개 = path 1개 + https URL 1개” 입니다.
              </p>
              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <pre className="overflow-x-auto text-xs leading-5 text-neutral-800">
{`[
  { path: "/billing", url: "https://billing.example.com" },
  { path: "/catalog", url: "https://catalog.example.com" },
  { path: "/admin", url: "https://admin.example.com" }
]`}
                </pre>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-8">
              <h2 className="text-xl font-semibold tracking-tight">Syrup이 해주는 것</h2>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                  <div className="text-sm font-semibold">헤더 링크 구성</div>
                  <div className="mt-1 text-sm leading-6 text-neutral-600">
                    등록된 서비스들을 상단 헤더에 노출해 “하나의 앱” 진입 경험을 만듭니다.
                  </div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                  <div className="text-sm font-semibold">라우팅 이벤트 → host path 반영</div>
                  <div className="mt-1 text-sm leading-6 text-neutral-600">
                    마이크로서비스 내부에서 화면이 바뀌면, 본 앱의 URL도 같이 업데이트됩니다.
                  </div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                  <div className="text-sm font-semibold">탭/뒤로가기 UX 유지</div>
                  <div className="mt-1 text-sm leading-6 text-neutral-600">
                    브라우저 히스토리가 자연스럽게 쌓여 기본 네비게이션 UX가 깨지지 않습니다.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <div className="rounded-3xl border border-neutral-200 bg-white p-10">
            <h2 className="text-xl font-semibold tracking-tight">동작 흐름</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-neutral-200 p-6">
                  <div className="flex items-baseline justify-between">
                    <div className="text-sm font-semibold tracking-tight">
                      {s.title}
                    </div>
                    <div className="text-xs font-medium text-neutral-400">0{i + 1}</div>
                  </div>
                  <div className="mt-2 text-sm leading-6 text-neutral-600">
                    {s.description}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <div>
                <div className="text-sm font-semibold">바로 시작해볼까요?</div>
                <div className="mt-1 text-sm text-neutral-600">
                  서비스 목록을 등록하면 헤더 링크가 즉시 구성됩니다.
                </div>
              </div>
              <Link
                href="/admin"
                className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                /admin에서 설정하기
              </Link>
            </div>
          </div>
        </section>

        <footer className="mt-14 flex items-center justify-between border-t border-neutral-200 py-8">
          <div className="text-sm text-neutral-500">© {new Date().getFullYear()} Syrup</div>
          <div className="text-sm text-neutral-500">화이트 배경, 단단한 UX</div>
        </footer>
      </div>
    </main>
  );
}
