import joi from "joi"
import { generalFields } from "../../middleware/validation.middleware.js";

export const signupSchema = joi.object({
    userName : generalFields.userName,
    email : generalFields.email,
    phone : generalFields.phoneNumber,
    age : generalFields.age,
    password : generalFields.password,
    rePassword : generalFields.rePassword
}).or("email", "phoneNumber").required();


export const loginSchema = joi.object({
    email : generalFields.email,
    password : generalFields.password
}).required()