import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
// next.config.js
const withPWA = require("next-pwa")({
  dest: "public", // service worker output
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development", // hanya aktif di production
});

module.exports = withPWA({
  reactStrictMode: true,
});
