export const profiles = {
  vertical: { top: 9, right: 12, bottom: 20, left: 7 },
  square: { top: 21.875, right: 7, bottom: 21.875, left: 7 },
  reelsAd: { top: 0, right: 0, bottom: 35, left: 0 }
};
export const clamp = (n, min, max) => Math.max(min, Math.min(max,n));
export function parseClock(input) {
  const m = /^(?:(\d{1,5}):)?([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(input.trim());
  return m ? (+m[1] || 0)*3600 + (+m[2])*60 + (+m[3]) + (+m[4])/1000 : NaN;
}
export function formatClock(t) {
  const n = Math.round(Math.max(0,Number(t)||0)*1000);
  return `${String(Math.floor(n/60000)).padStart(2,'0')}:${String(Math.floor(n/1000)%60).padStart(2,'0')}.${String(n%1000).padStart(3,'0')}`;
}
export function parseCaptions(src) {
  const normalized = src.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const blocks = normalized.split(/\n[\t ]*\n+/);
  const cues = [], issues = [];
  for(let i=0;i<blocks.length;i++) {
    const block = blocks[i].trim();
    if(!block || /^(WEBVTT(?:[ \t]|$)|NOTE(?:[ \t\n]|$)|STYLE(?:[ \t\n]|$)|REGION(?:[ \t\n]|$))/.test(block)) continue;
    const lines=block.split('\n');
    const at = lines[0].includes('-->') ? 0 : lines[1]?.includes('-->') ? 1 : -1;
    const m = at<0 ? null : /^(\S+)\s+-->\s+(\S+)(?:\s+(.+))?$/.exec(lines[at].trim());
    const start = m ? parseClock(m[1]) : NaN, end = m ? parseClock(m[2]) : NaN;
    const text = at<0 ? '' : lines.slice(at+1).join('\n').trim();
    if (!m || !Number.isFinite(start) || !Number.isFinite(end) || end<=start || !text) { issues.push(i+1); continue; }
    cues.push({id:i+1,start,end,text,hasSettings:Boolean(m[3])});
  }
  cues.sort((a,b)=>a.start-b.start || a.id-b.id);
  return {cues,issues};
}
export function captionText(s) {
  const named={amp:'&',lt:'<',gt:'>',nbsp:'\u00a0',lrm:'\u200e',rlm:'\u200f'};
  return s.replace(/<(?:\/?(?:b|i|u|ruby|rt|c(?:\.[\w.-]+)?|lang|v)\b[^<>]*|(?:\d+:)?\d{2}:\d{2}\.\d{3})>/gi,'').replace(/&([a-z]+);/gi,(all,k)=>named[k.toLowerCase()]??all);
}
export function crossed(bounds,preset,epsilon=.3) {
  return ['top','right','bottom','left'].filter(side=>bounds[side]+epsilon<preset[side]);
}
export function activeAt(cues,t) { return cues.filter(c=>c.start<=t && c.end>t); }
export function primaryDirection(s) {
  for (const ch of s) if (/\p{Letter}/u.test(ch)) return /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u.test(ch)?'rtl':'ltr';
  return 'auto';
}
