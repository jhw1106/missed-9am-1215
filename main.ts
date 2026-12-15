import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I missed 9 AM — my toddler buried my phone in the laundry, and I found it only when the socks started vibrating.";

if (entry.length > 120) throw new Error(`entry is ${entry.length} characters, over the 120 cap`);

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
