import { DBRepository } from "../../DB/db.repository.js";
import { Note } from "./note.model.js"

class NoteRepository extends DBRepository {
    constructor() { 
        super(Note) 
    } 
} 

export const noteRepository = new NoteRepository()