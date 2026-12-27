/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Old booking page from the app agency site.
      { source: "/meeting", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
