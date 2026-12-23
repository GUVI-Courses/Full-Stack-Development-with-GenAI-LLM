const { z } = require("zod");

const name = z
    .string()
    .trim()
    .min(3, "Name must contain at least 3 characters")
    .max(100, "Name cannot exceed 100 characters");

const sku = z
    .string()
    .trim()
    .min(3, "SKU must contain at least 3 characters")
    .max(30, "SKU cannot exceed 30 characters")
    .transform((value) => value.toUpperCase());

const description = z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional()
    .default("");

const category = z
    .string()
    .trim()
    .min(2, "Category must contain at least 2 characters")
    .max(50, "Category cannot exceed 50 characters");

const price = z
    .number()
    .min(0, "Price cannot be negative");

const costPrice = z
    .number()
    .min(0, "Cost price cannot be negative");

const quantity = z
    .number()
    .int("Quantity must be an integer")
    .min(0, "Quantity cannot be negative");

const minimumStock = z
    .number()
    .int("Minimum stock must be an integer")
    .min(0, "Minimum stock cannot be negative");

const unit = z
    .string()
    .trim()
    .min(1, "Unit is required")
    .max(20, "Unit cannot exceed 20 characters")
    .optional()
    .default("pcs");

const supplier = z
    .string()
    .trim()
    .max(100, "Supplier cannot exceed 100 characters")
    .optional()
    .default("");

const status = z
    .enum(["ACTIVE", "INACTIVE"])
    .optional()
    .default("ACTIVE");

const createProductSchema = z.object({
    name,
    sku,
    description,
    category,
    price,
    costPrice,
    quantity,
    minimumStock,
    unit,
    supplier,
    status
});

const updateProductSchema = z.object({
    name: name.optional(),
    sku: sku.optional(),
    description: description.optional(),
    category: category.optional(),
    price: price.optional(),
    costPrice: costPrice.optional(),
    quantity: quantity.optional(),
    minimumStock: minimumStock.optional(),
    unit: unit.optional(),
    supplier: supplier.optional(),
    status: status.optional(),
});

module.exports = {
    createProductSchema,
    updateProductSchema
}