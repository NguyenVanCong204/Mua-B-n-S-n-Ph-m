const { PrismaClient } = require("../../generated/client");

const prisma = new PrismaClient();
const CreateHistory = async (data) => {
  return prisma.history.create({ data });
};
module.exports = {
  CreateHistory,
};
