require("dotenv").config();
const axios = require("axios");
const fs = require("fs");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

async function save(endpoint, filename) {
  const res = await api.get(endpoint);

  fs.writeFileSync(
    filename,
    typeof res.data === "string"
      ? res.data
      : JSON.stringify(res.data, null, 2)
  );

  console.log(`Saved ${filename}`);
}

(async () => {
  await save("/api/v1/challenges/design", "design.txt");
  await save("/api/v1/challenges/ui", "ui.txt");
  await save("/api/v1/challenges/algorithm", "algorithm.txt");
})();
