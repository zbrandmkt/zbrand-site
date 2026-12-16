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
      {
        // link da bio do Leto mudou para o domínio dele; chaveiros NFC antigos apontam pra cá
        source: "/leto/:path*",
        destination: "https://letodosanjos.com.br",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
