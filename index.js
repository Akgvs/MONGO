const mongoose = require('mongoose');

main()
    .then((res)=>{
        console.log("done");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');  //returns promise
}

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number
});

const User=mongoose.model("User",userSchema);

// const user1=new User({
//     name:"Adam",
//     email:"adam@gmail.com",
//     age:48
// });

// user1.save();  //.save() is also a async function so it also returns a promise

// User.findByIdAndUpdate("69c2cc52f925e25c5a15ec13",{age:60},{new:true}).then((res)=>
// {
//     console.log(res);
// });

// User.findByIdAndDelete("69c2cc52f925e25c5a15ec13").then((res)=>{
//     console.log(res);
// });

// User.findByIdAndDelete("69c2cbcd880d77165fd2b330").then((res)=>{
//     console.log(res);
// });

User.find().then((res)=>{
    console.log(res);
});