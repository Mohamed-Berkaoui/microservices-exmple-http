const User = require("./user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
async function register(req, res) {
  try {
    const { email, password, name } = req.body;

    const existuser = await User.findOne({ email });
    if (existuser) {
      return res
        .status(400)
        .json({ status: "Fail", message: "email already used" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = await User.insertOne({
      email,
      password: hashedPassword,
      name,
    });
    res.status(201).json({ status: "Success", data: newUser });
  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
}
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const existuser = await User.findOne({ email });
    if (!existuser) {
      return res.status(400).json({ status: "Fail", message: "wrong email" });
    }
    const isValidPassword = bcrypt.compareSync(password, existuser.password);

    if (!isValidPassword) {
      return res
        .status(400)
        .json({ status: "Fail", message: "wrong password" });
    }
    const token = jwt.sign({ userId: existuser._id }, "password", {
      expiresIn: "1d",
    });
    //refresh token
    res.status(200).json({ status: "Success", data: token });
  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(400)
        .json({ status: "Fail", message: "user not found" });
    }
    res.json({ status: "Success", data: user });
  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
}

module.exports = { register, login,getUserById };
