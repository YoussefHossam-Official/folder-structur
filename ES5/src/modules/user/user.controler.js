const { profile } = require("./user.servis.js");

const router = require("express").Router();

router.get('/profile',profile)

module.exports = router;