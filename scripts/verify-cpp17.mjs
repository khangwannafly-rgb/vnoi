import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const files = [
  "src/data/lessons/phase0-1.ts",
  "src/data/lessons/phase2-3.ts",
  "src/data/lessons/phase4-5.ts",
  "src/data/lessons/phase6-7.ts",
  "src/data/lessons/topic-templates.ts",
  "src/data/problems/verified-oj.ts",
  "src/data/problems/hsg-bug-hunt.ts",
  "src/data/problems/hsg-original.ts",
];

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "hsg-verify-cpp17-"));
let totalSnippets = 0;
let passed = 0;
const failures = [];

function unescapeTemplateLiteral(raw) {
  return raw.replace(/\\\\n/g, "\\n").replace(/\\\\t/g, "\\t").replace(/\\\\/g, "\\");
}

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  // Match cpp17Code: `...`, code: `...`, fixedCode: `...`
  const regex = /(?:cpp17Code|code|fixedCode):\s*`([\s\S]*?)`/g;
  let match;
  let idx = 0;
  while ((match = regex.exec(text)) !== null) {
    idx++;
    totalSnippets++;
    const rawCode = unescapeTemplateLiteral(match[1]);
    const cppPath = path.join(tmpDir, `snippet_${totalSnippets}.cpp`);
    const binPath = path.join(tmpDir, `snippet_${totalSnippets}`);
    fs.writeFileSync(cppPath, rawCode, "utf8");
    try {
      execFileSync(
        "g++",
        ["-std=c++17", "-O2", "-Wall", "-Wextra", cppPath, "-o", binPath],
        { stdio: "pipe", timeout: 10000 }
      );
      passed++;
    } catch (err) {
      failures.push({
        file,
        idx,
        stderr: err.stderr ? err.stderr.toString() : String(err),
      });
    }
  }
}

fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`C++17 Verification Summary: ${passed}/${totalSnippets} snippets compiled cleanly with g++ -std=c++17 -O2 -Wall -Wextra.`);
if (failures.length > 0) {
  for (const f of failures) {
    console.error(`\nFAIL in ${f.file} (snippet #${f.idx}):\n${f.stderr}`);
  }
  process.exit(1);
}
