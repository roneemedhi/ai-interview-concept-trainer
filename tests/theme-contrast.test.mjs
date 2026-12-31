import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#2b1a4d", "#fff4d6"],
  ["#2b1a4d", "#fffaf0"],
  ["#4f4270", "#fff4d6"],
  ["#4f4270", "#fffaf0"],
  ["#2b1a4d", "#f5a300"],
  ["#f3ecff", "#160f2e"],
  ["#f3ecff", "#1e1440"],
  ["#d6c9f5", "#160f2e"],
  ["#d6c9f5", "#1e1440"],
  ["#2b1a00", "#ffc233"],
  ["#ffc233", "#160f2e"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("ai-interview-concept-trainer theme contrast tests passed");
