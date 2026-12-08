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

