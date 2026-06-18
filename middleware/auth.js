const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Get the token from req.cookies (populated by cookie-parser)
    const token = req.cookies.token;

    if (!token) {
		console.log("no token");
		
        return res.status(401).send('Access Denied: No Token Provided');
    }

    try {
        // 2. Verify the token using your secret key
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Attach user data (e.g., id) to the request
        next(); // Move to the next function (the protected route)
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
};

module.exports = verifyToken;



