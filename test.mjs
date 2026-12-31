import {make,grade,answer,record,kind} from './dist/engine.js'
import {extra} from './dist/drill.js'
import {mastery} from './dist/mastery.js'
import bank from './dist/bank.json' with {type:'json'}
import assert from 'node:assert/strict'
const items=bank.concat(extra(bank))
assert.equal(items.length,74)
for(let n=0;n<40;n++)for(const b of items){
 const x=make(b)
 assert.equal(grade(x),null)
 if(x.o.length===4)assert.equal(new Set(x.o).size,4)
 if(x.o.length===6)assert.equal(new Set(x.k).size,3)
 x.ans=x.o.length?[...x.k]:[x.k.split('~')[0],x.verdict]
 assert.equal(grade(x),true)
 if(x.o.length===4)assert.equal(answer(x,true),b.o[b.k-1])
 x.ans=['wrong','wrong','wrong']
 assert.equal(grade(x),false)
}
let s={stats:{},seen:{}}
extra(bank).slice(0,6).forEach((b,i)=>{const x=make(b);x.ans=[x.k];record(s,x,i>>1);record(s,x,i>>1)})
assert.equal(mastery(s.stats['topic:냉동 사이클']).status,'기초 이해 완료')
console.log('74 non-calculation items, shuffle, scoring, mastery OK')
import {catalog,generate,pair} from './dist/calc.js'
import {checks} from './dist/math.js'
import {figure} from './dist/diagrams.js'
assert.equal(catalog.length,39)
for(let n=0;n<60;n++){
 let state={},used=new Set()
 for(let i=0;i<20;i++){
 for(let x of pair(state)){
  if(used.size<catalog.length)assert(!used.has(x.uid))
  used.add(x.uid)
  assert(!x.b.includes('변속기'))
  assert(!x.q.includes('8%'))
  assert(figure(x).includes('table'))
  assert(Number.isFinite(Number(x.k)))
  assert(!/Ω|℃|%|Ah|kPa|kgf|단위로/.test(figure(x)+x.q))
  x.ans=[x.k+' '+x.unit,x.verdict]
  for(const memo of ['', '1+1=5','중간 계산','0/0']){
   x.work=memo
   assert(grade(x),x.t)
  }
  x.ans=[x.k,x.verdict]
  assert.equal(grade(x),!x.unit)
  x.ans=[x.k+'wrong',x.verdict]
  assert(!grade(x))
  x.ans=[(Number(x.k)+1)+x.unit,x.verdict]
  assert(!grade(x))
  x.ans=[]
  assert.equal(grade(x),null)
 }}
 assert.equal(used.size,catalog.length)
}
console.log('Answer, units, optional notes and rotation verified')
assert.equal(bank.length,38)
assert.equal(bank.slice(2,27).filter(x=>/않|아닌/.test(x.q)).length,14)
assert.equal(new Set(catalog.map(x=>x.b)).size,19)
const diff=generate(40,catalog.findIndex(x=>x.t==='뒤 차축 제동력 편차'))
diff.values=[310,320,180,151,600,350]
diff.ans=['8.29%', '불합격']
diff.k='8.29';diff.verdict='불합격'
assert(grade(diff))
diff.work='wrong'
assert(grade(diff))
diff.ans[0]='8.29'
assert.deepEqual(checks(diff),[true,false,true])
diff.ans=['8.29 %','합격']
assert(!grade(diff))
for(let [unit,ans] of [['Ω','옴'],['Ω','Ω'],['℃','°C'],['cm³','cc'],['Ah','A·h'],['mm','㎜'],['V','볼트']]){
 assert(checks({k:'2.00',unit,ans:['2 '+ans]}).every(Boolean))
}
import {vary} from './dist/wording.js'
for(const base of [...items.map(b=>make(b)),...catalog.map((_,i)=>generate(39,i))]){
 let state={},prev
 for(let j=0;j<5;j++){
 const x=vary({...base},state)
 assert(x.q&&!x.q.includes('undefined')&&x.q!==prev,x.uid)
 prev=x.q
 assert.equal(x.uid,base.uid)
 if(x.calc)assert.equal(x.q.match(/ (?:소수점 첫째|최종값만).*$/)?.[0],base.q.match(/ (?:소수점 첫째|최종값만).*$/)?.[0])
 x.ans=x.o.length?[...base.k]:[x.calc?x.k+x.unit:x.k.split('~').at(-1),x.verdict]
 assert.equal(grade(x),true)
 }
}
console.log('113 wording rotations OK')
