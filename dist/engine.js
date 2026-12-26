export const shuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
export const kind=i=>i<=2?'진위형':i<=27||i>40?'선택형':i<=30?'연결형':i<=38?'단답형':'계산형'
export function make(b){
let x={...b,uid:'v1-'+b.i,ans:[],work:''}
if(kind(x.i)==='선택형'){
let a=b.o[b.k-1]; x.o=shuffle(b.o);x.k=String(x.o.indexOf(a)+1)}
if(kind(x.i)==='연결형'){
let l=shuffle([0,1,2]),r=shuffle([1,2,3])
x.o=[...l.map(j=>b.o[j]),...r.map(j=>b.o[j+2])]
x.k=l.map(j=>r.indexOf(+b.k[j])+1).join('')}
if(x.i===39){
let [a,c,r,v]=shuffle([[4,6,8,12],[3,6,7,12],[6,9,5,24],[8,12,6,12],[6,12,9,24],[4,8,6,12]])[0]
x.data=[a,c,r,v];x.k=(v/(a*c/(a+c)+r)).toFixed(1);x.e+=' '+v+' ÷ ('+a+' × '+c+' ÷ ('+a+' + '+c+') + '+r+') ≈ '+x.k+' A.'}
if(x.i===40){
let w=shuffle([360,370,420,460,510])[0],l=Math.round(w*.54),r=l-shuffle([25,29,34,38,41])[0]
x.data=[w,l,r];x.k=((l-r)/w*100).toFixed(2);x.verdict=+x.k<=8?'합격':'불합격';x.e+=' ('+l+' − '+r+') ÷ '+w+' × 100 = 약 '+x.k+'% → '+x.verdict}
return x}
const norm=a=>a.normalize('NFKC').toLowerCase().replace(/[\s·-]/g,'')
export function filled(x){return Array.from({length:kind(x.i)==='연결형'?3:x.i===40?2:1},(_,j)=>!!x.ans[j]?.trim()).every(Boolean)}
export function grade(x){
if(!filled(x))return null
if(kind(x.i)==='단답형')return x.k.split('~').some(v=>norm(v)===norm(x.ans[0]))
if(kind(x.i)==='계산형')return x.ans[0].trim().replace(',','.')===x.k&&(!x.verdict||x.ans[1]===x.verdict)
return x.ans.join('')===x.k}
export function answer(x,correct){
let a=correct?[x.k.split('~')[0],x.verdict]:x.ans
if(kind(x.i)==='연결형')return x.o.slice(0,3).map((s,j)=>s+' → '+(x.o[2+Number(correct?x.k[j]:a[j])]||'미선택')).join(' / ')
return x.o.length?x.o[a[0]-1]||'미응답':(a[0]||'미응답')+(x.i===39?' A':x.i===40?' % · '+(a[1]||'미판정'):'')}
export function record(state,x,id){
if(grade(x)===null||state.seen[x.uid])return
state.seen[x.uid]=1
for(let key of [x.d,x.b,"topic:"+x.t]){
let a=state.stats[key]??=[]
if(a.at(-1)?.id!==id)a.push({id,correct:0,total:0})
if(a.length>3)a.shift()
a.at(-1).total++;if(grade(x))a.at(-1).correct++}}
