/**
 RequireAuth
 */

const jwt = require("jsonwebtoken");

const authenticate = (request, response, next) => {
    
    const authHeader = request.headers.authorization;

    if (!authHeader) {
        return response.status(401).json({ error: "Access denied" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
        if (error) {
            return response.status(403).json({ error: "Invalid token" });
        }

        request.user = user;
        next();
    });
};

module.exports = authenticate;
