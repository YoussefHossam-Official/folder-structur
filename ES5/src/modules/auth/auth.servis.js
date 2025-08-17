// const login = (req, res, next) => {
//   return res.json({ message: "login" });
// };
// const siginup = (req, res, next) => {
//   return res.json({ message: "siginup" });
// };
// module.exports = { login, siginup };

module.exports.login = (req, res, next) => {
  return res.json({ message: "login" });
};
module.exports.siginup = (req, res, next) => {
  return res.json({ message: "siginup" });
};
