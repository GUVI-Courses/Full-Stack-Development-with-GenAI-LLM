const { ZodError } = require("zod");

const errorHandler = (err, req, res, next) => {

    if (err instanceof ZodError) {

        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: "Validation Failed",
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });

    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: "Invalid resource identifier"
        })
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            statusCode: 409,
            message: "Duplicate value already exists"
        })
    };

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: err.message
        })
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        statusCode,
        message: err.message || "Internal Server Error"
    });

};

module.exports = errorHandler;