const { PrismaClient } = require("../generated/client");
const bcrypt = require("bcryptjs");

const pirsma = new PrismaClient();

const getUser = async (id) => {
  return pirsma.user.findUnique({ where: { id: id } });
};
const createUser = async (data) => {
  return pirsma.user.create({ data });
};
const checkEmail = async (email) => {
  const existingUser = await pirsma.user.findFirst({ where: { email: email } });
  const error = {};
  if (existingUser) {
    error.email = "email đã tồn tại";
  }
  return error;
};
const checkLoginUser = async (data) => {
  data.level = parseInt(data.level);
  const user = await pirsma.user.findFirst({
    where: {
      AND: [{ email: data.email }, { level: data.level }],
    },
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
const updateUser = async (data, id) => {
  return pirsma.user.update({ where: { id: id }, data });
};
module.exports = {
  createUser,
  checkEmail,
  checkLoginUser,
  getUser,
  updateUser,
};
