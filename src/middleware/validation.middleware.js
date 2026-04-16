import { BadRequestException, SYS_GENDER, SYS_ROLE } from "../common/index.js"
import joi from "joi"

export const isValid = (schemaName) =>{
    return (req, res, next)=> {
        const validationResult = schemaName.validate(req.body, {abortEarly :false})

        if(validationResult.error){
            let errorMessages = validationResult.error.details.map((err) =>{ 
                return { message : err.message, path : err.path[0]}
            })
            throw new BadRequestException("validation failed", errorMessages)
        }
        next()
    }
}

export const generalFields = {
    userName : 
        joi.string()
        .min(2)
        .max(20)
        .trim()
        .messages({
            "string.min" : "userName must be at least 2 chars",
            "string.base" : "userName must of type string", 
            "any.required" : "signup data is required" })
        .required(),
    email : 
        joi
        .string()
        .pattern(/^\w{1,100}@(gmail|yahoo|icloud){1}(.com|.edu|.eg|.net|.su){1,3}$/) 
            .messages({
                "string.pattern.base" : "invalid email"
            }),
    phoneNumber : 
        joi.string().pattern(/^(00201|01|\+201)[0125]{1}[0-9]{8}$/) 
        .messages({
            "string.pattern.base" : "phoneNumber must be a valid egypt number", 
        }),
    gender : 
        joi.number()
        .valid(...Object.values(SYS_GENDER))
        .default(0),
    age:
        joi.number()
        .integer()
        .min(16)
        .max(80)
        .messages({
            "number.base": "age must be a number",
            "number.integer": "age must be an integer",
            "number.min": "age must be at least 16",
            "number.max": "age must be less than or equal 80",
            "any.required": "age is required"
        })
        .required(),
    password : 
        joi.string()
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
        .messages({
            "string.pattern.base" : "password must be a strong which must contain uppercase, lowercase, numbers and at least 8 chars",
        })
        .required(),
    rePassword : 
        joi.string()
        .valid(joi.ref("password"))
        .messages({
            "any.only" : "rePassword must be match password"
        })
}