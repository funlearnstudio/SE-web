import {notFound} from 'next/navigation';
import {labSections} from '@/lib/lab-content';
import {LabSection} from '@/components/LabSection';
export function generateStaticParams(){return labSections.filter(s=>s.id!=='judge').map(s=>({section:s.id}));}
export async function generateMetadata({params}:{params:Promise<{section:string}>}){const {section}=await params;const s=labSections.find(x=>x.id===section);return {title:(s?.title.en||'Developer hub')+' | SE',description:s?.description.zh};}
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!labSections.some(s=>s.id===section))notFound();return <LabSection section={section}/>;}
