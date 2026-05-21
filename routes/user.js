// const express = require('express');  // Add this
// const mongoose = require('mongoose');
// const getUserById = require('../controllers/user');
// const handleGetAllUsers = require('../controllers/user').handleGetAllUsers;
// const handleGetUserById = require('../controllers/user').handleGetUserById;
// const handleUpdateUser = require('../controllers/user').handleUpdateUser;
// const handleDeleteUser = require('../controllers/user').handleDeleteUser;
// const handleCreateUser = require('../controllers/user').handleCreateUser;

// const router = express.Router();

// // GET - HTML view
// // router.get('/users', async(req, res) => {
// //   const allDbUsers = await User.find({});
// //   const users = getUsers(); // ✅ Fresh data
// //   const html = `<ul>
// //     ${allDbUsers.map((user) => 
// //       `<li>${user.first_name} - ${user.email}</li>`
// //     ).join('')}
// //   </ul>`;
// //   res.send(html);
// // });

// // GET - All users

// router.route('/').get(handleGetAllUsers).post(handleCreateUser);
//     // async (req, res) => {
// //   const allDbUsers = await User.find({});
// //   const users = getUsers(); // ✅ Fresh data
// //   console.log(req.headers);
// //   res.setHeader("X-MyName", "Kamal Deep Thakur"); // ✅ Custom header
// //   // Always add X in custom headers for the information that it's a custom header
// //   return res.json(allDbUsers);
// // }
  

// router
//   .route('/:id')

//   // GET - Single user
//   .get(
//     // async (req, res) => {
//     // // const users = getUsers(); // ✅ Fresh data
//     // // const id = Number(req.params.id);
//     // // const user = users.find((user) => user.id === id);

//     // const user = await User.findById(req.params.id);

//     // if (!user) {
//     //   return res.status(404).json({
//     //     status: "error",
//     //     message: "User not found"
//     //   });
//     // }

//     // return res.json(user);
//   //}
// handleGetUserById)

//   // PATCH - Update user
//   .patch(handleUpdateUser
//     //async (req, res) => {
//     // const users = getUsers(); // ✅ Fresh data from FILE
//     // // const id = Number(req.params.id);
//     // // const body = req.body;

//     // // console.log("Update ID:", id);
//     // // console.log("Update Data:", body);

//     // // const userIndex = users.findIndex(
//     // //   (user) => user.id === id
//     // // );

//     // await User.findByIdAndUpdate(req.params.id, {
//     //   last_name: "Updated Last Name"
//     // });
//     // return res.json({
//     //   status: "Success",
//     //   message: "User updated successfully"
//     // });

//     // if (userIndex === -1) {
//     //   return res.json({
//     //     status: "error",
//     //     message: "User not found"
//     //   });
//     // }

//     // // ✅ Update only sent fields
//     // users[userIndex] = {
//     //   ...users[userIndex],
//     //   ...body
//     // };

//     // // ✅ Save to file instantly
//     // saveUsers(users);

//     // console.log("Updated User:", users[userIndex]);

//     // return res.json({
//     //   status: "Success",
//     //   message: "User updated successfully",
//     //   user: users[userIndex]
//     // });
//   //}
// )

//   // DELETE - Delete user
//   .delete(handleDeleteUser
//     // async(req, res) => {
//     // const users = getUsers(); // ✅ Fresh data from FILE
//     // // const id = Number(req.params.id);

//     // // console.log("Delete ID:", id);
    
//     // await User.findByIdAndDelete(req.params.id);

//     //  return res.json({
//     //   status: "Success",
//     //   message: "User deleted successfully"
//     // });
//     // const userIndex = users.findIndex(
//     //   (user) => user.id === id
//     // );

//     // console.log("User Index:", userIndex);

//     // if (userIndex === -1) {
//     //   return res.json({
//     //     status: "error",
//     //     message: "User not found"
//     //   });
//     // }

//     // // ✅ Remove user
//     // users.splice(userIndex, 1);

//     // // ✅ Save to file instantly
//     // saveUsers(users);

//     // return res.json({
//     //   status: "Success",
//     //   message: "User deleted successfully"
//     // });
//   //}
// );

// // POST - Create new user
// //router.post('/', handleCreateUser
// //     async(req, res) => {
// //   const users = getUsers(); // ✅ Fresh data from FILE
// //   const body = req.body;

// //   if (!body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title) {
// //     return res.status(400).json({
// //       status: "error",
// //       message: "Missing required fields"
// //     });
// //   } 

// //   const result = await User.create({
// //     first_name: body.first_name,
// //     last_name: body.last_name,
// //     email: body.email,
// //     gender: body.gender,
// //     job_title: body.job_title
// //   });

// //   console.log("MongoDB Result:", result);

// //   return res.status(201).json({
// //     status: "Success",
// //     id: result._id
// //   });

// //   console.log("Body:", body);

// //   // const newUser = {
// //   //   id: users.length + 1,
// //   //   ...body
// //   // };

// //   // users.push(newUser);

// //   // // ✅ Save to file instantly
// //   // saveUsers(users);

// //   // return res.status(201).json({
// //   //   status: "Success",
// //   //   id: newUser.id
// //   // });
// // }
// //);

// module.exports = router;

// ✅ routes/user.js

const express = require('express');
const router = express.Router();

const {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateUser,
  handleUpdateUser,
  handleDeleteUser
} = require('../controllers/user');

router.get('/', handleGetAllUsers);
router.get('/:id', handleGetUserById);
router.post('/', handleCreateUser);
router.patch('/:id', handleUpdateUser);
router.delete('/:id', handleDeleteUser);

module.exports = router;