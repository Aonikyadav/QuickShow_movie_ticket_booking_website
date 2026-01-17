import User from "../models/User.js";

export const protectAdmin = async (req, res, next) => {
  try {
    if (req.userRole === 'admin') return next();
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }
    const user = await User.findById(userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ success: false, message: "Not authorized: Admins only" });
    }
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Not authorized" });
  }
};
