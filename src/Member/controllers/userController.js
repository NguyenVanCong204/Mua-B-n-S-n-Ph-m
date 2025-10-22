const userModal = require("../models/userModel");
const validateUser = require("../validation/userValidation");
const path = require("path");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const userValidationUpdate = require("../validation/userValidationUpdate");

let RefreshTokens = [];
const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/member/user");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});
const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "File không hợp lệ. Chỉ chấp nhận hình ảnh JPEG, PNG, GIF , ..."
      ),
      false
    );
  }
};
const upload = multer({
  storage,
  fileFilter,
}).array("avatar", 3);
function createJWT(id, level) {
  const token = jwt.sign({ id, level }, "van-cong", { expiresIn: "5h" });
  return token;
}
function createJWTReferesh(id, level) {
  const tokenRefresh = jwt.sign({ id, level }, "van-cong-referesh");
  RefreshTokens.push(tokenRefresh);
  return tokenRefresh;
}
const handleRefreshToken = (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.json(401).json({ error: "Unauthorized - No token provided" });
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Unauthorized1" });
  }
  if (!RefreshTokens.includes(token)) {
    return res.status(403).json({ error: "Unauthorized2" });
  }
  try {
    const decoded = jwt.verify(token, "van-cong-referesh"); //giải mã ra lại ban đầu
    const newAccessToken = createJWT(decoded.id, decoded.level);
    res.json({ token: newAccessToken });
  } catch (error) {
    console.error("Refresh token verification failed:", error);
    return res.status(401).json({ error: "Unauthorized3" });
  }
};
const createUser = async (req, res) => {
  try {
    const data = req.body;
    const avatarFiles = req.files;
    const errEmail = await userModal.checkEmail(data.email);
    const err = validateUser(data, avatarFiles);
    if (Object.keys(errEmail).length > 0) {
      return res.status(400).json({ errors: errEmail });
    }
    if (Object.keys(err).length > 0) {
      return res.status(400).json({ errors: err });
    }
    data.avatar = avatarFiles ? avatarFiles.map((f) => f.path) : [];
    data.avatar = JSON.stringify(data.avatar);
    data.password = await bcrypt.hash(data.password, 10);
    data.id_country = parseInt(data.id_country);
    data.level = parseInt(data.level);
    const user = await userModal.createUser(data);
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("Error creating user:", error);
    res
      .status(500)
      .json({ message: "Failed to create user", error: error.message });
  }
};
const loginUser = async (req, res) => {
  const data = req.body;
  data.level = parseInt(data.level);
  const user = await userModal.checkLogin(data);
  if (!user) {
    res.status(400).json({ message: "email hoặc pass sai" });
  }
  const token = createJWT(user.id, user.level);
  const tokenReferesh = createJWTReferesh(user.id, user.level);
  const { level, password: _password, ...userWithoutPassword } = user;
  return res.json({
    message: "Login thành công",
    user: userWithoutPassword,
    token: token,
    tokenReferesh: tokenReferesh,
  });
};
const updateUser = async (req, res) => {
  let { name, password, phone, address, id_country, avatar } = req.body;
  const avatarFiles = req.files;
  const err = userValidationUpdate(
    { name, password, phone, address, id_country, avatar },
    avatarFiles
  );
  if (Object.keys(err).length > 0) {
    return res.status(401).json({ errors: err });
  }
  const id = parseInt(req.params.id);
  id_country = parseInt(id_country);
  password = await bcrypt.hash(password, 10);
  avatar = avatarFiles ? avatarFiles.map((f) => f.path) : [];
  avatar = JSON.stringify(avatar);
  let user;
  if (avatarFiles && avatarFiles.length > 0) {
    user = await userModal.updateUser(id, {
      name,
      password,
      phone,
      address,
      id_country,
      avatar,
    });
  } else {
    user = await userModal.updateUser(id, {
      name,
      password,
      phone,
      address,
      id_country,
    });
  }

  const { level, password: _password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
};
module.exports = {
  createUser,
  upload,
  createUser,
  loginUser,
  handleRefreshToken,
  updateUser,
};
