import { modules } from './modules';

const SE_KEYWORDS = new Set('if else match case try for in while repeat break continue give fail wait await and or not use make type html css js style when page native read'.split(' '));
const SE_TYPES = new Set('Int Num Text Bool Bytes List Map Set Function Unknown Option Result Task None Path File Duration Time Error'.split(' '));
const SE_BUILTINS = new Set('say ask set bytes int integer num double float text string bool boolean char'.split(' '));
const SE_CONSTANTS = new Set(['true', 'false', 'none']);
const SE_MODULES = new Set([...modules.map((item) => item.name), 'webui', 'browser', 'ui']);
const WEB_TAGS = new Set('main section article header footer nav div span h1 h2 h3 h4 p a button input label form textarea select option img ul ol li pre code table thead tbody tr th td br hr strong em'.split(' '));
const WEB_CSS = new Set('padding margin background color font_size font_family font_weight border border_radius box_shadow display flex grid gap align_items justify_content width height max_width min_height opacity cursor text_align line_height'.split(' '));

function escapeHtml(value: string) {
  return value.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char] || char));
}

export function highlightSe(source: string) {
  let html = '';
  let index = 0;
  let declaration: 'function' | 'type' | null = null;
  const push = (kind: string, value: string) => { html += `<span class="se-token se-${kind}">${escapeHtml(value)}</span>`; };

  while (index < source.length) {
    const rest = source.slice(index);
    const comment = rest.match(/^#[^\n]*/);
    if (comment) { push('comment', comment[0]); index += comment[0].length; continue; }
    const string = rest.match(/^"(?:\\.|[^"\\])*"?/);
    if (string) { push('string', string[0]); index += string[0].length; continue; }
    const number = rest.match(/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?(?:ms|s|min)?\b/);
    if (number) { push('number', number[0]); index += number[0].length; continue; }
    const word = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (word) {
      const value = word[0];
      if (declaration) { push(declaration === 'function' ? 'function' : 'type-name', value); declaration = null; }
      else if (SE_CONSTANTS.has(value)) push('constant', value);
      else if (source[index - 1] === '.') push('member', value);
      else if (SE_TYPES.has(value)) push('type', value);
      else if (SE_BUILTINS.has(value)) push('builtin', value);
      else if (SE_MODULES.has(value)) push('module', value);
      else if (/^\s*$/.test(source.slice(source.lastIndexOf('\n', index - 1) + 1,index)) && WEB_TAGS.has(value)) push('function',value);
      else if (/^\s*$/.test(source.slice(source.lastIndexOf('\n', index - 1) + 1,index)) && WEB_CSS.has(value)) push('member',value);
      else if (SE_KEYWORDS.has(value)) { push('keyword', value); if (value === 'make') declaration = 'function'; if (value === 'type') declaration = 'type'; }
      else {
        const previous = source[index - 1];
        push(previous === '.' ? 'member' : 'plain', value);
      }
      index += value.length;
      continue;
    }
    const operator = rest.match(/^(?:\+=|-=|\*=|\/=|%=|==|!=|<=|>=|\.\.|->|[=+\-*\/%<>:])/);
    if (operator) { push('operator', operator[0]); index += operator[0].length; continue; }
    html += escapeHtml(source[index]);
    index += 1;
  }
  return html + (source.endsWith('\n') ? ' ' : '');
}


// Practice editor: lexical highlighting, not a parser or semantic checker.
const words=(s:string)=>new Set(s.split(/\s+/));
const commonTypes=words('void bool boolean byte char short int long float double signed unsigned size_t wchar_t char8_t char16_t char32_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t auto String Object Integer Long Double Boolean Character Scanner List ArrayList Map HashMap Set HashSet StringBuilder Optional vector string array deque queue stack priority_queue unordered_map unordered_set map set pair tuple complex');
const cppKeywords=words('alignas alignof asm break case catch class concept const consteval constexpr constinit const_cast continue co_await co_return co_yield default delete do dynamic_cast else enum explicit export extern final for friend goto if inline mutable namespace new noexcept operator override private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this thread_local throw try typedef typeid typename union using virtual volatile while _Alignas _Alignof _Atomic _Generic _Noreturn _Static_assert _Thread_local restrict');
const javaKeywords=words('abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public record return sealed non-sealed permits static strictfp super switch synchronized this throw throws transient try var volatile while yield module requires exports opens uses provides with');
const pythonKeywords=words('and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield');
const pythonBuiltins=words('abs all any ascii bin bool bytearray bytes callable chr classmethod compile complex dict dir divmod enumerate eval exec filter float format frozenset getattr globals hasattr hash help hex id input int isinstance issubclass iter len list locals map max memoryview min next object oct open ord pow print property range repr reversed round set setattr slice sorted staticmethod str sum super tuple type vars zip __import__');
const nativeBuiltins=words('printf scanf puts gets getchar putchar malloc calloc realloc free sizeof memcpy memset strlen strcmp strcpy fopen fclose fprintf fscanf sqrt pow abs exit cin cout cerr endl sort stable_sort reverse lower_bound upper_bound binary_search max min swap getline move make_pair println print nextInt nextLong nextDouble nextLine hasNextInt readLine parseInt valueOf length size add push_back pop_back emplace_back begin end');
const constants=words('true false nullptr NULL null True False None EOF stdin stdout stderr');
const pythonTypes=words('int float str bool list dict set tuple bytes object complex range');
export function highlightLanguage(source:string,language:string):string {
 if(language==='se')return highlightSe(source);
 const py=language==='python',java=language==='java',keywords=py?pythonKeywords:java?javaKeywords:cppKeywords;
 let html='',i=0,decl='';
 const push=(kind:string,value:string)=>{html+='<span class="se-token se-'+kind+'">'+escapeHtml(value)+'</span>';};
 while(i<source.length){
  const rest=source.slice(i);
  let m:RegExpMatchArray|null;
  if(py&&(m=rest.match(/^#[^\n]*/))){push('comment',m[0]);i+=m[0].length;continue;}
  if(!py&&(m=rest.match(/^\/\/[^\n]*|^\/\*[\s\S]*?(?:\*\/|$)/))){push('comment',m[0]);i+=m[0].length;continue;}
  if(!py&&!java&&(m=rest.match(/^#\s*[A-Za-z_]\w*/))){push('preprocessor',m[0]);i+=m[0].length;continue;}
  if(java&&(m=rest.match(/^@[A-Za-z_$][\w$]*/))){push('preprocessor',m[0]);i+=m[0].length;continue;}
  if(py&&(m=rest.match(/^(?:[rRbBuUfF]{0,2})(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$))/))){push('string',m[0]);i+=m[0].length;continue;}
  if(java&&(m=rest.match(/^"""[\s\S]*?(?:"""|$)/))){push('string',m[0]);i+=m[0].length;continue;}
  if((m=rest.match(py?/^(?:[rRbBuUfF]{0,2})(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)/:/^(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)/))){push('string',m[0]);i+=m[0].length;continue;}
  if((m=rest.match(/^(?:0[xX][\da-fA-F_']+|0[bB][01_']+|0[oO][0-7_]+|(?:\d[\d_']*(?:\.[\d_']*)?|\.\d[\d_']*)(?:[eE][+-]?[\d_]+)?)(?:[uUlLfFdDjJ]+)?/))){push('number',m[0]);i+=m[0].length;continue;}
  if((m=rest.match(/^[A-Za-z_$][\w$]*/))){
   const v=m[0],after=rest.slice(v.length);
   if(decl){push(decl,v);decl='';}
   else if(constants.has(v))push('constant',v);
   else if(keywords.has(v)){push('keyword',v);if(v==='def')decl='function';if(['class','struct','interface','enum','record'].includes(v))decl='type-name';}
   else if((py?pythonTypes:commonTypes).has(v))push('type',v);
   else if((py?pythonBuiltins:nativeBuiltins).has(v))push('builtin',v);
   else if(/^\s*\(/.test(after))push('function',v);
   else if(source[i-1]==='.'||source.slice(Math.max(0,i-2),i)==='::')push('member',v);
   else if(['std','java','System','Math','sys','math','collections','numpy','random'].includes(v))push('module',v);
   else push('plain',v);
   i+=v.length;continue;
  }
  if((m=rest.match(/^(?:==|!=|<=|>=|<<|>>|\+\+|--|->|::|\*\*|\/\/|&&|\|\||[=+\-*/%<>!&|^~?:])/))){push('operator',m[0]);i+=m[0].length;continue;}
  if(rest[0]==='\n')decl='';
  html+=escapeHtml(rest[0]);i++;
 }
 return html+(source.endsWith('\n')?' ':'');
}
