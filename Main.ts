import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "The most honest worker in our office is the printer: it breaks down only on deadline day, refuses extra work without toner, and read everyone's resignation letter long before HR did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
