/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // three / @react-three ship modern ESM; transpiling keeps Next's build happy
  // across versions and avoids occasional "Cannot use import statement" issues.
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  experimental: {
    // drei pulls in a few packages that benefit from optimized barrel imports.
    optimizePackageImports: ["@react-three/drei"],
  },
};

export default nextConfig;
