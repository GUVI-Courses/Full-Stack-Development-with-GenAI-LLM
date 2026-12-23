const express = require("express");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const validateEmployees = require("./middleware/validateEmployees")

const employeeRoutes = require("./routes/employees");
const app = express();
app.use(express.json());


// Logger Middleware
app.use(logger);

app.get("/", (req, res) => {
    res.send("Welcome to company directory")
});

// Routes
app.use("/employees", validateEmployees , employeeRoutes);

// Global Error Handler
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});