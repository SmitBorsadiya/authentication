export const errorHandler = (err, req, res, next) => {
    logger.error('Error: ', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
    });

    if(err.name === 'ZodError'){
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: err.errors,
        })
    }

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal server error',
    })
}