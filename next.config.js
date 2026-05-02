/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Permitimos imágenes desde Unsplash y Random User para los avatares de staff médico
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'randomuser.me' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
    ],
  },
  // Transpilamos three para evitar errores de SSR en algunos entornos
  transpilePackages: ['three'],
};

module.exports = nextConfig;
