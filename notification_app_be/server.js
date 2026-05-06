require("dotenv").config();

const express = require("express");
const cors = require("cors");

const generateToken = require("./utils/auth");

const middleware = require("./middleware/middleware");
const routes = require("./routes/routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(middleware);

app.use("/notifications", routes);

app.get("/", (req, res) => {
  res.send("Notifications running in Backend");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    const token = await generateToken();

    process.env.ACCESS_TOKEN = token;

    console.log("Access Token Generated");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server Startup Failed");
  }
};

startServer();
