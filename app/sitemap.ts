import type { MetadataRoute } from 'next';
import { modules } from '@/lib/modules';

const base = 'https://se.stevexlab.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/learn', '/modules', '/playground', '/web', '/web/playground', '/tools', '/install'];
  return [
    ...pages.map((path) => ({ url: base + (path || '/') })),
    ...modules.map((module) => ({
      url: base + '/modules/' + encodeURIComponent(module.name),
    })),
  ];
}
