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
    const res = await api.options("/api/v1/dataset");

    console.log("STATUS:", res.status);
    console.log(res.headers);
    console.log(res.data);
  } catch (err) {
    console.log(err.response?.status);
    console.log(err.response?.headers);
    console.log(err.response?.data);
  }
})();