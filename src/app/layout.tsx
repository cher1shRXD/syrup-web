import type { Metadata } from "next";
import { ToastContainer } from "@cher1shrxd/toast";
import "./globals.css";
import { ModalProvider } from "@cher1shrxd/modal";
import { LoadingBar } from "@cher1shrxd/loading";
import Header from "@/components/common/Header";

export const metadata: Metadata = {
  title: "Syrup",
  description:
    "마이크로서비스를 하나의 앱처럼 연결하는 호스트: 헤더 링크 + 라우팅 동기화",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <ToastContainer />
        <LoadingBar />
        <ModalProvider />
        <Header />
        {children}
      </body>
    </html>
  );
}
