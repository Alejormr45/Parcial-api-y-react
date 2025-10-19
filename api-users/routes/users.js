import express from "express";
import fs from "fs";

const router = express.Router();
const filePath = "./data/users.json";

router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(data);
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al leer usuarios" });
  }
});

router.post("/", (req, res) => {
  try {
    const newUser = req.body;
    const data = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(data);

    users.unshift(newUser);

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al guardar usuario" });
  }
});

export default router;
