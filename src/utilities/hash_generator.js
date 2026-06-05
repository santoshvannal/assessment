const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Resolve the absolute path to ensure it finds the file inside the src/ folder
const dataFilePath = path.join(__dirname, 'jumbo_dataset.json');

console.log(`Looking for dataset file at: ${dataFilePath}`);

if (!fs.existsSync(dataFilePath)) {
    console.error(`\nError: 'jumbo_dataset.json' was not found in the 'src/' folder.`);
    console.error(`Please ensure you downloaded the file directly to: ${dataFilePath}\n`);
    process.exit(1);
}

// 1. Read the raw downloaded file exactly as it came from the server
const rawFileContent = fs.readFileSync(dataFilePath);

// Hypothesis A: The hash is exactly the SHA256 of the raw payload body (System ETag behavior)
const hashA = crypto.createHash('sha256').update(rawFileContent).digest('hex');
console.log(`\n[Hypothesis A] Raw Response Body Hash:\n${hashA}\n`);

// Parse the JSON to access the records array
const parsedData = JSON.parse(rawFileContent.toString());

// Handle cases where records might be inside an object property (e.g., parsedData.records or parsedData.data)
const records = Array.isArray(parsedData) ? parsedData : (parsedData.records || parsedData.data);

if (!records || !Array.isArray(records)) {
    console.error("Error: Could not automatically locate an array of records inside the JSON structure.");
    process.exit(1);
}

console.log(`Successfully located ${records.length} records. Processing permutations...`);
console.log(`---------------------------------------------------------------------------\n`);

// Hypothesis B: Hash of the pure concatenated Base64 strings (no formatting, no arrays)
const concatenatedB64 = records.join('');
const hashB = crypto.createHash('sha256').update(concatenatedB64).digest('hex');
console.log(`[Hypothesis B] Concatenated Base64 Hash:\n${hashB}\n`);

// Hypothesis C: Hash of the raw binary data (Decoded 256-byte blocks concatenated together)
const binaryBuffers = records.map(record => Buffer.from(record, 'base64'));
const totalBinaryBuffer = Buffer.concat(binaryBuffers);
const hashC = crypto.createHash('sha256').update(totalBinaryBuffer).digest('hex');
console.log(`[Hypothesis C] Concatenated Raw Binary Buffer Hash:\n${hashC}\n`);

// Hypothesis D: Hash of a strict canonical JSON stringified array of just the string items
const canonicalJson = JSON.stringify(records);
const hashD = crypto.createHash('sha256').update(canonicalJson).digest('hex');
console.log(`[Hypothesis D] JSON.stringify(records) Hash:\n${hashD}\n`);