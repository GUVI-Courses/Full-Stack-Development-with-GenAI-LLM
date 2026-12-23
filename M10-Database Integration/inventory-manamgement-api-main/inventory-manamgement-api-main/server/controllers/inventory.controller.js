const inventoryService = require("../services/inventory.service");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");


class InventoryController {
    createProduct = asyncHandler(async (req, res) => {
        const product = await inventoryService.createProduct(req.body);

        return res
            .status(201)
            .json(
                new ApiResponse(
                    201,
                    "Product created succesfully",
                    product
                )
            );
    })

    getProducts = asyncHandler(async (req, res) => {
        const products = await inventoryService.getProducts(req.query);

        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Products fetched successfully",
                    products
                )
            );
    });

    getProductById = asyncHandler(async (req, res) => {
        const product = await inventoryService.getProductById(
            req.params.id
        );

        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Product fetched successfully",
                    product
                )
            );
    });

    updateProduct = asyncHandler(async (req, res) => {
        const product = await inventoryService.updateProduct(
            req.params.id,
            req.body
        );

        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Product updated successfully",
                    product
                )
            );
    });

    increaseStock = asyncHandler(async (req, res) => {

        const product = await inventoryService.increaseStock(
            req.params.id,
            req.body.quantity
        );
    
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Stock increased successfully",
                    product
                )
            );
    
    });

    decreaseStock = asyncHandler(async (req, res) => {

        const product = await inventoryService.decreaseStock(
            req.params.id,
            req.body.quantity
        );
    
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Stock decreased successfully",
                    product
                )
            );
    
    });

    reserveStock = asyncHandler(async (req, res) => {

        const product = await inventoryService.reserveStock(
            req.params.id,
            req.body.quantity
        );
    
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Stock reserved successfully",
                    product
                )
            );
    
    });

    releaseStock = asyncHandler(async (req, res) => {

        const product = await inventoryService.releaseStock(
            req.params.id,
            req.body.quantity
        );
    
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Reserved stock released successfully",
                    product
                )
            );
    
    });

    deleteProduct = asyncHandler(async (req, res) => {
        const product = await inventoryService.deleteProduct(
            req.params.id
        );

        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    "Product deleted successfully",
                    product
                )
            );
    });
};

module.exports = new InventoryController();