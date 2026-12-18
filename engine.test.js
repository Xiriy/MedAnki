const test=require('node:test');
const assert=require('node:assert/strict');
const {parseNotes,ankiText}=require('./engine');
test('Arabic and English pairs',()=>{
  assert.deepEqual(parseNotes('قلب: Heart\r\n- Term → Value').cards,
    [{front:'قلب',back:'Heart'},{front:'Term',back:'Value'}]);
});
test('preserves additional delimiters',()=>{
  assert.equal(parseNotes('a::b:c').cards[0].back,'b:c');
});
test('Q and A',()=>{
  assert.deepEqual(parseNotes('Q: Who?\nA: Me').cards,[{front:'Who?',back:'Me'}]);
});
test('flags incomplete notes',()=>{
  assert.deepEqual(parseNotes('Q: missing\nword\nempty:\nQ: end').skipped,[1,2,3,4]);
});
test('exact duplicates only',()=>{
  const result=parseNotes('a:b\na:b\na:c');
  assert.equal(result.duplicates,1);
  assert.equal(result.cards.length,2);
});
test('simple sentences',()=>{
  assert.equal(parseNotes('Cells are units').cards[0].front,'What are Cells?');
});
test('tab export, escaping, Unicode and line breaks',()=>{
  assert.equal(ankiText([{front:'قلب',back:'"a"\nb\tc'}]),'#separator:Tab\n#html:false\n"قلب"\t"""a"" b c"\n');
});
test('refuses empty or incomplete output',()=>{
  assert.throws(()=>ankiText([]));
  assert.throws(()=>ankiText([{front:'a',back:' '}]));
});
