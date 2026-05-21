// const express = require('express');
// const fs = require('fs');
// // ❌ Removed: const users = require('./MOCK_DATA.json');
// //const mongoose = require('mongoose');

// const logreqres = require('./middlewares/index');

// const connectMongoDb = require('./views/connection');
// const userRouter = require("./routes/user");

// const app = express();
// const port = 8000;

// // mongoose
// // .connect('mongodb://localhost:27017/myapp')
// // .then(() => console.log('MongoDB connected'))
// // .catch((err) => console.log('MongoDB connection error:', err));


// //Schema
// // const userSchema = new mongoose.Schema({
// //   first_name: {
// //     type: String,
// //     required: true
// //   },
// //   last_name: {
// //     type: String,
// //     //required: true
// //   },
// //   email: {
// //     type: String,
// //     required: true,
// //     unique: true,
// //   },
// //   gender: {
// //     type: String,
// //    // required: true
// //   },
// //   job_title: {
// //     type: String,
// //     //required: true
// //   },
// // }, { timestamps: true });

// // const User = mongoose.model('user', userSchema);

// // ✅ Read fresh data from file every time
// const getUsers = () => {
//   return JSON.parse(
//     fs.readFileSync('./MOCK_DATA.json', 'utf-8')
//   );
// };

// // ✅ Save users to file
// const saveUsers = (users) => {
//   fs.writeFileSync(
//     './MOCK_DATA.json',
//     JSON.stringify(users, null, 2)
//   );
// };

// //Connection
// connectMongoDb('mongodb://localhost:27017/myapp').then(() => console.log('MongoDB connected'))
// .catch((err) => console.log('MongoDB connection error:', err));

// // Middleware
// app.use(express.urlencoded({ extended: false }));
// app.use(logreqres("logs.txt"));
// app.use(express.json());

// app.use((req, res, next) => {
//   fs.appendFile(
//     'logs.txt',
//     `Request made to ${req.path} ${req.method} 
//      ${req.ip} at ${new Date().toISOString()}\n`,
//     (err) => {
//       next();
//     }
//   );
// });

// // // GET - HTML view
// // app.get('/users', async(req, res) => {
// //   const allDbUsers = await User.find({});
// //   const users = getUsers(); // ✅ Fresh data
// //   const html = `<ul>
// //     ${allDbUsers.map((user) => 
// //       `<li>${user.first_name} - ${user.email}</li>`
// //     ).join('')}
// //   </ul>`;
// //   res.send(html);
// // });

// // // GET - All users
// // app.get('/api/users', async (req, res) => {
// //   const allDbUsers = await User.find({});
// //   const users = getUsers(); // ✅ Fresh data
// //   console.log(req.headers);
// //   res.setHeader("X-MyName", "Kamal Deep Thakur"); // ✅ Custom header
// //   // Always add X in custom headers for the information that it's a custom header
// //   return res.json(allDbUsers);
// // });

// // app
// //   .route('/api/users/:id')

// //   // GET - Single user
// //   .get(async (req, res) => {
// //     // const users = getUsers(); // ✅ Fresh data
// //     // const id = Number(req.params.id);
// //     // const user = users.find((user) => user.id === id);

// //     const user = await User.findById(req.params.id);

// //     if (!user) {
// //       return res.status(404).json({
// //         status: "error",
// //         message: "User not found"
// //       });
// //     }

// //     return res.json(user);
// //   })

// //   // PATCH - Update user
// //   .patch(async (req, res) => {
// //     const users = getUsers(); // ✅ Fresh data from FILE
// //     // const id = Number(req.params.id);
// //     // const body = req.body;

// //     // console.log("Update ID:", id);
// //     // console.log("Update Data:", body);

// //     // const userIndex = users.findIndex(
// //     //   (user) => user.id === id
// //     // );

// //     await User.findByIdAndUpdate(req.params.id, {
// //       last_name: "Updated Last Name"
// //     });
// //     return res.json({
// //       status: "Success",
// //       message: "User updated successfully"
// //     });

// //     if (userIndex === -1) {
// //       return res.json({
// //         status: "error",
// //         message: "User not found"
// //       });
// //     }

// //     // ✅ Update only sent fields
// //     users[userIndex] = {
// //       ...users[userIndex],
// //       ...body
// //     };

// //     // ✅ Save to file instantly
// //     saveUsers(users);

// //     console.log("Updated User:", users[userIndex]);

// //     return res.json({
// //       status: "Success",
// //       message: "User updated successfully",
// //       user: users[userIndex]
// //     });
// //   })

// //   // DELETE - Delete user
// //   .delete(async(req, res) => {
// //     const users = getUsers(); // ✅ Fresh data from FILE
// //     // const id = Number(req.params.id);

// //     // console.log("Delete ID:", id);
    
// //     await User.findByIdAndDelete(req.params.id);

// //      return res.json({
// //       status: "Success",
// //       message: "User deleted successfully"
// //     });
// //     const userIndex = users.findIndex(
// //       (user) => user.id === id
// //     );

// //     console.log("User Index:", userIndex);

// //     if (userIndex === -1) {
// //       return res.json({
// //         status: "error",
// //         message: "User not found"
// //       });
// //     }

// //     // ✅ Remove user
// //     users.splice(userIndex, 1);

// //     // ✅ Save to file instantly
// //     saveUsers(users);

// //     return res.json({
// //       status: "Success",
// //       message: "User deleted successfully"
// //     });
// //   });

// // // POST - Create new user
// // app.post('/api/users', async(req, res) => {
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
// // });

// app.use("/api/users", userRouter);

// app.listen(port, () =>
//   console.log(`Server is running on port ${port}`));

const express = require('express');
const fs = require('fs');

const logreqres = require('./middlewares/index');
const connectMongoDb = require('./views/connection');
const userRouter = require("./routes/user");

const app = express();
const port = 8000;

// MongoDB Connection
connectMongoDb('mongodb://localhost:27017/myapp')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(logreqres("logs.txt"));

// Routes
app.use("/api/users", userRouter);

app.listen(port, () =>
  console.log(`Server is running on port ${port}`));