import mongoose from "mongoose";

const connectToDB = async() =>{
  mongoose.connect(process.env.MONGODB_URI)
  .then(()=>console.log("Database connection successfull"))
  .catch(err => console.log(err));
}

export default connectToDB;