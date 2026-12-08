import type { MetadataRoute } from 'next';
import { modules } from '@/lib/modules';
import { syntaxLessons } from '@/lib/lessons';

const base = 'https://se.stevexlab.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/learn', '/modules', '/playground', '/web', '/web/playground', '/tools', '/install'];
  return [
    ...pages.map((path) => ({ url: base + (path || '/') })),
    ...syntaxLessons.map(lesson => ({url:base+'/learn/'+lesson.slug})),
    ...modules.map((module) => ({
      url: base + '/modules/' + encodeURIComponent(module.name),
    })),
  ];
}
