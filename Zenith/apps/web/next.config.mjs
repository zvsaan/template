/** @type {import('next').NextConfig} */
const nextConfig = {
  // Paket bersama di packages/shared ditulis dalam TypeScript — biarkan Next
  // yang mengompilasinya.
  transpilePackages: ["@zenith/shared"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
