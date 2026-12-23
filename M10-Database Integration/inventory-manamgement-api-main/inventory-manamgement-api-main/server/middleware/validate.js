const validate = (schema) => {
    return async (req, res, next) => {

        console.log("Headers:", req.headers);
        console.log("Body:", req.body);

        try {
            const result = await schema.parseAsync(req.body);

            req.body = result;

            next();
        } catch (error) {
            next(error);
        }
    };
};

module.exports = validate;