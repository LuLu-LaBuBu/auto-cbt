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
// Only the final answer and a requested verdict are scored.
const units={
 'C':['C','쿨롱','A·s','As'],'Ω':['Ω','ohm','ohms','옴'],
 A:['A','암페어'],Ah:['Ah','A·h','암페어시','암페어아워'],
 '%':['%','퍼센트','프로'],N:['N','뉴턴'],V:['V','볼트'],
 '℃':['°C','섭씨도','도','K','켈빈'],W:['W','와트'],mm:['mm','밀리미터'],
 'cm³':['cm3','cm^3','cc','세제곱센티미터','mL','밀리리터'],
 L:['L','l','리터'],kPa:['kPa','킬로파스칼'],m:['m','미터']
}
const normalize=u=>u.normalize('NFKC').replace(/\s+/g,'').replace(/[⋅*×]/g,'·')
export function checks(x){
 const text=(x.ans[0]||'').normalize('NFKC').trim().replace('−','-')
 const parts=text.match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))\s*(.*)$/u)
 const suffix=normalize(parts?.[2]||'')
 const unitOK=x.unit?(units[x.unit]||[x.unit]).some(u=>normalize(u)===suffix):
   !suffix || (['압축비','조향 기어비'].includes(x.t)&&suffix===':1')
 return [!!parts&&Number(parts[1].replace(',','.'))===Number(x.k),unitOK,!x.verdict||x.ans[1]===x.verdict]
}
