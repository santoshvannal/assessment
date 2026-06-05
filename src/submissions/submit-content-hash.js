require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

(async () => {
  try {
    const res = await api.post("/api/v1/submit", {
      type: "content_hash",
      value: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    });

    console.log(res.data);
  } catch (err) {
    console.log("STATUS:", err.response?.status);
    console.log(err.response?.data);
  }
})();