import type { MetadataRoute } from 'next';
import { errorReference } from '@/lib/error-reference';
import { modules } from '@/lib/modules';
import { syntaxLessons } from '@/lib/lessons';

const base = 'https://se.stevexlab.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/learn', '/modules', '/playground', '/web', '/web/playground', '/tools', '/errors', '/install'];
  return [
    ...pages.map((path) => ({ url: base + (path || '/') })),
    ...errorReference.map(e=>({url:base+'/errors/'+e.code})),
    ...syntaxLessons.map(lesson => ({url:base+'/learn/'+lesson.slug})),
    ...modules.map((module) => ({
      url: base + '/modules/' + encodeURIComponent(module.name),
    })),
  ];
}
