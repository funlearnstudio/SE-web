import {basics} from './practice-basics';
import {loops} from './practice-loops';
import {advancedPractice} from './practice-advanced';
import {modulePractice} from './practice-modules';
import {applicationsA} from './practice-applications-a';
import {applicationsB} from './practice-applications-b';
export type Localized={zh:string;en:string};
export type Problem={id:string;category:string;level:number;title:Localized;description:Localized;input:Localized;output:Localized;starter:string;solution:string;cases:{input:string;output:string}[];invalidCases:{input:string;reason:Localized}[];mode:string;modules:string[];hint:Localized;number:number;kind?:'application';after?:string};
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
const originalProblems:Problem[]=[...basics,...loops,...advancedPractice,...modulePractice].map((p,i)=>({...p,number:i+1}));
const applications:Problem[]=[...applicationsA,...applicationsB].map((p,i)=>({...p,kind:'application',number:originalProblems.length+i+1}));
// Preserve all 160 existing identifiers and display numbers. Insert each challenge after its prerequisite.
export const problems:Problem[]=originalProblems.flatMap(p=>[p,...applications.filter(a=>a.after===p.id)]);
export const byId=Object.fromEntries(problems.map(p=>[p.id,p]));
export const levels=[{id:1,zh:'入門',en:'Starter'},{id:2,zh:'簡單',en:'Easy'},{id:3,zh:'基礎進階',en:'Intermediate'},{id:4,zh:'進階',en:'Advanced'},{id:5,zh:'挑戰',en:'Challenge'}];
export const practiceNumber=(p:Problem)=>'SE'+String(p.number).padStart(3,'0');
