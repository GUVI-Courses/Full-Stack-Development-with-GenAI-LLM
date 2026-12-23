const mongoose = require("mongoose");
const { trim, tuple } = require("zod");

const inventorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true
        },

        description: {
            type: String,
            default: ""
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        costPrice: {
            type: Number,
            required: true,
            min: 0
        },

        quantity: {
            type: Number,
            default: 0,
            min: 0
        },

        reservedQuantity: {
            type: Number,
            default: 0,
            min: 0
        },

        minimumStock: {
            type: Number,
            default: 5,
            min: 0
        },

        unit: {
            type: String,
            default: "pcs",
            trim: true
        },

        supplier: {
            type: String,
            default: "",
            trim: true
        },

        status: {
            type: String,
            enum: ["ACTIVE", "INACTIVE"],
            default: "ACTIVE"
        }
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true
        },
        toObject: {
            virtuals: true
        }
    }
);

inventorySchema.virtual("availableQuantity").get(function () {
    return this.quantity - this.reservedQuantity;
})

module.exports = mongoose.model("Inventory", inventorySchema);