const jwt = require("jsonwebtoken");

const Protect = (req, res, next) => {
    let Token;

    if (req.cookies.Token) {
        Token = req.cookies.Token;
    }

    if (!Token) {
        return res.status(401).json({
            message: "Unauthorized Access",
        });
    }

    const decoded = jwt.verify(Token, process.env.JWT_SECRET);

    req.user = decoded; // ✅ FULL OBJECT (id + role)
    next();
};

module.exports = Protect;