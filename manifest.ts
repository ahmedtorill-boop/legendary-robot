import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'الصعيدي – سنترال الصعيدي', short_name: 'الصعيدي', start_url: '/', display: 'standalone',
    dir: 'rtl', lang: 'ar', background_color: '#ffffff', theme_color: '#C8102E',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
