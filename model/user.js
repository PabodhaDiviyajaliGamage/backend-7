import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        mail: {
            type : String,
            required: true,
            unique: true
        },
        firstname: {
            type: String,
            require: true
        },
        lastname: {
            type : String,
            required: true
        },
        password: {
            type : String,
            required: true
        },
        role:{
            type : String,
            required: true,
            default: "uder"
        },
        isBlock:{
             type : Boolean,
            required: false
        },
        image:{
            type : String,
            default: "https://www.gravatar.com/avatar/"
        }
    }
)

const User = mongoose.model("user", userSchema)
export default User