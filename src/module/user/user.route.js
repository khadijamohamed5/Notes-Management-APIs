import { Router } from "express";
import { deleteUserController, getUserController, login, signup } from "./user.controller.js";
import { updateNoteController } from "../note/note.controller.js";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { isValid } from "../../middleware/validation.middleware.js"
import { loginSchema, signupSchema } from "../auth/auth.validation.js"

export const userRouter = Router()

userRouter.post("/signup", isValid(signupSchema), signup) 
userRouter.post("/login", isValid(loginSchema), login)
userRouter.patch("/", isAuthenticated, updateNoteController)
userRouter.delete("/delete", isAuthenticated, deleteUserController )
userRouter.get("/get-user", isAuthenticated, getUserController )
