const { productsService } = require('../services');
const translateStatusToHTTPCode = require('../utils/translateStatusToHTTPCode');

const findAll = async (req, res) => {
  const { status, data } = await productsService.findAll();

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const findById = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await productsService.findById(id);

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const postProduct = async (req, res) => {
  const { body } = req;
  const { status, data } = await productsService.postProduct(body);

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { body } = req;
  const { status, data } = await productsService.updateProduct(body, id);

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const excludeProduct = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await productsService.excludeProduct(id);

  if (data) {
    return res.status(translateStatusToHTTPCode(status)).json(data);
  }
  return res.status(translateStatusToHTTPCode(status)).end();
};

const locateItem = async (req, res) => {
  const { q } = req.query;
  const { status, data } = await productsService.locateItem(q);
  return res.status(translateStatusToHTTPCode(status)).json(data);
};

module.exports = {
  findAll,
  findById,
  postProduct,
  updateProduct,
  excludeProduct,
  locateItem,
};