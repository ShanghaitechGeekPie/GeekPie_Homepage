import localFont from "next/font/local";

export const isotonic = localFont({
  src: [
    {
      path: "./fonts/isotonic/Isotonic-Lt.woff",
      weight: "500",
    },
  ],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
