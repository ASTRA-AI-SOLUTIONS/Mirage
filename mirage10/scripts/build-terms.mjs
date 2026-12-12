// Renders workspace/legal/terms-of-service.md VERBATIM (markdown -> HTML only, no wording edits)
// into public/terms.html using content/legal/terms-template.html (same layout as /privacy).
// Refuses to run unless the legal gate file exists:
//   node scripts/build-terms.mjs <path-to-workspace/legal>
import fs from 'node:fs'; import path from 'node:path';
const legal = process.argv[2] || path.resolve(import.meta.dirname, '../../../../legal');
if (!fs.existsSync(path.join(legal, '_TERMS_READY.txt'))) { console.error('BLOCKED: ' + legal + '/_TERMS_READY.txt absent'); process.exit(2); }
const md = fs.readFileSync(path.join(legal, 'terms-of-service.md'), 'utf8').replace(/\r/g, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const out = []; let para = [], list = null;
const flushP = () => { if (para.length) { out.push('<p>' + para.map(inline).join('<br>\n') + '</p>'); para = []; } };
const flushL = () => { if (list) { out.push(`<${list.t}>` + list.items.map(i => '<li>' + inline(i) + '</li>').join('') + `</${list.t}>`); list = null; } };
for (const line of md.split('\n')) {
  let m;
  if (!line.trim()) { flushP(); flushL(); continue; }
  if ((m = line.match(/^(#{1,4})\s+(.*)$/))) { flushP(); flushL(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); continue; }
  if (/^\s*(---|\*\*\*)\s*$/.test(line)) { flushP(); flushL(); out.push('<hr>'); continue; }
  if ((m = line.match(/^\s*(\d+)\.\s+(.*)$/)) || (m = line.match(/^\s*([-*])\s+(.*)$/))) {
    flushP(); const t = /\d/.test(m[1]) ? 'ol' : 'ul';
    if (list && list.t !== t) flushL(); if (!list) list = { t, items: [] }; list.items.push(m[2]); continue; }
  if (list) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
  para.push(line.trim());
}
flushP(); flushL();
const tpl = fs.readFileSync(path.resolve(import.meta.dirname, '../content/legal/terms-template.html'), 'utf8');
fs.writeFileSync(path.resolve(import.meta.dirname, '../public/terms.html'), tpl.replace('<!--TERMS_BODY-->', out.join('\n')));
console.log('wrote public/terms.html');
