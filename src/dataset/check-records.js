// src/check-records.js

const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json", "utf8")
);

for (let i = 0; i < 5; i++) {
  const decoded = Buffer.from(records[i], "base64");

  console.log(
    `Record ${i}:`,
    decoded.length
  );
}