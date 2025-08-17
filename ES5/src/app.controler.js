const authController = require("./modules/auth/auth.controler.js");
const useerController = require("./modules/user/user.controler.js");
function bootstrap() {
  const express = require("express");
  const app = express();
  const port = 3000;
  app.use("/auth", authController);
  app.use("/user", useerController);

  app.get("/", (req, res) => res.send("Hello World!"));
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
}
module.exports = bootstrap;
