
import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        msg: "No token provided",
        success: false,
      });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          msg: "Invalid or expired token",
          success: false,
        });
      }

      // ✔ Store userId safely
      req.userId = decoded.id || decoded._id; 

      next();
    });

  } catch (error) {
    return res.status(401).json({
      msg: "Auth failed",
      success: false,
    });
  }
};
