// orcus-sast-test.js -- deliberately insecure, Orcus AutoFix live-verification only.
function issueSession(req, res) {
  const token = createSessionToken(req.user);
  res.cookie("session", token, {
    httpOnly: false,
    secure: false,
  });
}
module.exports = { issueSession };
