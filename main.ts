import * as fs from "fs";

const line =
  "Tomorrow in Blunder Bay: sunshine, 68 degrees, with a 100% chance the sea apologises and returns the 14 boats it borrowed last spring.";

// Gate: the competition caps the line at 160 characters. Refuse to emit
// anything over the limit instead of silently submitting a bad entry.
if (line.length > 160) {
  console.error(`line is ${line.length} chars, over the 160-char cap`);
  process.exit(1);
}

const outPath = "/output/entry.txt";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
const mode = (fs.statSync(outPath).mode & 0o777).toString(8);
if (mode !== "644") {
  console.error(`output mode is ${mode}, expected 644`);
  process.exit(1);
}
console.log(line);
console.log(`wrote ${outPath} (${line.length} chars)`);
