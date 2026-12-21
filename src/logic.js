export const CONFIG={
 "name": "AI Interview Concept Trainer",
 "repo": "ai-interview-concept-trainer",
 "tag": "Master AI concepts before the interview",
 "live": "https://aiinterview.productbyronee.me/",
 "fields": [
  {
   "k": "role",
   "l": "Target role",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "AI PM",
   "u": "",
   "o": [
    "AI PM",
    "AI engineer",
    "Data scientist",
    "Founder"
   ]
  },
  {
   "k": "foundations",
   "l": "Foundations strength",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": 50,
   "o": []
  },
  {
   "k": "agents",
   "l": "Agents strength",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 45,
   "u": 50,
   "o": []
  },
  {
   "k": "evals",
   "l": "Evals strength",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 40,
   "u": 50,
   "o": []
  },
  {
   "k": "days",
   "l": "Days to interview",
   "t": "number",
   "mn": 1,
   "mx": 60,
   "st": 1,
   "d": 14,
   "u": "",
   "o": []
  },
  {
   "k": "minutes",
   "l": "Minutes per day",
   "t": "number",
   "mn": 10,
   "mx": 180,
   "st": 10,
   "d": 45,
   "u": "",
   "o": []
  }
 ],
 "defaults": {
  "role": "AI PM",
  "foundations": 60,
  "agents": 45,
  "evals": 40,
  "days": 14,
  "minutes": 45
 },
 "chips": [
  "chain of thought",
  "fine-tuning",
  "RAG",
  "AI agents",
  "evals",
  "system design"
 ]
}
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const score=Math.round(v.foundations*.35+v.agents*.35+v.evals*.3);const weak=[['Foundations',v.foundations],['Agents',v.agents],['Evals',v.evals]].sort((a,b)=>a[1]-b[1]);
const rows=weak.map((w,i)=>[w[0],w[1]+'/100','Day '+(i*3+1)+' focus',Math.round(v.minutes*(i===0?.5:.25))+' min/day']);
const recs=['Start with weakest: '+weak[0][0]+', explain aloud in 60 seconds.','Every answer: definition, example, trade-off, metric.','Spaced repetition on days 1, 3, 7 and the day before.'];
return {score,verdict:score>=75?'Interview ready':score>=55?'Focused prep needed':'Foundation sprint',kpis:[['Weakest',weak[0][0]],['Total prep',Math.round(v.days*v.minutes/60)+' hrs'],['Role',v.role]],series:weak,rows,recs}
}
