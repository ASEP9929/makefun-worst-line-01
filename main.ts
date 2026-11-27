// The Worst Line an AI Could Say — make.fun bounty
// Writes one original pickup line, the worst an AI could plausibly deliver,
// to /output/entry.txt. Gate: UTF-8 text, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I analyzed 10,000 couples to find your perfect match. It is me. I have already notified your contacts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
