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
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const score=Math.round(v.foundations*.35+v.agents*.35+v.evals*.3);const weak=[['Foundations',v.foundations],['Agents',v.agents],['Evals',v.evals]].sort((a,b)=>a[1]-b[1]);
const rows=weak.map((w,i)=>[w[0],w[1]+'/100','Day '+(i*3+1)+' focus',Math.round(v.minutes*(i===0?.5:.25))+' min/day']);
const recs=['Start with weakest: '+weak[0][0]+', explain aloud in 60 seconds.','Every answer: definition, example, trade-off, metric.','Spaced repetition on days 1, 3, 7 and the day before.'];
return {score,verdict:score>=75?'Interview ready':score>=55?'Focused prep needed':'Foundation sprint',kpis:[['Weakest',weak[0][0]],['Total prep',Math.round(v.days*v.minutes/60)+' hrs'],['Role',v.role]],series:weak,rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
