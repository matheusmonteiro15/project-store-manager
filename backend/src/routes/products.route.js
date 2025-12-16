const route = require('express').Router();
const { productsController } = require('../controllers');
const ensureValidProduct = require('../middlewares/ensureValidProduct');

route.get('/', productsController.findAll);

route.get('/search', productsController.locateItem);

route.get('/:id', productsController.findById);

route.post('/', ensureValidProduct, productsController.postProduct);

route.put('/:id', ensureValidProduct, productsController.updateProduct);

route.delete('/:id', productsController.excludeProduct);

module.exports = route;