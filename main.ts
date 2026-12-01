// One word for Monday: it cannot be restarted away.
// Monday survives every reboot, every fresh start, every new week.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "Ctrl-Alt-Defeated";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(word);
