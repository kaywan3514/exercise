const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "cdn.dummyjson.com" }],
  },
  turbopack: {},
};

export default nextConfig;

// ----------------------------------------------
// import withSerwistInit from "@serwist/next";
// // import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// // initOpenNextCloudflareForDev();

// const withSerwist = withSerwistInit({
//   swSrc: "app/sw.ts",
//   swDest: "public/sw.js",
//   // disable: process.env.NODE_ENV === "development",
//   disable:true
// });

// const nextConfig = {
//   images: {
//     unoptimized: true,
//     remotePatterns: [{ protocol: "https", hostname: "cdn.dummyjson.com" }],
//   },
//   turbopack: {},
// };

// export default withSerwist(nextConfig);

// !!!!!! ----------------------------- .ts
// import type { NextConfig } from "next";
// import withPWAInit from "@ducanh2912/next-pwa";
// // import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// // initOpenNextCloudflareForDev();

// const withPWA = withPWAInit({
//   dest: "public",
//   disable: process.env.NODE_ENV === "development",
// // disable:true,
//   register: true,
//   workboxOptions: {
//     skipWaiting: true,
//     clientsClaim: true,
//   },
// });

// const nextConfig: NextConfig = {
//   output: "standalone",
//   images: {
//     unoptimized: true,
//     remotePatterns: [{ protocol: "https", hostname: "cdn.dummyjson.com" }],
//   },
//   turbopack: {},
// };

// export default withPWA(nextConfig);

// !--------------------------------------
// import type { NextConfig } from "next";
// import withPWAInit from "@ducanh2912/next-pwa";
// import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// initOpenNextCloudflareForDev();

// const withPWA = withPWAInit({
//   dest: "public",
//   disable: process.env.NODE_ENV === "development",
//   register: true,
//   cacheOnFrontEndNav: true,
//   aggressiveFrontEndNavCaching: true,
//   reloadOnOnline: true,
//   workboxOptions: {
//     disableDevLogs: true,
//     skipWaiting: true, // 👈 این خط را به داخل اینجا منتقل کردم
//     clientsClaim: true, // 👈 این خط را هم به داخل اینجا منتقل کردم
//   },
// });

// const nextConfig: NextConfig = {
//   images: {
//     unoptimized: true,
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "cdn.dummyjson.com",
//       },
//     ],
//   },
// };

// export default withPWA(nextConfig);

// *--------------------------------------------------------------
// import type { NextConfig } from "next";
// import withPWAInit from "@ducanh2912/next-pwa";
// import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
// initOpenNextCloudflareForDev();
// const withPWA = withPWAInit({
//   dest: "public",
//   disable: process.env.NODE_ENV === "development",
//   // disable: true,
//   register: true,
//   workboxOptions: {
//     skipWaiting: true,
//     clientsClaim: true,
//   },
// });
// ! اصلاحیه withPWA:
// const withPWA = withPWAInit({
//   dest: "public",
//   disable: process.env.NODE_ENV === "development",
//   register: true,
//   skipWaiting: true,
//   // 👇 اضافه کردن این گزینه‌ها برای سازگاری با OpenNext
//   cacheOnFrontEndNav: true,
//   aggressiveFrontEndNavCaching: true,
//   reloadOnOnline: true,
//   workboxOptions: {
//     disableDevLogs: true,
//   },
// });
// const nextConfig: NextConfig = {
//   images: {
//     unoptimized: true,
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "cdn.dummyjson.com",
//       },
//     ],
//   },
//   turbopack: {},
// };

// export default withPWA(nextConfig);

// ----------------------------------------------------------------------
