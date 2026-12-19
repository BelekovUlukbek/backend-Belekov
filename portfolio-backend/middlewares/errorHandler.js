module.exports = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    res
        .status(
            err.statusCode ||
            err.status ||
            (['ValidationError', 'CastError'].includes(err.name) ?
                400 :
                err.code === 11000 ?
                409 :
                err.name === 'MulterError' ?
                400 :
                500)
        )
        .json({ success: false, error: err.message });
};