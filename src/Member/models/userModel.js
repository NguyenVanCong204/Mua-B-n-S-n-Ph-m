const { PrismaClient } = require("../../generated/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const createUser = async (data) => {
  return prisma.user.create({ data });
};
const checkEmail = async (email) => {
  const err = {};
  try {
    const exitingEmail = await prisma.user.findUnique({ where: { email } });
    if (exitingEmail) {
      err.email = "Email đã tồn tại";
    }
  } catch (error) {
    console.error("Lỗi khi kiểm tra email:", error.message);
    err.system = "Lỗi hệ thống khi kiểm tra email";
  }

  return err;
};
const checkLogin = async (data) => {
  const user = await prisma.user.findFirst({
    where: { AND: [{ email: data.email }, { level: data.level }] },
  });
  if (!user) {
    return false;
  }
  const pass = await bcrypt.compare(data.password, user.password);
  if (!pass) {
    return false;
  }
  return user;
};
const updateUser = async (id, data) => {
  const user = await prisma.user.update({ where: { id }, data });
  return user;
};
module.exports = {
  createUser,
  checkEmail,
  checkLogin,
  updateUser,
};
