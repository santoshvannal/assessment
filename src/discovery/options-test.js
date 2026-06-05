require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

async function options(path) {
  try {
    const res = await api.options(path);

    console.log("\n====", path, "====");
    console.log("STATUS:", res.status);
    console.log("DATA:", res.data);
    console.log("HEADERS:", res.headers);
  } catch (err) {
    console.log("\n====", path, "====");
    console.log("STATUS:", err.response?.status);
    console.log("DATA:", err.response?.data);
    console.log("HEADERS:", err.response?.headers);
  }
}

(async () => {
  await options("/api/v1/challenges");
  await options("/api/v1/submit");
})();