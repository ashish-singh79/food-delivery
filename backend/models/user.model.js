
import Joi from "joi";

const { required, string } = Joi;
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
       fullName:{
            type:String,
            required: true
    },
     email: {
            type:String,
            required:true,
            unique: true
        },
     password:{
        type: String
      },
     mobile_no:{
        type: String,
        required: false
      },
      role: {
        type: String,
        enum: ["user", "owner", "deliveryBoy"],
        required: true
      }
},{timestamps:true})

const User = mongoose.model("User",userSchema);
export default User;