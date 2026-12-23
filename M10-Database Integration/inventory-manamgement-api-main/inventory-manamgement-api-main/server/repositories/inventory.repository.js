const Inventory = require("../models/inventory.model");

class InventoryRepository {
    async create(productData) {
        return await Inventory.create(productData);
    }

    async findAll(filters, sortOptions, skip, limit) {
        return await Inventory.find(filters)
            .sort(sortOptions)
            .skip(skip)
            .limit(limit);
    }

    async findById(id) {
        return await Inventory.findById(id);
    }

    async count(filters) {
        return await Inventory.countDocuments(filters);
    }

    async findBySku(sku) {
        return await Inventory.findOne({
            sku
        });
    }

    async update(id, productData) {
        return await Inventory.findByIdAndUpdate(
            id,
            productData,
            {
                new: true,
                runValidators: true
            }
        )
    }

    async save(product) {

        return await product.save();
    
    }

    async delete(id) {
        return await Inventory.findByIdAndDelete(id);
    }
};

module.exports = new InventoryRepository();