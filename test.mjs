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
import {formula,checks,env} from './dist/math.js'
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
  x.ans=[x.k,x.verdict]
  assert.equal(grade(x),null)
  for(let trial of [x.expr,x.expr.replace(/[A-H]/g,v=>env(x)[v])]){
   x.work=trial;assert(grade(x),x.t+' '+trial)
  }
  for(let trial of ['1+','a;alert(1)','1/0','0/0',x.k,x.k+'+0','abc','10000*1']){
   x.work=trial;assert(!formula(x),x.t+' '+trial)
  }
 }}
 assert.equal(used.size,catalog.length)
}
console.log('Formula rotation and validation OK')
assert.equal(bank.length,38)
assert.equal(bank.slice(2,27).filter(x=>/않|아닌/.test(x.q)).length,14)
assert.equal(new Set(catalog.map(x=>x.b)).size,19)
const diff=generate(40,catalog.findIndex(x=>x.t==='뒤 차축 제동력 편차'))
diff.values=[310,320,180,151,600,350]
diff.work='(180-151)/350*100'
diff.ans=['8.29','불합격']
diff.k='8.29';diff.verdict='불합격'
assert(grade(diff))
diff.work='(C-D)/E*100'
assert.deepEqual(checks(diff),[false,true,true])
diff.work='100*(C-D)/F'
assert(grade(diff))
diff.ans[1]='합격'
assert(!grade(diff))
