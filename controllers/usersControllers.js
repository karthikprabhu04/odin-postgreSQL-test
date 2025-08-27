const db = require("../db/queries");

async function userLogList(req, res) {
  const usernames = await db.getAllUsernames();
  console.log("Usernames: ", usernames);
  res.send("Usernames: " + usernames.map(user => user.username).join(", "));
};

async function userDisplayList(req, res) {
  res.render("index");
};

async function userPostList(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
};

module.exports = {
  userLogList,
  userDisplayList,
  userPostList
};