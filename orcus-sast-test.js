// orcus-sast-test.js -- deliberately insecure, Orcus AutoFix live-verification only.
function issueSession(req, res) {
  const token = createSessionToken(req.user);
  res.cookie("session", token, {
    httpOnly: true,
    secure: true,
  });
}
module.exports = { issueSession };
