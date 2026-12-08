import type { MetadataRoute } from 'next';
import { labSections } from '@/lib/lab-content';
import { errorReference } from '@/lib/error-reference';
import { modules } from '@/lib/modules';
import { syntaxLessons } from '@/lib/lessons';

const base = 'https://se.stevexlab.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/learn', '/modules', '/playground', '/web', '/web/playground', '/tools', '/errors', '/lab', '/install'];
  return [
    ...pages.map((path) => ({ url: base + (path || '/') })),
    ...labSections.map(s=>({url:base+'/lab/'+s.id})),
    ...errorReference.map(e=>({url:base+'/errors/'+e.code})),
    ...syntaxLessons.map(lesson => ({url:base+'/learn/'+lesson.slug})),
    ...modules.map((module) => ({
      url: base + '/modules/' + encodeURIComponent(module.name),
    })),
  ];
}
