import "dotenv/config";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;

// The backend creates the signature using the payload + its secret;
// later, the backend uses that same secret to verify that the token hasn't been changed.

export const generateToken = (user) => {
  const token = jwt.sign({ id: user.id, role: user.role }, secret, {
    expiresIn: "1h",
  });
  return token;
};
