function validateEmployees(req, res, next) {

    const {name, department, salary} = req.body;

    if(!name || !department || !salary) {
        return res.status(400).json({
            message : "All fields are required",
        })
    }
    next();
}

module.exports = validateEmployees