import pkg from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const { verify } = pkg;

export default (req, res, next) => {
  const token = req?.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    req.user = verify(token, process.env.JWT_SECRET);
    return next(); // Add return
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" }); // Add return
  }
};
