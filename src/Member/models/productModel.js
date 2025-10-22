const { PrismaClient } = require("../../generated/client");

const prisma = new PrismaClient();
const createProduct = async (data) => {
  return prisma.product.create({ data });
};
const getAllProduct = async (id) => {
  return prisma.product.findMany({
    where: {
      id_user: id,
    },
  });
};
const getFirtProduct = async (id) => {
  return prisma.product.findFirst({ where: { id } });
};
const deleteProduct = async (id) => {
  return prisma.product.delete({ where: { id } });
};
const getAvatar = async (id) => {
  return prisma.product.findFirst({ where: { id }, select: { image: true } });
};
const updateProduct = async (id, data) => {
  return prisma.product.update({ where: { id: id }, data });
};
const getProductBy6 = async () => {
  return prisma.product.findMany({
    orderBy: { id: "desc" },
  });
};
const getProductCart = async (id) => {
  return prisma.product.findMany({ where: { id: { in: id } } }); //co phép truyền vào 1 mảng và ss từng giá trị
};
const SearchProduct = async (nameSearch) => {
  return prisma.product.findMany({
    where: {
      name: {
        contains: nameSearch, // tìm trong chuỗi
        // mode: "insensitive", // không phân biệt hoa thường
      },
    },
  });
};
module.exports = {
  createProduct,
  getAllProduct,
  getFirtProduct,
  deleteProduct,
  updateProduct,
  getAvatar,
  getProductBy6,
  getProductCart,
  SearchProduct,
};
