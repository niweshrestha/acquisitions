export const cookies = {
    getOptions: () => ({
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 15 * 60 * 1000, // 15 minutes in milliseconds
    }),

    set: (res, name, value, options = {}) => {
        const defaultOptions = cookies.getOptions();
        const cookieOptions = { ...defaultOptions, ...options };
        res.cookie(name, value, cookieOptions);
    },

    clear: (res, name, options = {}) => {
        const defaultOptions = cookies.getOptions();
        const cookieOptions = { ...defaultOptions, ...options };
        res.clearCookie(name, cookieOptions);
    },

    get: (req, name) => {
        return req.cookies[name];
    }
}