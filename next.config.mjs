/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow the sandbox's proxied preview host to load dev resources and HMR.
  allowedDevOrigins: ["*.e2b.app"],
  // The previous static site exposed every page at /<name>.html.
  // Keep those URLs working (and indexed) while the app uses clean routes.
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:slug.html", destination: "/:slug" },
    ];
  },
  // Services were reorganised into the seven-item list below. Keep the old
  // URLs working for bookmarks and search results.
  async redirects() {
    return [
      {
        source: "/residential-solar-installation",
        destination: "/residential-solar-inverter-installation",
        permanent: true,
      },
      {
        source: "/commercial-solar-installation",
        destination: "/commercial-solar-inverter-installation",
        permanent: true,
      },
      {
        source: "/inverter-systems",
        destination: "/custom-system-design",
        permanent: true,
      },
      {
        source: "/lithium-battery-storage",
        destination: "/maintenance",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
