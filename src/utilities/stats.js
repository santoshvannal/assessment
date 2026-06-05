require("dotenv").config();
const axios = require("axios");

(async () => {
  try {
    const res = await axios.get(
      `${process.env.BASE_URL}/api/v1/stats`,
      {
        headers: {
          Authorization: `Bearer ${process.env.API_KEY}`,
        },
      }
    );

    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
})();