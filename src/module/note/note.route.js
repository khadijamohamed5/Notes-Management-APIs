import { Router } from "express";
import { isAuthenticated } from "../../middleware/authentication.middleware.js";
import { createNoteController, deleteAllNotesController, deleteNoteController, getNoteByContentController, getNoteByIdController, getNotesAggregateController, getNotesWithUserController, getPaginatedNotesController, replaceNoteController, updateNoteController } from "./note.controller.js";

export const noteRouter = Router()

noteRouter.post("/", isAuthenticated, createNoteController);
noteRouter.patch("/:noteId", isAuthenticated, updateNoteController);
noteRouter.put("/replace/:noteId", isAuthenticated, replaceNoteController);
noteRouter.patch("/all", isAuthenticated, updateNoteController );
noteRouter.delete("/:noteId", isAuthenticated, deleteNoteController );
noteRouter.get("/paginate-sort", isAuthenticated, getPaginatedNotesController );
noteRouter.get("/note-by-content", isAuthenticated, getNoteByContentController);
noteRouter.get("/note-with-user", isAuthenticated, getNotesWithUserController);
noteRouter.get("/aggregate", isAuthenticated, getNotesAggregateController);
noteRouter.delete("/delete", isAuthenticated, deleteAllNotesController);
noteRouter.get("/:id", isAuthenticated, getNoteByIdController);
