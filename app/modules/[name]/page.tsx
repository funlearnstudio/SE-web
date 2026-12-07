import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ModulePageClient } from '@/components/ModulePageClient';
import { moduleByName, modules } from '@/lib/modules';

export function generateStaticParams() {
  return modules.map((module) => ({ name: module.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const module = moduleByName[name];
  if (!module) return { robots: { index: false, follow: false } };
  const title = module.name + ' module';
  const description = module.description.en;
  const url = '/modules/' + encodeURIComponent(module.name);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: title + ' | SE Programming Language', description, url, type: 'website' },
  };
}

export default async function ModulePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const module = moduleByName[name];
  if (!module) notFound();
  return <ModulePageClient module={module} />;
}
