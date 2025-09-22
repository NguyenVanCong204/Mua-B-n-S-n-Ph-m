const countryModel = require("../models/countryModel");

const getCountry = async (req, res) => {
  const country = await countryModel.getCountry();
  res.json(country);
};
const createCountry = async (req, res) => {
  const data = req.body;
  if (data.name == "") {
    return res.status(400).json({ error: "Vui lòng nhập name" });
  }
  const country = await countryModel.createCountry(data);
  res.json(country);
};
const deleteCountry = async (req, res) => {
  const id = parseInt(req.params.id);
  await countryModel.deleteCountry(id);
  res.json({ message: "Delete Country Success" });
};
const updateCountry = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  if (data.name == "") {
    res.status(400).json("Vui lòng nhập name");
  }
  const country = await countryModel.updateCountry(id, data);
  res.json(country);
};
module.exports = {
  getCountry,
  createCountry,
  deleteCountry,
  updateCountry,
};
