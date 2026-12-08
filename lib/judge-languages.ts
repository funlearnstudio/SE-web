export const judgeLanguages=[
 {id:'se',label:'SE 0.10.4',file:'main.se',runtime:'se',version:'0.10.4',starter:'# Write SE here\n'},
 {id:'python',label:'Python 3',file:'main.py',runtime:'python',version:'',starter:'# Read from standard input; print the answer.\n'},
 {id:'cpp',label:'C++',file:'main.cpp',runtime:'c++',version:'',starter:'#include <iostream>\nusing namespace std;\n\nint main() {\n    // Read input and print the answer.\n    return 0;\n}\n'},
 {id:'c',label:'C',file:'main.c',runtime:'c',version:'',starter:'#include <stdio.h>\n\nint main(void) {\n    /* Read input and print the answer. */\n    return 0;\n}\n'},
 {id:'java',label:'Java (beta)',file:'Main.java',runtime:'java',version:'',starter:'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Read input and print the answer.\n    }\n}\n'},
] as const;
export type JudgeLanguage=typeof judgeLanguages[number]['id'];
export type RemoteVerdict='AC'|'WA'|'CE'|'RE'|'TLE'|'OLE'|'IE'|'OK';
export type RemoteResult={status:RemoteVerdict;actual:string;detail?:string;timeMs?:number};
export function equivalentOutput(id:string,actual:string,expected:string){
 const norm=(s:string)=>s.replace(/\r\n/g,'\n').trim();
 const a=norm(actual),b=norm(expected);
 if(id==='math-ceil'&&b==='0'&&a==='-0')return true;
 return a===b;
}
