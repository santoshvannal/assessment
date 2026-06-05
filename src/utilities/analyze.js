// analyze.js
const crypto = require("crypto");
const fs = require("fs");

const jumbo = JSON.parse(fs.readFileSync("jumbo.json"));
const records = jumbo.records;
console.log("Jumbo record count:", records.length);
console.log("Sample:", JSON.stringify(records[0]));

// Layer 2: decrypted_hash candidates
// SHA256 of the full jumbo response body as-is
const rawStr = fs.readFileSync("jumbo.json", "utf8");
console.log("\n=== Layer 2 candidates ===");
console.log("SHA256(jumbo.json file):", crypto.createHash("sha256").update(rawStr).digest("hex"));
console.log("SHA256(JSON.stringify(records)):", crypto.createHash("sha256").update(JSON.stringify(records)).digest("hex"));

// Sorted by timestamp
const sorted = [...records].sort((a,b) => a.timestamp.localeCompare(b.timestamp));
console.log("SHA256(sorted JSON):", crypto.createHash("sha256").update(JSON.stringify(sorted)).digest("hex"));

// Compact each record, concat
const compactConcat = records.map(r => JSON.stringify(r)).join("");
console.log("SHA256(compact concat):", crypto.createHash("sha256").update(compactConcat).digest("hex"));

// Raw bytes of each record
const rawBytes = Buffer.concat(records.map(r => Buffer.from(JSON.stringify(r))));
console.log("SHA256(raw bytes concat):", crypto.createHash("sha256").update(rawBytes).digest("hex"));

// Layer 3: find hidden alphabetic answer
console.log("\n=== Layer 3: field distributions ===");

// user_segment values
const segments = {};
for (const r of records) segments[r.user_segment] = (segments[r.user_segment]||0)+1;
console.log("user_segment counts:", segments);

// unique endpoints
const endpoints = [...new Set(records.map(r => r.endpoint))].sort();
console.log("unique endpoints:", endpoints);

// unique methods
const methods = [...new Set(records.map(r => r.method))].sort();
console.log("unique methods:", methods);

// unique status codes
const statuses = [...new Set(records.map(r => r.status_code))].sort();
console.log("unique status_codes:", statuses);

// Acrostic attempts - sort by timestamp, first char of various fields
console.log("\n=== Acrostic attempts ===");
const byTime = [...records].sort((a,b) => a.timestamp.localeCompare(b.timestamp));

// First char of endpoint (skip leading slash)
const endpointChars = byTime.map(r => r.endpoint.replace(/^\/api\/v1\//,"")[0]).join("");
console.log("endpoint[0] by time:", endpointChars.slice(0,100));

// First char of user_segment
const segChars = byTime.map(r => r.user_segment[0]).join("");
console.log("user_segment[0] by time:", segChars.slice(0,100));

// First char of method
const methodChars = byTime.map(r => r.method[0]).join("");
console.log("method[0] by time:", methodChars.slice(0,100));

// Look for records where something spells a word
// Check if endpoint path segments spell something
const pathWords = byTime.map(r => r.endpoint.split("/").filter(Boolean).pop());
console.log("last path segments:", [...new Set(pathWords)].sort());

// status_code first digit
const statusChars = byTime.map(r => String(r.status_code)[0]).join("");
console.log("status_code[0] by time:", statusChars.slice(0,100));

// Check user_segment full values in order - might spell something
const segFull = byTime.map(r => r.user_segment).join(",");
console.log("user_segments in order (first 200):", segFull.slice(0,200));