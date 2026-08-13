const idCheck = (req, res, next) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            body: null,
            message: "Id must be a positive integer",
        });
    }
    req.taskId = id;
    next();
};
export default idCheck;
