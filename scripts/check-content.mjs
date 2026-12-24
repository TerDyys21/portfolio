// Lists every placeholder and empty link still in the site. Run: npm run check:content
import { readFileSync } from "node:fs";

const CONTENT_FILE = "src/content/portfolio.ts";
const RESUME_FILE = "public/resume.pdf";
const OPTIONAL_FIELDS = new Set(["phone", "demoUrl"]);

const missing = [];

readFileSync(CONTENT_FILE, "utf8")
  .split(/\r?\n/)
  .forEach((line, index) => {
    const code = line.trim();
    if (code.startsWith("//") || code.startsWith("*") || code.startsWith("/*")) return;

    const at = `${CONTENT_FILE}:${index + 1}`;
    if (code.endsWith("// DRAFT")) missing.push(`${at}  confirm draft: ${code.replace("// DRAFT", "").trim()}`);
    for (const [text] of code.matchAll(/"[^"]*"/g)) {
      for (const [placeholder] of text.matchAll(/\[[^\]]+\]/g)) missing.push(`${at}  ${placeholder}`);
    }

    const emptyField = code.match(/^(\w+): "",?$/)?.[1];
    if (emptyField && !OPTIONAL_FIELDS.has(emptyField)) missing.push(`${at}  ${emptyField} is empty`);
  });

if (readFileSync(RESUME_FILE, "latin1").includes("PLACEHOLDER RESUME")) {
  missing.push(`${RESUME_FILE}  still the placeholder PDF`);
}

if (missing.length === 0) {
  console.log("Everything is filled in. Ready to publish.");
} else {
  console.log(`${missing.length} items to fill in or confirm before you publish:\n`);
  console.log(missing.map((item) => `  ${item}`).join("\n"));
  process.exitCode = 1;
}
