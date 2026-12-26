// Input: last rounds of one topic, oldest first, deduplicated before aggregation.
export function mastery(rounds) {
  for (const {correct:c,total:n} of rounds)
    if (!Number.isSafeInteger(c)||!Number.isSafeInteger(n)||c<0||n<c)
      throw new RangeError("Invalid topic counts");
  const a=rounds.filter(x=>x.total).slice(-3);
  const total=a.reduce((v,x)=>v+x.total,0);
  const correct=a.reduce((v,x)=>v+x.correct,0);
  const rate=x=>x.correct/x.total;
  const change=a.length<2?null:Math.round(100*(rate(a.at(-1))-rate(a.at(-2))));
  const status=a.length<3||total<6?'판단 자료 부족':
    correct*5>=total*4&&a.slice(-2).every(x=>rate(x)>=0.8)?'기초 이해 완료':'보완 필요';
  return {status,correct,total,change};
}
