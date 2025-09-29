import type { NextConfig } from "next";
import createBundleAnalyzer from "@next/bundle-analyzer";
import path from "path";

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === "true"
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "src/shared/styles")],
    prependData: `@use "mixins" as *;`
  }
};

export default withBundleAnalyzer(nextConfig);
