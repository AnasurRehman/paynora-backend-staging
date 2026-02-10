import { Router } from "express";
import { hash, compare } from "bcryptjs";
import pkg from "jsonwebtoken";
import ExecuteQuery from "../utils/executeQuery.js";

const router = Router();

const { sign } = pkg;

router.post("/register", async (req, res) => {
  const {
    Email,
    Password,
    CNIC,
    Cell,
    FirstName,
    LastName,
    DateHired,
    BranchID,
    RoleID,
  } = req.body;
  if (
    !Email ||
    !Password ||
    !CNIC ||
    !BranchID ||
    !RoleID ||
    !FirstName ||
    !LastName
  )
    return res.status(400).json({ msg: "Missing fields" });

  const hashed = await hash(Password, 10);

  try {
    const query = "SELECT register_user($1,$2,$3,$4,$5,$6,$7,$8,$9) AS result";

    const params = [
      Email.trim().toLowerCase(), // $1 p_email
      hashed, // $2 p_password
      FirstName.trim(), // $3
      LastName.trim(), // $4
      Number(RoleID), // $5
      Number(BranchID), // $6
      DateHired ? new Date(DateHired).toISOString().slice(0, 10) : null, // $7
      Cell ? Number(Cell) : null, // $8
      CNIC ? Number(CNIC) : null, // $9
    ];
    const result = await ExecuteQuery(query, params);
    const dbResponse = result.rows[0]?.result;

    if (!dbResponse || !dbResponse.Status) {
      return res
        .status(400)
        .json(dbResponse || { Status: false, Error: "Registration failed" });
    }

    res.status(201).json({
      Status: true,
      Message: "Employee registered successfully",
      EmployeeID: dbResponse.EmployeeID || null,
    });
  } catch (err) {
    console.error("Registration error:", err);

    res.status(500).json({
      Status: false,
      Error: "Server error. Please try again later.",
    });
  }
});

router.post("/login", async (req, res) => {
  const { Email, Password } = req.body;
  if (!Email || !Password)
    return res.status(400).json({ Status: false, Message: "Missing fields" });

  try {
    const query = "SELECT get_user_by_email($1) AS user_data";
    const result = await ExecuteQuery(query, [Email]);
    const user = result.data[0].user_data.Data;
    // if (!match) return res.status(400).json({ msg: "Invalid credentials" });
    console.log("🚀 ~ result.data[0].user_data:", result.data[0].user_data);
    if (result.data[0].user_data?.Data) {
      const match = await compare(Password, user.Password);
      if (match) {
        const token = sign(
          {
            EmployeeID: user.EmployeeID,
            Email: user.Email,
            Name: user.FirstName + " " + user.LastName,
            ClientID: user.ClientID,
            RoleID: user.RoleID,
            BranchID: user.BranchID,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: process.env.JWT_EXPIRES,
          }
        );

        res.status(200).json({
          Status: true,
          Data: {
            Name: user.FirstName + " " + user.LastName,
            UserId: user.EmployeeID,
            Role: user.RoleID,
            AccessToken: token,
          },
          Message: "USer fetched successfully",
        });
      } else if (!user.IsActive) {
        res.status(400).json({
          Status: false,
          Message:
            "Your account has been disabled, Please contact the administrator.",
        });
      } else {
        res
          .status(400)
          .json({ Status: false, Message: "Invalid credentials." });
      }
    } else if (result.data[0].user_data?.Error) {
      res
        .status(400)
        .json({ Status: false, Message: result.data[0].user_data?.Error });
    }
  } catch (err) {
    console.error(err.Message);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;
