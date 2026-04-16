import { DBRepository } from "../../DB/db.repository.js";
import { User } from "./user.model.js"


class UserRepository extends DBRepository {
    constructor() { // constructor el user
        super(User) // note >> DBRepository constructor  >> is >> (super())
    } 
} 

export const userRepository = new UserRepository();
