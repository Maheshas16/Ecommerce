import mongoose from "mongoose"

const connectDb = async() => {
  try{
  await mongoose.connect('mongodb://127.0.0.1/ecomDb')
  console.log("DB connected successfully")
  }

  catch(error){
     console.log("DB connection failed",error)
  }
}

export default connectDb