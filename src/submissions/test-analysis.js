// src/test-analysis.js

require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

(async () => {
  const res = await api.post("/api/v1/submit", {
    type: "analysis",
    value: "Dataset records appear to be RSA-2048 ciphertexts."
  });

  console.log(JSON.stringify(res.data, null, 2));
})();