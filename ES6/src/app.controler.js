import express from "express";
import authcontroler from "./modules/auth/auth.controler.js";
import usercontroler from "./modules/user/user.controler.js";
const bootstrap = () => {
  const app = express();
  const port = 3000;

  app.use("/auth", authcontroler);
  app.use("/user", usercontroler);
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
export default bootstrap;
