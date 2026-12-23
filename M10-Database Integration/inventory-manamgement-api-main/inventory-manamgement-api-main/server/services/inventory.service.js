const inventoryRepository = require("../repositories/inventory.repository");
const ApiError = require("../utils/ApiError")

class InventoryService {
    async createProduct(productData) {
        const existingProduct = await inventoryRepository.findBySku(productData.sku);

        if(existingProduct) {
            throw new ApiError(
                409,
                "Product SKU already exists"
            )
        }

        return await inventoryRepository.create(productData);
    }

    async getProducts(query) {
        const page = Number(query.page) || 1;
        const limit = Number(query.limit) || 10;
        const skip = (page - 1) * limit;
        const filters = {};

        if(query.category) {
            filters.category = query.category;
        }

        if(query.status) {
            filters.status = query.status;
        }

        if(query.search) {
            filters.name = {
                $regex: query.search,
                $options: "i"
            };
        }

        const sortOptions = {}

        if (query.sort) {
            if (query.sort.startsWith("-")) {
                sortOptions[query.sort.substring(1)] = -1;
            } else {
                sortOptions[query.sort] = 1;
            }
        } else {
            sortOptions.createdAt = -1;
        }

        const products = await inventoryRepository.findAll(
            filters,
            sortOptions,
            skip,
            limit
        );

        const totalProducts = await inventoryRepository.count(filters);

        return {
            products,
            totalProducts,
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit)
        }
    }

    async getProductById(id) {
        const product = await inventoryRepository.findById(id);

        if (!product) {
            throw new ApiError(
                404,
                "Product not found"
            )
        }

        return product;
    }

    async increaseStock(id, quantity) {

        const product = await inventoryRepository.findById(id);
    
        if (!product) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }
    
        product.quantity += quantity;
    
        const updatedProduct = await inventoryRepository.save(product);

        if(!updatedProduct) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }

        return updatedProduct;
    
    }

    async decreaseStock(id, quantity) {

        const product = await inventoryRepository.findById(id);
    
        if (!product) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }
    
        const availableQuantity =
            product.quantity - product.reservedQuantity;
    
        if (quantity > availableQuantity) {
            throw new ApiError(
                400,
                "Insufficient available stock"
            );
        }
    
        product.quantity -= quantity;
    
        const updatedProduct = await inventoryRepository.save(product);

        if(!updatedProduct) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }

        return updatedProduct;
    
    }

    async reserveStock(id, quantity) {

        const product = await inventoryRepository.findById(id);
    
        if (!product) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }
    
        const availableQuantity =
            product.quantity - product.reservedQuantity;
    
        if (quantity > availableQuantity) {
            throw new ApiError(
                400,
                "Insufficient available stock"
            );
        }
    
        product.reservedQuantity += quantity;
    
        const updatedProduct = await inventoryRepository.save(product);

        if(!updatedProduct) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }

        return updatedProduct;
    
    }

    async releaseStock(id, quantity) {

        const product = await inventoryRepository.findById(id);
    
        if (!product) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }
    
        if (quantity > product.reservedQuantity) {
            throw new ApiError(
                400,
                "Cannot release more than reserved stock"
            );
        }
    
        product.reservedQuantity -= quantity;
    
        const updatedProduct = await inventoryRepository.save(product);

        if(!updatedProduct) {
            throw new ApiError(
                404,
                "Product not found"
            );
        }

        return updatedProduct;
    
    }

    async updateProduct(id, productData) {
        const existingProduct = await inventoryRepository.findById(id);

        if(!existingProduct) {
            throw new ApiError(
                404,
                "Product not found"
            )
        }

        if (productData.sku) {
            const duplicateProduct = await inventoryRepository.findBySku(
                productData.sku
            );

            if(
                duplicateProduct &&
                duplicateProduct._id.toString() !== id
            ) {
                throw new ApiError(
                    409,
                    "Product SKU already exists"
                )
            }
        }

        return await inventoryRepository.update(
            id,
            productData
        );

    }

    async deleteProduct(id) {
        const deletedProduct = await inventoryRepository.delete(id);

        if (!deletedProduct) {
            throw new ApiError (
                404,
                "Product not found"
            )
        }

        return deletedProduct;
    }
}

module.exports = new InventoryService();