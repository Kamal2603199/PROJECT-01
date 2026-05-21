// const User = require('../models/User'); // Import the User model

// async function handleGetAllUsers(req, res) {
//     const allDbUsers = await User.find(); // Fetch all users from MongoDB
//     return res.json(allDbUsers);
// }

// async function handleGetUserById(req, res) {
//     // const users = getUsers(); // ✅ Fresh data
//     // const id = Number(req.params.id);
//     // const user = users.find((user) => user.id === id);

//     const user = await User.findById(req.params.id);

//     if (!user) {
//       return res.status(404).json({
//         status: "error",
//         message: "User not found"
//       });
//     }

//     return res.json(user);
// }

// async function handleUpdateUser(req, res) {
//     // const users = getUsers(); // ✅ Fresh data from FILE
//     // const id = Number(req.params.id);
//     // const body = req.body;

//     // console.log("Update ID:", id);
//     // console.log("Update Data:", body);

//     // const userIndex = users.findIndex(
//     //   (user) => user.id === id
//     // );

//     await User.findByIdAndUpdate(req.params.id, {
//       last_name: "Updated Last Name"
//     });
//     return res.json({
//       status: "Success",
//       message: "User updated successfully"
//     });

//     if (userIndex === -1) {
//       return res.json({
//         status: "error",
//         message: "User not found"
//       });
//     }

//     // ✅ Update only sent fields
//     users[userIndex] = {
//       ...users[userIndex],
//       ...body
//     };

//     // ✅ Save to file instantly
//    // saveUsers(users);

//     console.log("Updated User:", users[userIndex]);

//     return res.json({
//       status: "Success",
//       message: "User updated successfully",
//       user: users[userIndex]
//     });
//   }

// async function handleDeleteUser(req, res) {
//     //const users = getUsers(); // ✅ Fresh data from FILE
//     // const id = Number(req.params.id);

//     // console.log("Delete ID:", id);
    
//     await User.findByIdAndDelete(req.params.id);

//      return res.json({
//       status: "Success",
//       message: "User deleted successfully"
//     });
//     const userIndex = users.findIndex(
//       (user) => user.id === id
//     );

//     console.log("User Index:", userIndex);

//     if (userIndex === -1) {
//       return res.json({
//         status: "error",
//         message: "User not found"
//       });
//     }

//     // ✅ Remove user
//     users.splice(userIndex, 1);

//     // ✅ Save to file instantly
//     //saveUsers(users);

//     return res.json({
//       status: "Success",
//       message: "User deleted successfully"
//     });
//  }

// async function handleCreateUser(req, res) {
//     // const users = getUsers(); // ✅ Fresh data from FILE
//   const body = req.body;

//   if (!body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title) {
//     return res.status(400).json({
//       status: "error",
//       message: "Missing required fields"
//     });
//   } 

//   const result = await User.create({
//     first_name: body.first_name,
//     last_name: body.last_name,
//     email: body.email,
//     gender: body.gender,
//     job_title: body.job_title
//   });

//   console.log("MongoDB Result:", result);

//   return res.status(201).json({
//     status: "Success",
//     id: result._id
//   });

//   console.log("Body:", body);

//   // const newUser = {
//   //   id: users.length + 1,
//   //   ...body
//   // };

//   // users.push(newUser);

//   // // ✅ Save to file instantly
//   // saveUsers(users);

//   // return res.status(201).json({
//   //   status: "Success",
//   //   id: newUser.id
//   // });
// }


// module.exports = {
//     handleGetAllUsers,
//     handleGetUserById,
//     handleUpdateUser,
//     handleDeleteUser,
//     handleCreateUser
// };

const User = require('../models/user');

// GET All Users
async function handleGetAllUsers(req, res) {
  try {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
}

// GET Single User
async function handleGetUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found"
      });
    }

    return res.json(user);
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
}

// POST Create User
async function handleCreateUser(req, res) {
  try {
    const body = req.body;

    if (
      !body.first_name ||
      !body.last_name ||
      !body.email ||
      !body.gender ||
      !body.job_title
    ) {
      return res.status(400).json({
        status: "error",
        message: "Missing required fields"
      });
    }

    const result = await User.create({
      first_name: body.first_name,
      last_name: body.last_name,
      email: body.email,
      gender: body.gender,
      job_title: body.job_title
    });

    console.log("MongoDB Result:", result);

    return res.status(201).json({
      status: "Success",
      id: result._id,
      user: result
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
}

// PATCH Update User
async function handleUpdateUser(req, res) {
  try {
    const body = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { ...body },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: "error",
        message: "User not found"
      });
    }

    return res.json({
      status: "Success",
      message: "User updated successfully",
      user: updatedUser
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
}

// DELETE User
async function handleDeleteUser(req, res) {
  try {
    const deletedUser = await User.findByIdAndDelete(
      req.params.id
    );

    if (!deletedUser) {
      return res.status(404).json({
        status: "error",
        message: "User not found"
      });
    }

    return res.json({
      status: "Success",
      message: "User deleted successfully",
      user: deletedUser
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err.message
    });
  }
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUser,
  handleDeleteUser,
  handleCreateUser
};