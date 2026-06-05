// src/check-rsa.js

const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json", "utf8")
);

const first = records[0];

const decoded = Buffer.from(first, "base64");

console.log("Base64 length:", first.length);
console.log("Decoded bytes:", decoded.length);