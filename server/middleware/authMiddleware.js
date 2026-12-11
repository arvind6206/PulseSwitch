import jwt from "jsonwebtoken";
export function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        msg: "Unauthorized",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (
      typeof decoded === "string" ||
      typeof decoded.id !== "string" ||
      !decoded.id
    ) {
      return res.status(401).json({
        msg: "Invalid token",
      });
    }

    req.userId = decoded.id;
    next();
  } catch (error) {
    console.error("Error in authMiddleware:", error);
    return res.status(401).json({
      msg: "Invalid or expired token",
    });
  }
}
