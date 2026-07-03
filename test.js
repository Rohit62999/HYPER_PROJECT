import mongoose from "mongoose";

const uri =
  "mongodb+srv://Rohit12:Rohit123456@cluster0.bjgvcff.mongodb.net/videotube?retryWrites=true&w=majority";

try {
  const conn = await mongoose.connect(uri);
  console.log("✅ Connected:", conn.connection.host);
} catch (err) {
  console.error(err);
}