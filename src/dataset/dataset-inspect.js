require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

(async () => {
  const res = await api.get(
    "/api/v1/dataset?batch=true&range=0-99"
  );

  console.log(JSON.stringify(res.data.data[0], null, 2));
})();