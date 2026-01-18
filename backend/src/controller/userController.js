import db from "../config/db.js";

export const createUser = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO users (fullName, email, password) VALUES (?, ?, ?)",
      [fullName, email, password],
    );

    console.log("User added with ID:", result.insertId);
    res.status(201).json({
      message: "User added successfully",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("Error in create user:", error.message);
    res.status(500).json({ error: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM users");

    res.status(200).json({
      message: "User fetched successfully",
      users: rows,
    });
  } catch (error) {
    console.log(`Error in getting all users : ${error.message}`);
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { fullName, email, password } = req.body;
  try {
    const [result] = await db.execute(
      "UPDATE users SET fullname = ?, email = ?, password = ? WHERE id = ?",
      [fullName, email, password, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      userId: id,
    });
  } catch (error) {
    console.error("Error updating user:", error.message);
    res.status(500).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute("DELETE FROM users where id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully",
      userId: id,
    });
  } catch (error) {
    console.error("Error deleting user:", error.message);
    res.status(500).json({ error: error.message });
  }
};
