import Pool from "../config/db.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    console.log(req.body);

    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (!["JOB_SEEKER", "EMPLOYER"].includes(role)) {
      return res.status(400).json({
        message: "Invalid Role",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be atleast 6 characters",
      });
    }

    const existingUser = await Pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email],
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await Pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role`,
      [name, email, passwordHash, role],
    );

    res.status(201).json({
      message: "Register controller is working",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await Pool.query(
      "SELECT id, name, email, password_hash, role FROM users WHERE email = $1",
      [email],
    );

    if (result.rows.length > 0) {
      const isPasswordValid = await bcrypt.compare(
        password,
        result.rows[0].password_hash,
      );
      console.log(isPasswordValid);

      if (isPasswordValid) {
        const token = generateToken(result.rows[0]);
        return res.status(200).json({
          message: "login successfull",
          token,
          userName: result.rows[0].name,
          id: result.rows[0].id,
          name: result.rows[0].name,
          email: result.rows[0].email,
          role: result.rows[0].role,
        });
      }
    }

    return res.status(401).json({
      message: "Invalid email or password",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};
