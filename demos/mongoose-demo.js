const mongoose = require("mongoose",);

//CONNECT TO MONGODB

mongoose.connect("mongodb://127.0.0.1:27017/mydb")
   .then(() => console.log("Mongodb Connected!"))
   .catch(err => console.log(err));


//CREATE SCHEMA

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});


// CREATE MODEL

const Student = mongoose.model("Student", studentSchema);


//INSERT DOCUMENT

async function createStudent(){
    const s = new Student({
        name: "Harshini",
        age: 21,
        course:"Java Full Stack"

    });
    const result = await s.save();
    console.log("Inserted:", result);
}
createStudent();