const ensureMandatoryFields = require('../utils/ensureMandatoryFields');

const ensureValidProduct = (req, res, next) => {
  const { body } = req;
  const productEnforcedFields = ['name'];

  const productError = ensureMandatoryFields(body, productEnforcedFields);

  if (productError) {
    return res.status(400).json({ message: productError });
  }
  return next();
};

module.exports = ensureValidProduct;