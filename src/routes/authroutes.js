 let express = require('express');
let {deleteUser, getAllUsers, getUserById, updateUser, createUser} = require('../controllers/authcontroller.js');
const { getDiffieHellman } = require('node:crypto');

let  authroutes = express.Router();

authroutes.get('/users', getAllUsers);
authroutes.put('/users/:id', updateUser);
authroutes.delete('/users/:id', deleteUser);


module.exports = authroutes;

