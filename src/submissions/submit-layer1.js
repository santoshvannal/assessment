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
  "type": "content_hash",
  "value": "54bd77dbdd58d033b851a37e92ca89e4a9ea2c9f1bdaeccf4abb15a6ee37abab"
});

    console.log(res.data);
  } catch (err) {
    console.log(err.response?.data);
  }
})();