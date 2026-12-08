import {notFound} from 'next/navigation';
import {byId,problems,practiceNumber} from '@/lib/practice';
import {PracticeProblem} from '@/components/Practice';
export function generateStaticParams(){return problems.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const p=Object.hasOwn(byId,id)?byId[id]:undefined;return {title:p?practiceNumber(p)+' '+p.title.en+' | SE Practice':'SE Practice',description:p?.description.zh};}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const p=Object.hasOwn(byId,id)?byId[id]:undefined;if(!p)notFound();return <PracticeProblem key={p.id} problem={p}/>;}
