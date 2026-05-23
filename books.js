const mongoose = require('mongoose');

main()
    .then((res)=>{
        console.log("done");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');  //returns promise
}

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:20
    },
    author:{
        type:String
    },
    price:{
        type:Number,
        min:1
    },
    discount:{
        type:Number,
        default:0
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"]   //here if there is any other category than given in enum then we get an error
    },
    genre:[String]  //here we can write an array for genre field
});

const Book=mongoose.model("Book",bookSchema);

// Book.findByIdAndUpdate("69c56e7f1796b49f1090c9a3",{price:-500}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });                            If run this then the price will be set instead use below code to maintain validation for schema

Book.findByIdAndUpdate("69c56e7f1796b49f1090c9a3",{price:-500},{runValidators:true}).then((res)=>{
    console.log(res);
}).catch((err)=>{               //this block will validate as it has runValidators and throw error if price value is not according to schema constraints
    console.log(err);
});       

// let book1=new Book({
//     title:"Marvel Comics v2",
//     price:600,
//     category:"fiction",  // let say here i write comic in place of fiction then we get error bcoz comic is not there in enum only those values present in enum will be valid for category
//     genre:["comics","superheroes","fiction"]
// });

// book1.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// Book.find().then((res)=>{
//     console.log(res);
// });