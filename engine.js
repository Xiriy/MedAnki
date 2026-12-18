// One fact per line. Preserve the author's wording on both sides.
function parseNotes(text) {
  const cards = [], skipped = [], seen = new Set();
  let pending = null, duplicates = 0;
  function add(front, back, line) {
    front = front.trim();
    back = back.trim();
    if (!front || !back) return skipped.push(line);
    const id = JSON.stringify([front, back]);
    if (seen.has(id)) { duplicates++; return; }
    seen.add(id);
    cards.push({front, back});
  }
  text.split(/\r\n?|\n/).forEach((raw, i) => {
    const line = raw.trim().replace(/^(?:[-*•]|\d+[.)])\s+/, '');
    if (!line) return;
    if (pending) {
      if (/^A:\s*/i.test(line)) {
        add(pending.front, line.slice(2), pending.line);
        pending = null;
        return;
      }
      skipped.push(pending.line);
      pending = null;
    }
    if (/^Q:/i.test(line)) {pending = {front:line.slice(2), line:i+1}; return;}
    if (/^A:(?:\s|$)/i.test(line)) {skipped.push(i+1);return;}
    const pair = line.match(/^(.+?)(?:\t+|::?|：|→|->|\s+[–—-]\s+)(.*)$/u);
    if (pair) return add(pair[1], pair[2], i+1);
    const fact = line.match(/^(.+?)\s+(is|are)\s+(.+)$/i);
    if (fact) return add('What '+fact[2].toLowerCase()+' '+fact[1]+'?', fact[3], i+1);
    skipped.push(i+1);
  });
  if (pending) skipped.push(pending.line);
  return {cards, skipped, duplicates};
}
function ankiText(cards) {
  const field = s => '"' + s.trim().replace(/[\t\r\n]+/g,' ').replace(/"/g,'""') + '"';
  if (!cards.length || cards.some(c=>!c.front.trim() || !c.back.trim())) throw Error('Complete both sides of each card.');
  return '#separator:Tab\n#html:false\n'+cards.map(c=>field(c.front)+'\t'+field(c.back)).join('\n')+'\n';
}
if (typeof module !== 'undefined') module.exports = {parseNotes, ankiText};
