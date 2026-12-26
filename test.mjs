import {make,grade,answer,record,kind} from './dist/engine.js'
import {extra} from './dist/drill.js'
import {mastery} from './dist/mastery.js'
import bank from './dist/bank.json' with {type:'json'}
import assert from 'node:assert/strict'
const items=bank.concat(extra(bank))
assert.equal(items.length,76)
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
console.log('76 items, shuffle, scoring, mastery OK')
