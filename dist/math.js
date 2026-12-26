// Parse arithmetic only. Never execute user text.
export function parse(source){
 let s=source.normalize('NFKC').replace(/\s/g,'').replace(/[×·xX]/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/π/g,'PI').toUpperCase()
 if(s.length>160)throw Error()
 let t=s.match(/SIN|ABS|PI|[A-H]|\d+\.?\d*|\.\d+|[-+*/()^]/g)||[]
 if(!s||s!==t.join(''))throw Error()
 let i=0
 function atom(){
  let a=t[i++]
  if(a==='-'){let q=atom();return v=>-q(v)}
  if(a==='('||a==='SIN'||a==='ABS'){
   if(a!=='('&&t[i++]!=='(')throw Error()
   let q=expr()
   if(t[i++]!==')')throw Error()
   return v=>a==='SIN'?Math.sin(q(v)*Math.PI/180):a==='ABS'?Math.abs(q(v)):q(v)
  }
  if(a==='PI')return ()=>Math.PI
  if(a&&/^[A-H]$/.test(a))return v=>v[a]
  if(!Number.isFinite(+a))throw Error()
  return v=>v['#'+Number(a)]??Number(a)
 }
 function term(){
  let f=atom()
  while(['*','/','^'].includes(t[i])){
   let op=t[i++],g=f,h=atom()
   f=v=>op==='*'?g(v)*h(v):op==='/'?g(v)/h(v):g(v)**h(v)
  }return f
 }
 function expr(){
  let f=term()
  while(['+','-'].includes(t[i])){
   let op=t[i++],g=f,h=term()
   f=v=>op==='+'?g(v)+h(v):g(v)-h(v)
  }return f
 }
 let fn=expr()
 if(i!==t.length)throw Error()
 return fn
}
export function env(x){return Object.fromEntries(x.values.map((n,i)=>['ABCDEFGH'[i],n]))}
export function formula(x){
 try{
 let s=x.work.trim().replace(/^[^=+*/×÷()\n]{1,30}=/,'').replace(/=\s*[-+]?\d+\.?\d*\s*%?$/,'').replace(/=$/,'')
 if(!/[+*/÷×xX^−–-]/.test(s))return false
 let f=parse(s),g=parse(x.expr),v=env(x)
 if(/^[-+]?\d+(?:\.\d+)?(?:[+-]0|[*/]1)$/.test(s.replace(/\s/g,'')))return false
 const same=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b))
 if(!same(f(v),g(v)))return false
 // Re-evaluate with changed measurements to catch accidental equalities and copied results.
 const nums=x.expr.match(/\d+\.?\d*/g)?.map(Number)||[]
 for(let [k,n] of Object.entries(v)){
  if(nums.includes(n)||x.values.filter(q=>q===n).length>1)continue
  for(let w of [n*1.001+0.000001,n*.998]){
    let alt={...v,[k]:w,['#'+n]:w}
    if(!same(f(alt),g(alt)))return false
  }
 }
 return true
 }catch{return false}
}
export function checks(x){
 return [formula(x),x.ans[0]?.trim().replace(',','.')===x.k,!x.verdict||x.ans[1]===x.verdict]
}
