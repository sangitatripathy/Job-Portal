import mongoose from "mongoose";
import dns from "node:dns/promises";

dns.setServers([
  "1.1.1.1", 
  "8.8.8.8"  
]);

const connectToDB = async() =>{
  mongoose.connect(process.env.MONGODB_URI)
  .then(()=>console.log("Database connection successfull"))
  .catch(err => console.log(err));
}

export default connectToDB;