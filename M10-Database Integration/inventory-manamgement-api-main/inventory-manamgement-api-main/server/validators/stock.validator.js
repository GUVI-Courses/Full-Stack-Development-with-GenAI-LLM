const { z } = require("zod");

const quantity = z
    .number()
    .int("Quantity must be an integer")
    .positive("Quantity must be greater than zero");

const increaseStockSchema = z.object({
    quantity
});

const decreaseStockSchema = z.object({
    quantity
});

const reserveStockSchema = z.object({
    quantity
});

const releaseStockSchema = z.object({
    quantity
});

module.exports = {
    increaseStockSchema,
    decreaseStockSchema,
    reserveStockSchema,
    releaseStockSchema
};