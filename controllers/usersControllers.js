const db = require("../db/queries");

async function userLogList(req, res) {
  if (req.query.search) {
    const match = await db.getMatchedUsernames(req.query.search);
    console.log("Matched Usernames", match);
    return res.send("Matched Usernames: " + match.map(user => user.username).join(", "));
  }
  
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

// Delete database
async function databaseDelete(req, res) {
  await db.deleteAllUsernames();
  res.redirect("/");
}

module.exports = {
  userLogList,
  userDisplayList,
  userPostList,
  databaseDelete
};