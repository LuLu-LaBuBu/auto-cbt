export function figure(x){
if(x.calc){
const table='<table>'+x.fields.map((f,i)=>'<tr><th>'+('ABCDEFGH'[i])+'</th><td>'+f+'</td><td>'+x.values[i]+'</td></tr>').join('')+'</table>'
return (x.data?figure({i:39,data:x.data}):'')+table
}
if(x.i===40){
let [w,l,r]=x.data
return `<table><tr><th>구분</th><th>앞</th><th>뒤</th></tr><tr><td>좌측 (kgf)</td><td>340</td><td>${l}</td></tr><tr><td>우측 (kgf)</td><td>338</td><td>${r}</td></tr><tr><td>주차 (kgf)</td><td>—</td><td>225</td></tr><tr><td>축중 (kgf)</td><td>630</td><td>${w}</td></tr></table>`}
if(x.i===14)return `<svg viewBox="0 0 400 210" class="diagram" role="img" aria-label="배출가스 상대 농도 변화 곡선"><g fill="none" stroke-width="2" stroke="#41516a"><path d="M30 28V174H382"/><path d="M197 25V174" stroke-dasharray="4 5"/><path d="M34 45Q130 158 220 160H375" stroke="#2556ce" stroke-width="3"/><path d="M34 147C155 140 159 32 229 35S286 130 375 146" stroke="#ca5c14" stroke-width="3" stroke-dasharray="7 3"/><path d="M34 96Q267 203 375 52" stroke="#008479" stroke-width="3"/></g><g font-size="14"><text x="22" y="17">상대 농도</text><text x="60" y="51">ㄱ</text><text x="235" y="28">ㄴ</text><text x="349" y="52">ㄷ</text><text x="35" y="196">농후</text><text x="157" y="196">이론 혼합비</text><text x="336" y="196">희박</text></g></svg>`
if(x.i!==39)return ''
let [a,b,c,v]=x.data
return `<svg class="diagram" viewBox="0 0 400 186" aria-label="병렬 저항 두 개와 직렬 저항 한 개" role="img"><g stroke="#203e6c" fill="none" stroke-width="2.6"><path d="M48 102V78H110V39H142m52 0H224V115H194m-52 0H110V78M224 78H276m52 0H366V160H48V117M30 102H66M38 117H58"/><rect x="142" y="30" width="52" height="18"/><rect x="142" y="106" width="52" height="18"/><rect x="276" y="69" width="52" height="18"/></g><g text-anchor="middle"><text x="168" y="23">${a} Ω</text><text x="168" y="100">${b} Ω</text><text x="302" y="62">${c} Ω</text><text x="82" y="137">${v} V</text></g></svg>`}
