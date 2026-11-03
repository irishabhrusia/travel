const { ZodError } = require('zod');

/**
 * Middleware factory that validates req.body, req.query, or req.params using a Zod schema
 * @param {import('zod').ZodSchema} schema
 * @param {'body' | 'query' | 'params'} [target='body']
 */
const validate = (schema, target = 'body') => (req, res, next) => {
  try {
    const parsed = schema.parse(req[target]);
    req[target] = parsed;
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const firstIssue = error.issues[0];
      const field = firstIssue?.path?.join('.') || 'input';
      const message = firstIssue?.message || 'Validation failed';
      return res.status(400).json({
        success: false,
        message: `${field}: ${message}`,
        data: {
          errors: error.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        },
      });
    }
    next(error);
  }
};

module.exports = validate;

