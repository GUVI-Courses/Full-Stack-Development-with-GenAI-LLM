const express = require("express");

const inventoryController = require("../controllers/inventory.controller");
const validate = require("../middleware/validate");
const { createProductSchema, updateProductSchema } = require("../validators/inventory.validator");
const { increaseStockSchema, decreaseStockSchema, releaseStockSchema, reserveStockSchema } = require("../validators/stock.validator");

const router = express.Router();

router
    .route("/")
    .post(validate(createProductSchema), inventoryController.createProduct)
    .get(inventoryController.getProducts);

router
    .route("/:id")
    .get(inventoryController.getProductById)
    .put(validate(updateProductSchema), inventoryController.updateProduct)
    .delete(inventoryController.deleteProduct);

router.post(
    "/:id/increase",
    validate(increaseStockSchema),
    inventoryController.increaseStock
);

router.post(
    "/:id/decrease",
    validate(decreaseStockSchema),
    inventoryController.decreaseStock
);

router.post(
    "/:id/reserve",
    validate(reserveStockSchema),
    inventoryController.reserveStock
);

router.post(
    "/:id/release",
    validate(releaseStockSchema),
    inventoryController.releaseStock
);

module.exports = router;