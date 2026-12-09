import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import NextTopLoader from "nextjs-toploader";
import { ThemeProvider } from "@/components/ThemeProvider";
import MiniCart from "@/components/MiniCart";
import { Hydration } from "@/components/Hydration";
import ServiceWorkerRegister from "./sw-register";
const inter = Inter({ subsets: ["latin"] });

// ! کامل کردن متا دیتا برای ایفون ::
export const metadata: Metadata = {
  title: "SHOP.CO",
  description: "Find clothes that matches your style",
  manifest: "/manifest.webmanifest", // 👈 اتصال به فایل مینی‌فست
  appleWebApp: {
    // 👈 تنظیمات مخصوص آیفون برای نصب اپ
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SHOP.CO",
  },
};
// 👈 تنظیم رنگ نوار بالای مرورگر در اندروید
export const viewport: Viewport = {
  themeColor: "#000000",
};

// ---------------
// export const metadata: Metadata = {
//   title: "SHOP.CO",
//   description: "Find clothes that matches your style",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-white dark:bg-[#0A0A0A] text-black dark:text-white antialiased overflow-x-hidden transition-colors duration-300`}
      >
        <ServiceWorkerRegister />
        <Hydration />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextTopLoader color="#FF3333" showSpinner={false} />
          <Header />
          <MiniCart />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#000",
                color: "#fff",
                borderRadius: "10px",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
