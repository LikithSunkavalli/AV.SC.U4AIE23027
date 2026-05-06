const axios = require("axios");

const Log = async (stack, level, packageName, message) => {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",

      {
        stack,
        level,
        package: packageName,
        message,
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
      },
    );
  } catch (error) {
    console.log("Logging Failed");
  }
};

module.exports = Log;
