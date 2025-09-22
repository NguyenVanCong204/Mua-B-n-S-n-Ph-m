const jwt = require("jsonwebtoken");
const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized - No token provided" });
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Unauthorized1" });
  }
  try {
    const decoded = jwt.verify(token, "van-cong");
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Error during token verification :", error);
    return res.status(401).json({ error: "Unauthorized2" });
  }
};
module.exports = requireAuth;
