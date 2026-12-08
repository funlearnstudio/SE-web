import {notFound} from 'next/navigation';
import {errorReference} from '@/lib/error-reference';
import {ErrorDetail} from '@/components/ErrorDetail';
export function generateStaticParams(){return errorReference.map(e=>({code:e.code}));}
export async function generateMetadata({params}:{params:Promise<{code:string}>}){
 const {code}=await params;const entry=errorReference.find(e=>e.code===code);
 return entry?{title:entry.code+' – '+entry.title.en+' | SE',description:entry.title.zh+'：'+entry.cause.zh}:{title:'SE error reference'};
}
export default async function ErrorPage({params}:{params:Promise<{code:string}>}){
 const {code}=await params;const entry=errorReference.find(e=>e.code===code);
 if(!entry)notFound();return <ErrorDetail entry={entry}/>;
}
