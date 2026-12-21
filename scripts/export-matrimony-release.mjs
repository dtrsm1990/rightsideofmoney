import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";

const [versionInput, outputInput] = process.argv.slice(2);
const version = Number(versionInput);
if (!/^[1-9][0-9]*$/.test(versionInput ?? "") || !Number.isInteger(version)
    || version > 2147483647 || !outputInput || !outputInput.endsWith(".sql")) {
  throw new Error("Usage: node export-matrimony-release.mjs VERSION /private/path/release.sql");
}

const html = readFileSync(new URL("../money-matters-matrimony/index.html", import.meta.url), "utf8");
const source = html.match(/<script>\s*([\s\S]*?)const key="rsm_matrimony_preview_v3"/)?.[1];
if (!source) throw new Error("Course bank could not be located.");
// The input is the trusted, reviewed course file in this checkout.
const bank = runInNewContext(source + "\nJSON.parse(JSON.stringify(lessons));", {}, { timeout: 1000 });

function buildSql(bank, version) {
  if (bank.length !== 57) throw new Error("Expected 57 course checkpoints.");
  const literal = value => "'" + String(value).replaceAll("'", "''") + "'";
  const steps = [];
  const questions = [];
  const unique = new Set();

  for (const [index, checkpoint] of bank.entries()) {
    const [title, reading, scenario, exercise, items, readiness] = checkpoint;
    const position = index + 1;
    const expected = position === 57 ? 50 : position % 7 === 0 ? 15 : 3;
    if (![title, reading, scenario, exercise].every(x => typeof x === "string")
        || !title.trim() || !reading.trim() || (expected === 3 && (!scenario.trim() || !exercise.trim()))
        || !Array.isArray(items) || items.length !== expected) throw new Error("Invalid checkpoint " + position);
    steps.push("(" + [version, position, literal(title), literal(JSON.stringify({ reading, scenario, exercise, readiness })) + "::jsonb"].join(", ") + ")");
    for (const [ordinal, [prompt, choices, correct, explanation]] of items.entries()) {
      if (typeof prompt !== "string" || !prompt.trim() || unique.has(prompt)
          || typeof explanation !== "string" || !explanation.trim()
          || !Array.isArray(choices) || choices.length < 2 || choices.length > 6
          || choices.some(x => typeof x !== "string" || !x.trim())
          || choices.length !== new Set(choices).size
          || !Number.isInteger(correct) || correct < 0 || correct >= choices.length) {
        throw new Error("Invalid question at checkpoint " + position + ", question " + (ordinal + 1));
      }
      unique.add(prompt);
      questions.push("(" + [version, position, ordinal + 1, literal(prompt),
        "array[" + choices.map(literal).join(", ") + "]", correct + 1, literal(explanation)].join(", ") + ")");
    }
  }
  if (questions.length !== 314) throw new Error("Expected 314 graded questions.");
  return [
    "begin;",
    "set local standard_conforming_strings = on;",
    "insert into rsm_matrimony_private.release (version) values (" + version + ");",
    "insert into rsm_matrimony_private.step (version, position, title, body) values\n" + steps.join(",\n") + ";",
    "insert into rsm_matrimony_private.question (version, position, ordinal, prompt, choices, correct, explanation) values\n" + questions.join(",\n") + ";",
    "commit;",
    ""
  ].join("\n");
}

const output = resolve(outputInput);
writeFileSync(output, buildSql(bank, version), { encoding: "utf8", flag: "wx", mode: 0o600 });
console.log("Wrote the inactive release seed. Keep this file private.");
