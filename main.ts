// Libra, Reviewed by the Stars — entry program.
//
// Writes one horoscope for a programmer to /output/entry.txt: a single
// line of 155 characters, valid UTF-8, no trailing newline. The sealed
// scorer gates on exactly that file: 1 to 159 characters, one line.
//
// The line itself, in the brief's native format — sign, prediction,
// warning — with three beats plus a twisted closer: a senior named Priya
// approves the PR in 11 seconds (setup), reopens it at 4:59 PM with 47
// comments (escalation), and every comment is about the variable the
// reader renamed just for her (the sting).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Libra: this week Priya approves your PR in 11 seconds, then reopens it at 4:59 PM with 47 comments — every one about the variable you renamed just for her.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 159;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    problems.push(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line.endsWith("\n") || line.endsWith("\r")) {
    problems.push("line must have no trailing newline");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    problems.push("line must not be blank or padded with whitespace");
  }
  return problems;
}

function main(): void {
  const problems = checkLine(LINE);
  if (problems.length > 0) {
    throw new Error(`invalid horoscope line: ${problems.join("; ")}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  // Read the file back and confirm it holds exactly the line we wrote:
  // same characters, no trailing newline, valid UTF-8 throughout.
  const written = readFileSync(OUT, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the horoscope line");
  }
  if (checkLine(written).length > 0) {
    throw new Error("entry.txt failed the line checks after writing");
  }
}

main();
