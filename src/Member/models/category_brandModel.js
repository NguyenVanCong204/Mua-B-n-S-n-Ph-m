const { PrismaClient } = require("../../generated/client");

const prisma = new PrismaClient();

const getCategory = async () => {
  return prisma.category.findMany();
};
const getBrand = async () => {
  return prisma.brand.findMany();
};
module.exports = {
  getCategory,
  getBrand,
};
