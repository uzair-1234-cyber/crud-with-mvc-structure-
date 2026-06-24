let usermodel = require("../model/UserSchema.js");

let users = [];





let signup = async (req, res) => {
  if (req.body) {
    const userData = req.body;
    users.push(userData);
    console.log(users);
    const user = await usermodel.create(users);
    console.log(user);
    res.status(201).send("User Created Succesfully");
  } else {
    res.status(404).send({
      status: "false",
      message: "User Havent created please try again",
    });
  }
};







let getAllUsers = async (req, res) => {
  try {
    const users = await usermodel.find();
    res.status(200).json({ status: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};









let getSingleUser = async (req, res) => {
  try {
    const user = await usermodel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }
    res.status(200).json({ status: true, data: user });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};









let  updateUser = async (req, res) => {
  try {
    const user = await usermodel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }
    res
      .status(200)
      .json({ status: true, message: "User updated successfully", data: user });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};









let  deleteUser = async (req, res) => {
  try {
    const user = await usermodel.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }
    res
      .status(200)
      .json({ status: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};








module.exports = { signup, getAllUsers, getSingleUser, updateUser, deleteUser };