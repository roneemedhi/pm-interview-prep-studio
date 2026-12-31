import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#141830", "#f5f6ff"],
  ["#141830", "#ffffff"],
  ["#454b78", "#f5f6ff"],
  ["#454b78", "#ffffff"],
  ["#0b6e64", "#f5f6ff"],
  ["#0b6e64", "#ffffff"],
  ["#ffffff", "#5a48e8"],
  ["#21134d", "#f2f0ff"],
  ["#5d5485", "#f2f0ff"],
  ["#0369a1", "#ffffff"],
  ["#eef0ff", "#0b1020"],
  ["#eef0ff", "#141a30"],
  ["#a7add6", "#0b1020"],
  ["#a7add6", "#141a30"],
  ["#2dd4bf", "#0b1020"],
  ["#2dd4bf", "#141a30"],
  ["#14102e", "#7c6cff"],
  ["#f3f0ff", "#120b2e"],
  ["#bfb6ea", "#120b2e"],
  ["#22d3ee", "#1d1447"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("pm-interview-prep-studio theme contrast tests passed");
