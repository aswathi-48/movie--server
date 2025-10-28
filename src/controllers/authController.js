// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const { User } = require("../models");
// const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!email || !password)
//       return res.status(400).json({ error: "email & password required" });

//     // Check duplicate email
//     const existing = await User.findOne({ where: { email } });
//     if (existing) return res.status(400).json({ error: "Email already exists" });

//     // Hash password
//     const hash = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       passwordHash: hash,
//     });

//     const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });
//     res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// };


// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password)
//       return res.status(400).json({ error: "email & password required" });

//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(400).json({ error: "Invalid credentials" });

//     const ok = await bcrypt.compare(password, user.passwordHash);
//     if (!ok) return res.status(400).json({ error: "Invalid credentials" });

//     const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });
//     res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// };


// backend/src/controllers/authController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ error: "email & password required" });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ error: "Email already exists" });

    //  Always hash password before saving
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
    console.log(user);
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    

    if (!email || !password)
      return res.status(400).json({ error: "email & password required" });

    const user = await User.findOne({ where: { email } });
    console.log(user);
    
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
