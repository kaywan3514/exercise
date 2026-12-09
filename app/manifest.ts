import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SHOP.CO - Modern E-Commerce",
    short_name: "SHOP.CO",
    description: "Find clothes that matches your style",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}

// !----------------------------
// import type { MetadataRoute } from "next";

// export const dynamic = "force-static";

// export default function manifest(): MetadataRoute.Manifest {
//   return {
//     name: "SHOP.CO - Modern E-Commerce",
//     short_name: "SHOP.CO",
//     description: "Find clothes that matches your style",
//     start_url: "/",
//     display: "standalone",
//     background_color: "#ffffff",
//     theme_color: "#000000",
//     icons: [
//       {
//         src: "/icon-192x192.png",
//         sizes: "192x192",
//         type: "image/png",
//       },
//       {
//         src: "/icon-512x512.png",
//         sizes: "512x512",
//         type: "image/png",
//       },
//     ],
//   };
// }

// --------------------------------------------------
// import type { MetadataRoute } from "next";
// export const dynamic = "force-static";
// export default function manifest(): MetadataRoute.Manifest {
//   return {
//     name: "SHOP.CO - Modern E-Commerce",
//     short_name: "SHOP.CO",
//     description: "Find clothes that matches your style",
//     start_url: "/",
//     display: "standalone",
//     background_color: "#ffffff",
//     theme_color: "#000000",
//     icons: [
//       {
//         src: "/icon-192x192.png",
//         sizes: "192x192",
//         type: "image/png",
//       },
//       {
//         src: "/icon-512x512.png",
//         sizes: "512x512",
//         type: "image/png",
//       },
//     ],
//   };
// }
