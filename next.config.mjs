/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/z-social",
        destination: "/servicos/social-media",
        permanent: true,
      },
      {
        source: "/black",
        destination: "/cybermonday",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
