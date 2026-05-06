require("dotenv").config();

const axios = require("axios");

const generateToken = async () => {
  try {
    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/auth",

      {
        email: process.env.EMAIL,
        name: process.env.NAME,
        rollNo: process.env.ROLL_NO,
        accessCode: process.env.ACCESS_CODE,
        clientID: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
      },
    );

    console.log("Token Generated Successfully");

    return response.data.access_token;
  } catch (error) {
    console.log("Token Generation Failed");

    console.log(error.response?.data);

    console.log(error.message);

    return null;
  }
};

module.exports = generateToken;
