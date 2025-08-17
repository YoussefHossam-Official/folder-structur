// const {login , siginup}= require("./auth.servis");
const authServis = require("./auth.servis");

const router = require("express").Router();

router.get("/login", authServis.login);
router.get("/siginup", authServis.siginup);

module.exports = router;
