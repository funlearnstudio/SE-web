import {basics} from './practice-basics';
import {loops} from './practice-loops';
import {advancedPractice} from './practice-advanced';
import {modulePractice} from './practice-modules';
import {applicationsA} from './practice-applications-a';
import {applicationsB} from './practice-applications-b';
import {applicationClarifications} from './practice-application-clarifications';
import {clarifications} from './practice-clarifications';
import {challengesA} from './practice-challenges-a';
import {challengesB} from './practice-challenges-b';
import {challengesC} from './practice-challenges-c';
import {challengesD} from './practice-challenges-d';
import {expandedA} from './practice-expanded-a';
import {expandedB} from './practice-expanded-b';
import {expandedC} from './practice-expanded-c';
import {expandedD} from './practice-expanded-d';
import {allTopics,topicAnchors,legacyTopic} from './practice-topics';
export type Localized={zh:string;en:string};
export type Problem={id:string;category:string;level:number;title:Localized;description:Localized;input:Localized;output:Localized;starter:string;solution:string;cases:{input:string;output:string}[];invalidCases:{input:string;reason:Localized}[];mode:string;modules:string[];hint:Localized;number:number;topic?:string;batch?:number;kind?:'application'|'challenge';after?:string;requirements?:string[];definition?:Localized;variables?:Localized;outputFields?:Localized;sampleExplanation?:Localized};
export const categories=[
 {id:'basics',zh:'基礎運算與輸入輸出',en:'Basics and I/O',lesson:'hello-se'},
 {id:'conditions',zh:'條件判斷與邏輯',en:'Conditions and logic',lesson:'conditions'},
 {id:'loops',zh:'迴圈與累加',en:'Loops and accumulation',lesson:'loops'},
 {id:'numbers',zh:'數論與數學演算法',en:'Number theory',lesson:'practice-algorithms'},
 {id:'arrays',zh:'陣列、搜尋與排序',en:'Arrays, search and sort',lesson:'collections'},
 {id:'functions',zh:'函式、遞迴與進階語法',en:'Functions and advanced syntax',lesson:'functions'},
 {id:'math-library',zh:'數學與統計函式庫',en:'Math and statistics libraries',lesson:'modules'},
 {id:'data-library',zh:'資料處理與其他函式庫',en:'Data and other libraries',lesson:'modules'}
];
const originalProblems:Problem[]=[...basics,...loops,...advancedPractice,...modulePractice].map((p,i)=>{
 const c=clarifications[p.id];
 if(!c)throw new Error('Missing explicit problem contract: '+p.id);
 return {...p,number:i+1,variables:{zh:c.vars,en:p.input.en},definition:{zh:c.rule,en:p.description.en},outputFields:{zh:c.out,en:p.output.en},description:{zh:p.description.zh+'\n\n本題的目標是依照下列變數及數學／邏輯定義，求出指定結果。請依實際輸入計算，不可固定輸出範例答案。',en:p.description.en+' Use the input values rather than hard-coded example answers.'},input:{zh:c.vars+'。'+p.input.zh,en:p.input.en},output:{zh:c.out+'。只輸出指定內容，不加提示或欄位名稱。',en:p.output.en}};
});
const applications:Problem[]=[...applicationsA,...applicationsB].map((p,i)=>{
 const c=applicationClarifications[p.id];
 if(!c)throw new Error('Missing application contract '+p.id);
 return {...p,kind:'application',number:originalProblems.length+i+1,description:{zh:c.story+'\n\n'+p.description.zh,en:p.description.en},variables:{zh:c.vars,en:p.input.en},definition:{zh:c.rule,en:p.description.en},outputFields:{zh:c.out,en:p.output.en},output:{zh:c.out+'。'+p.output.zh,en:p.output.en}};
});
// Preserve all 160 existing identifiers and display numbers. Insert each challenge after its prerequisite.
const challenges:Problem[]=[...challengesA,...challengesB,...challengesC,...challengesD].map((p,i)=>({...p,kind:'challenge',number:originalProblems.length+applications.length+i+1,outputFields:p.output}));
const previous:Problem[]=originalProblems.flatMap(p=>[p,...applications.filter(a=>a.after===p.id).flatMap(a=>[a,...challenges.filter(c=>c.after===a.id)])]).map(p=>({...p,topic:legacyTopic(p)}));
const expanded:Problem[]=[...expandedA,...expandedB,...expandedC,...expandedD].map((p,i)=>({...p,kind:'application',number:241+i,after:topicAnchors[p.topic]}));
export const problems:Problem[]=previous.flatMap(p=>[p,...expanded.filter(a=>a.after===p.id)]);
export const topics=allTopics.filter(t=>problems.some(p=>p.topic===t.id));
export const byId=Object.fromEntries(problems.map(p=>[p.id,p]));
export const levels=[{id:1,zh:'入門',en:'Starter'},{id:2,zh:'簡單',en:'Easy'},{id:3,zh:'基礎進階',en:'Intermediate'},{id:4,zh:'進階',en:'Advanced'},{id:5,zh:'挑戰',en:'Challenge'}];
export const practiceNumber=(p:Problem)=>'SE'+String(p.number).padStart(3,'0');
