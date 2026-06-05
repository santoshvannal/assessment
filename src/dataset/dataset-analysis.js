const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json", "utf8")
);

console.log("Total records:", records.length);

const unique = new Set(records);

console.log("Unique records:", unique.size);
console.log("Duplicates:", records.length - unique.size);

console.log(
  "All same length?",
  new Set(records.map(r => r.length)).size === 1
);

console.log(
  "Lengths:",
  [...new Set(records.map(r => r.length))]
);