const mongoose = require("mongoose");
const usersModel = require("./models/users");

mongoose.connect("mongodb://localhost:27017/testDb");

//////////////////////////////////////insert/////////////////////////////////////////////

// insert user
let mainUser = new usersModel({
  firstName: "mohammad",
  lastName: "amin pour",
})

mainUser.save().then(()=>{
    console.log("✅ | new user added")
})


//////////////////////////////////////select all/////////////////////////////////////////////

// all user
usersModel.find({}).then((allUser)=>{
  console.log(allUser)
})

//////////////////////////////////////select/////////////////////////////////////////////

//select user
usersModel.find({firstName:"ali"}).then((mainUser)=>{
  console.log(mainUser)
})

//or

usersModel.findById("68a0aaf427174964b8d58cad").then((mainUser)=>{
  console.log(mainUser)
})

//////////////////////////////////////delete/////////////////////////////////////////////

// delete user
usersModel.findOneAndDelete({firstName:"mohammad"}).then((mainUser)=>{
  console.log(mainUser)
})

//or

usersModel.findByIdAndDelete("68a0ab586780f45ea0e8d33f").then((mainUser)=>{
  console.log(mainUser)
})


//////////////////////////////////////update/////////////////////////////////////////////

// update User
usersModel.findByIdAndUpdate("68a0ab586780f45ea0e8d33f", { firstName: "mmd", lastName: "amiri", }).then((mainUser) => {
    console.log(mainUser);
});