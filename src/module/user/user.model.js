import { model, Schema } from "mongoose";

const UserSchema = new Schema({
    userName : { type : String, required : true },
    email : { type : String, required : true, unique : true },
    phone : { type : String, required : true},
    password : { type : String, required : true },
    age : { type : Number, required : true}
})

export const User = model("User", UserSchema)