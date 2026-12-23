const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const inventoryRoutes = require("./routes/inventory.routes");

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
];

app.use(
    cors({
        origin(origin, callback) {

            if (!origin) {
                return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(
                new Error("CORS policy does not allow this origin.")
            );

        },
        credentials: true
    })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/inventory", inventoryRoutes)

app.get("/", (req,res) => {
    res.json({
        success: true,
        message: "Inventory API Running"
    })
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;