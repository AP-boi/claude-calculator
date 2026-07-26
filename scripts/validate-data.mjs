import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.join(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "data/images.manifest.json"), "utf-8"));
const quizQuestions = JSON.parse(fs.readFileSync(path.join(rootDir, "data/quiz-questions.json"), "utf-8"));

console.log("🔍 Running Data Integrity & Schema Validation...");

let errors = 0;

// 1. Validate Quiz Questions
console.log(`Checking ${quizQuestions.length} quiz questions...`);
quizQuestions.forEach((q, i) => {
  if (!manifest[q.imageId]) {
    console.error(`❌ Quiz question #${i + 1} (${q.id}) references missing imageId "${q.imageId}"`);
    errors++;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    console.error(`❌ Quiz question #${i + 1} (${q.id}) must have exactly 4 options.`);
    errors++;
  }
  if (typeof q.answerIndex !== "number" || q.answerIndex < 0 || q.answerIndex > 3) {
    console.error(`❌ Quiz question #${i + 1} (${q.id}) has invalid answerIndex ${q.answerIndex}.`);
    errors++;
  }
});

// 2. Validate Manifest
console.log(`Checking ${Object.keys(manifest).length} manifest items...`);
Object.entries(manifest).forEach(([id, item]) => {
  if (!item.url || !item.width || !item.height) {
    console.error(`❌ Manifest item "${id}" missing url, width, or height.`);
    errors++;
  }
});

if (errors === 0) {
  console.log("✅ Data validation clean! 0 errors found.");
} else {
  console.error(`❌ Data validation failed with ${errors} error(s).`);
  process.exit(1);
}
