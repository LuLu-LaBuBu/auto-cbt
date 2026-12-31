import {vary} from "./wording.js"
import {catalog,pair,generate} from './calc.js'
import {checks} from './math.js'
import {extra,sets} from './drill.js'
import {mastery} from './mastery.js'
import {figure} from './diagrams.js'
import {kind,make,grade,answer,filled,record,shuffle} from './engine.js'
const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const bank=await fetch('bank.json',{cache:'no-cache'}).then(r=>r.json()).catch(()=>{app.innerHTML='문제를 불러오지 못했습니다. <button onclick="location.reload()">다시 시도</button>';throw Error('bank')})
const drills=extra(bank),key='autoS01.v1',domains=['전기·전자','엔진','섀시']
let state={stats:{},seen:{}},temp=false
try{state=JSON.parse(localStorage.getItem(key))||state}catch{temp=true}
let s=state.run,mode='home',openMap=false
function save(){state.run=s;try{localStorage.setItem(key,JSON.stringify(state))}catch{temp=true;$('footer').textContent='저장 불가 · 현재 창에서만 사용할 수 있습니다.'}}
const btn=(id,l,c='light')=>`<button data-go="${id}" class="${c}">${l}</button>`
const icons=['M3 8h16v12H3zM19 12h2v4h-2M6 5h3m4 0h3M6 14h4m3 0h4m-2-2v4','M2 10v7m0-4h3V9h4l2-3h5v3h3v3h3v6h-3v2H9l-4-4v-3M10 3h6m-3 0v3','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 11h7l2 2v9m2 0v-9l2-2h7M9 8h6']
function home(){
let resume=s&&!s.final
app.innerHTML=`<section class="hero"><img src="piston.svg" alt=""><div class="tag">과정평가형　/　${resume?'이어서 풀기':'외부평가 1차'}</div><h1>${resume?s.title:'자동차정비산업기사'}<br>${resume?s.list.filter(filled).length+' / '+s.list.length+'문항':'실전 모의고사'}</h1><p>${resume?'진행 중인 답안이 있습니다.':'S01 연습 세트　·　40문항　·　시간제한 없음'}</p>${btn(resume?'resume':'exam',resume?'계속 풀기　→':'모의고사 시작　→','')}</section>
<div class="row section"><h2>영역별 연습</h2><small>한 번에 5문항</small></div><div class="grid">${domains.map((d,j)=>`<button class="card" data-go="unit${j}" style="--c:${['#2c5fe0','#087868','#bb5313'][j]};--bg:${['#e8efff','#dff6ef','#fff1da'][j]}"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linejoin="round"><path d="${icons[j]}"/></svg><b>${d}</b><small>${['냉난방 · 센서 · 통신','가솔린 · 디젤 · 배출가스','변속기 · 현가 · 조향 · 제동'][j]}</small></button>`).join('')}</div>
<div class="row section"><h2>계산 집중 훈련</h2><small>${catalog.length}개 유형</small></div>
<div class="item"><div><b>최종 답안 · 판정</b><br><small>답에 단위를 붙여 쓰세요. 계산 과정은 채점하지 않습니다.</small></div>${btn('math','2문항 풀기','primary')}</div>
<div class="row section"><h2>개념 집중 훈련</h2>${btn('stats','학습 분석 ›','')}</div><p class="hint">같은 주제의 새 문제를 두 개씩 풀어 보세요. 답을 확인하면 바로 해설을 볼 수 있습니다.</p>${sets.map(([,t],j)=>`<div class="item"><b>${t}</b><span>새 문제 ${fresh(pool(j)).length} / 6　${btn('topic'+j,'2문항 풀기')}</span></div>`).join('')}
${resume?btn('exam','새 모의고사 시작'):''}<p class="hint">한 세트의 모의고사와 추가 개념 문제를 제공합니다. 같은 문항을 다시 풀면 학습 분석에서 제외합니다.</p>`}
const fresh=a=>a.filter(x=>!state.seen['v1-'+x.i]),pool=j=>drills.slice(j*6,j*6+6)
function status(k){
let a=state.stats[k]||[],m=mastery(a)
return `<div class="item"><div><b>${k.replace("topic:","")}</b><br><span>${a.length?a.map(v=>v.correct+'/'+v.total).join('　→　'):'아직 풀이 없음'} ${m.change==null?'':' · '+(m.change>0?'+':'')+m.change+'%p'}</span></div><div><b>${m.total?Math.round(m.correct/m.total*100)+'%':'—'}</b>　<span>${m.status}</span></div></div>`}
function stats(){
app.innerHTML=`<div class="exam"><h2>학습 분석</h2><p class="hint">최근 세 번의 새 문제 풀이에서 맞힌 수 / 푼 수입니다. 변화량은 직전 회차와의 정답률 차이입니다.</p>${domains.map(status).join('')}<h3 class="section">핵심 개념별 변화</h3>${Object.keys(state.stats).filter(k=>k.startsWith("topic:")).map(status).join("")||"문제를 풀면 개념별 결과가 표시됩니다."}<h3 class="section">정비 항목별 이해도</h3>${[...new Set(bank.map(x=>x.b))].map(status).join('')}<p class="hint">3회에 걸쳐 새 문제 6개 이상, 전체 정답률 80% 이상, 최근 두 회 모두 80% 이상이면 ‘기초 이해 완료’로 표시합니다. 표본이 적으면 판단을 보류합니다. 미응답과 중복 문제는 제외합니다. 통계는 이 브라우저에만 저장됩니다.</p>${btn('home','문제 풀기')}</div>`}
function start(id){
if(s&&!s.final&&!confirm('진행 중인 풀이를 종료하고 새로 시작할까요?'))return
let exam=id==='exam',j=+id.at(-1),unit=id.startsWith('unit'),a=exam?bank:id==='math'?[]:unit?[...bank,...drills].filter(x=>x.d===domains[j]):pool(j)
let rows=exam?a:[...shuffle(fresh(a)),...shuffle(a.filter(x=>!fresh([x]).length))].slice(0,unit?5:2)
let list=rows.map(make)
if(exam)list.push(...pair(state))
if(id==='math')list=pair(state)
list.forEach(x=>vary(x,state))
s={rev:3,id:Date.now(),start:Date.now(),exam,title:exam?'실전 모의고사':id==='math'?'계산 집중 훈련':unit?domains[j]:sets[j][1],list,pos:0,again:id}
mode='quiz';save()}
const clock=()=>{let n=Math.floor(((s.end||Date.now())-s.start)/1000);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
setInterval(()=>{if($('#timer'))$('#timer').textContent=clock()},1000)
function inputs(x){
if(x.calc)return `<label>최종 답안<input data-n="0" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="70" placeholder="수치와 단위를 함께 입력하세요" value="${esc(x.ans[0])}"></label>
<p class="hint">단위가 없는 값은 숫자만 입력하세요.</p>
${x.verdict?'<b>판정　</b>'+x.labels.map((v,i)=>btn('judge'+i,v,v===x.ans[1]?'primary':'light')).join(' '):''}
<details><summary>연습장 · 선택 사항</summary><textarea rows="3" data-n="work" aria-label="연습장" placeholder="채점에 반영되지 않습니다.">${esc(x.work)}</textarea></details>`
if(kind(x.i)==='연결형')return x.o.slice(0,3).map((a,j)=>`<label>${a}<select data-n="${j}"><option value="">연결할 항목 선택</option>${x.o.slice(3).map((v,k)=>`<option value="${k+1}" ${x.ans[j]==k+1?'selected':x.ans.includes(String(k+1))?'disabled':''}>${v}</option>`).join('')}</select></label>`).join('')+btn('clear','연결 초기화')
if(x.o.length)return x.o.map((o,j)=>`<button class="option ${x.ans[0]==j+1?'picked':''}" aria-pressed="${x.ans[0]==j+1}" data-go="pick${j+1}"><span class="num">${j+1}</span>${o}</button>`).join('')
if(!x.calc)return `<label>답안<input data-n="0" autocomplete="off" placeholder="명칭 또는 용어를 입력하세요" value="${esc(x.ans[0])}"></label>`
}
function mathReview(x){
 if(!x.calc)return ''
 const c=checks(x)
 return '<p>'+['수치','단위','판정'].slice(0,x.verdict?3:2).map((f,j)=>f+' '+(c[j]?'○':'×')).join('　')+'</p>'+(!c[1]?'<p>'+(x.unit?'답에 '+x.unit+' 단위를 정확히 붙여 쓰세요.':'단위가 없는 값입니다.')+'</p>':'')
}
function reference(){
 const x=s.list[s.pos]
 app.innerHTML=`<div class="exam panel"><h2>측정 자료 기준</h2><p class="hint">입력 자료의 측정 기준입니다. 답안에 필요한 단위는 직접 판단하세요.</p><table>${x.fields.map((f,j)=>'<tr><th>'+('ABCDEFGH'[j])+'</th><td>'+f+'</td></tr>').join('')}</table>${btn('resume','문제로 돌아가기','primary')}</div>`
}
function feedback(x){
return `<div class="note"><b>${x.d} › ${x.b} · ${x.t}</b>${mathReview(x)}<p>내 답　${esc(answer(x,false))}</p>${x.work?'<p>연습장　'+esc(x.work)+'</p>':''}<p>정답　<strong>${answer(x,true)}</strong></p><p style="white-space:pre-line"><b>정답 근거</b>　${x.e}</p>${x.i<=27&&/(않|아닌)/.test(x.q)?"<p>다음에는 발문 끝의 부정 표현을 확인하고 조건에 맞지 않는 보기를 고르세요.</p>":""}<small>학습모듈 · ${x.b}　PDF ${x.p}쪽</small></div>`}
function quiz(){
const {list:a,pos:j}=s,x=a[j],last=j===a.length-1
app.innerHTML=`<div class="exam"><div class="row"><h3>${s.title}</h3><span id="timer">${clock()}</span>${btn('map','문항 '+(j+1)+' / '+a.length+' ▾')}</div>
<div class="line"><i style="width:${100*(j+1)/a.length}%"></i></div>
${openMap?'<div class="nums">'+a.map((r,n)=>btn('goto'+n,n+1,(filled(r)?'done ':'')+(n===j?'now':''))).join('')+'</div>':''}
<section class="panel"><div class="tag">문제 ${String(j+1).padStart(2,'0')}　·　${kind(x.i)}</div><h2 class="stem">${x.q}</h2>${figure(x)}
${x.calc?btn('reference','측정 자료 기준 보기','compact light'):''}
${x.checked?grade(x)?'<p class="good">정답입니다.　'+esc(answer(x,true))+'</p>':'<b class="bad">오답입니다.</b>'+feedback(x)+status("topic:"+x.t):inputs(x)}</section>
<div class="row actions">${j?btn('prev','← 이전'):btn('home','나가기')}${s.exam&&!last?btn('submit','제출하기',''):''}${!s.exam&&!x.checked?btn('check','정답 확인','primary'):btn(last?'submit':'next',last?'결과 보기':'다음 문제 →','primary')}</div><p class="hint">${s.exam?'답안은 제출 전까지 수정할 수 있습니다.':'정답을 확인한 뒤에는 답을 변경할 수 없습니다.'}</p></div>`}
function result(){
let a=s.list,wrong=a.filter(x=>grade(x)===false),blank=a.filter(x=>!filled(x)),good=a.length-wrong.length-blank.length
app.innerHTML=`<div class="exam"><section class="panel"><div class="tag">${s.title} · 풀이 결과</div><h1>${good} / ${a.length} 정답</h1><p>오답 ${wrong.length}　미응답 ${blank.length}　소요 시간 ${clock()}</p><div class="row actions">${btn('home','홈으로')}${btn('again','다시 풀기','primary')}</div></section><h2 class="section">이번에 보완할 내용</h2>${[...new Set(wrong.map(x=>x.t))].map(t=>`<div class="item"><b>${t}</b><span>${wrong.filter(x=>x.t===t).length}문항 오답</span></div>`).join('')||'틀린 문항이 없습니다.'}<h2 class="section">오답 해설 · 미응답 확인</h2>${a.map((x,j)=>grade(x)?'':`<details class="panel feedback"><summary>${j+1}번 · ${filled(x)?'오답':'미응답'}　${x.t}</summary><p>${x.q}</p>${figure(x)}${feedback(x)}</details>`).join('')}<h2 class="section">관련 항목의 최근 변화</h2>${[...new Set(a.map(x=>"topic:"+x.t))].map(status).join('')}${btn('stats','전체 학습 분석')}${btn('home','풀이 종료')}</div>`}
function draw(){
document.querySelectorAll('nav button').forEach(v=>v.classList.toggle('active',v.dataset.go===(mode==='stats'?'stats':'home')))
;({home,quiz,stats,result,reference})[mode]();if(temp)$('footer').textContent='현재 창에서만 사용 가능 · 저장 공간을 확인하세요.'}
app.oninput=e=>{let n=e.target.dataset.n;if(n==null)return;let x=s.list[s.pos];if(n==='work')x.work=e.target.value;else x.ans[n]=e.target.value;save()}
app.onchange=e=>{if(e.target.tagName==='SELECT')draw()}
document.addEventListener('click',e=>{
let id=e.target.closest('[data-go]')?.dataset.go;if(!id)return
let x=s?.list[s.pos],stay=false
if(id!=='map')openMap=false
if(id==='home'||id==='stats'){mode=id;if(s?.final){s=null;save()}}
else if(id==='exam'||id==='math'||id.startsWith('unit')||id.startsWith('topic')||id==='again')start(id==='again'?s.again:id)
else if(id==='resume')mode='quiz'
else if(id==='map'){openMap=!openMap;stay=true}
else if(id.startsWith('goto'))s.pos=+id.slice(4)
else if(id==='prev')s.pos--
else if(id==='next')s.pos++
else if(id==='clear'){x.ans=[];stay=true}
else if(id.startsWith('pick')){x.ans=[id.slice(4)];stay=true}
else if(id==='reference')mode='reference'
else if(id.startsWith('judge')){x.ans[1]=(x.labels||['합격','불합격'])[+id.at(-1)];stay=true}
else if(id==='check'){if(!filled(x))return alert('답안을 모두 입력하세요.');x.checked=true;record(state,x,s.id)}
else if(id==='submit'){
let pending=s.list.findIndex(r=>!r.checked)
if(!s.exam&&pending>=0){s.pos=pending;save();draw();return}
let partial=s.list.findIndex(v=>v.calc&&!filled(v)&&v.ans.some(Boolean))
if(partial>=0){s.pos=partial;draw();alert('최종 답안과 판정을 모두 작성하세요.');return}
let n=s.list.filter(v=>!filled(v)).length
if(s.exam&&!confirm('미응답 '+n+'문항입니다. 제출 후에는 수정할 수 없습니다. 제출할까요?'))return
s.list.forEach(r=>record(state,r,s.id));s.end=Date.now();s.final=true;mode='result'}
save();draw();if(!stay)window.scrollTo(0,0)
})
if(s&&!s.rev&&!s.final){
 let duo
 s.list=s.list.map(x=>{
  if(x.i===39||x.i===40){duo??=pair(state);return duo[x.i-39]}
  if(!x.checked&&x.i<=38&&x.q!==bank[x.i-1].q)return make(bank[x.i-1])
  return x
 })
 s.rev=2;save()
}
if(s&&s.rev===2){
 for(const x of s.list.filter(v=>v.calc)){
  x.q=x.q.replace('사용한 전기량을 Ah로','사용한 축전지 용량을').replace('20℃ 기준으로','표준 온도 기준으로')
  if((s.final||x.checked)&&x.ans[0]&&x.unit)x.ans[0]+=' '+x.unit
 }
 s.rev=3;save()
}
if(s)mode=s.final?'result':'quiz'
draw()
