const express = require("express");
const cors = require("cors");
const app = express();
const generateToken = require("./utils/auth");
const middleware = require("./middleware/middleware");
const routes = require("./routes/routes");
const controller = require("./controllers/controller");
const logger = require("./utils/logger");
const auth = require("./utils/auth");
app.use(cors());
app.use(express.json());
app.use(middleware);
app.use("/notifications", routes);
app.get("/", (req, res) => {
  res.send("Notifications running in Backend");
});
const port = process.env.port || 5000;
const startServer = async () => {
  const token = await generateToken();

  process.env.ACCESS_TOKEN = token;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};
startServer();
