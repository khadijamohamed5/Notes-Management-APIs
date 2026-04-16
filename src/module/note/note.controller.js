import { UnAuthorizedException } from "../../common/index.js";
import { createNote, deleteAllNotesForUser, deleteNote, getNoteAndCheckOwner, getNoteByContent, getNotesAggregate, getNotesWithUserInfo, getPaginatedNotes, replaceNoteById, updateAllNotesTitle, updateNoteById } from "./note.service.js";

export const createNoteController = async (req, res, next)=>{
    const { user } = req;

    req.body.userId = user._id;
    const note = await createNote(req.body)
    note.__v = undefined

    return res.status(200).json({
        message : "note created successfully",
        success : true,
        data : { note }
    })
}

export const updateNoteController = async (req, res, next)=>{
    const { user } = req;
    const { noteId } = req.params;
    
    const checkResult = await getNoteAndCheckOwner(noteId, user._id)

    if(checkResult.status == "NOT OWNER"){
        throw new UnAuthorizedException("you are not the owner of this note")
    }

    const updatedNote = await updateNoteById(noteId, req.body);

    return res.status(200).json({
        message : "note updated successfully",
        success : true,
        data : { updatedNote }
    })
}


export const  replaceNoteController = async(req, res, next) =>{
    const { user } = req;
    const { noteId } = req.params;

    const userResult = await getNoteAndCheckOwner(noteId, user._id)
    if(userResult.status == "NOT OWNER"){
        throw new UnAuthorizedException("you are not the owner of this note")
    }
    
    const replacedNote = await replaceNoteById(noteId, req.body)

    return res.status(200).json({
        message: "note replaced successfully",
        success: true,
        data: { replacedNote }
    });
}

export const updateAllNotesController = async (req, res, next)=>{
    const { user } = req;
    const { title } = req.body;

    const result = await updateAllNotesTitle(user._id, title)
    return res.status(200).json({
        message: "all notes updated successfully",
        success: true,
        data: { result }
    });
}


export const deleteNoteController = async ( req, res, next)=>{
    const { user } = req;
    const { noteId } = req.params;

    const checkOwner = await getNoteAndCheckOwner(noteId, user._id)
    if(checkOwner.status == "NOT OWNER"){
        throw new UnAuthorizedException("you are not the owner of this note")
    }

    const result = await deleteNote(noteId, user._id);
    return res.status(200).json({
        message: "Note deleted successfully",
        success: true,
    });
}

export const getPaginatedNotesController = async (req, res, next) => {
    const { user } = req;
    let { page, limit } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 3;

    const notes = await getPaginatedNotes(user._id, page, limit);

    return res.status(200).json({
        message: "notes fetched successfully",
        success: true,
        data: {
            page,
            limit,
            notes
        }
    });
};


export const getNoteByIdController = async (req, res, next)=>{
    const { user } = req;
    const { id } = req.params;

    const result = await getNoteAndCheckOwner(id, user._id);

    if (result.status === "NOT_FOUND") {
        return res.status(404).json({
            message: "note not found",
            success: false
        });
    }

    if (result.status === "NOT_OWNER") {
        return res.status(403).json({
            message: "you are not the owner of this note",
            success: false
        });
    }

    return res.status(200).json({
        message: "note fetched successfully",
        success: true,
        data: { result }
    });
}


export const getNoteByContentController = async (req, res, next) => {
    const { user } = req;
    const { content } = req.query;

    const result = await getNoteByContent(user._id, content);

    if (result.status === "NOT_FOUND") {
        return res.status(404).json({
            message: "note not found",
            success: false
        });
    }

    return res.status(200).json({
        message: "note fetched successfully",
        success: true,
        data: { note: result.note }
    });
};


export const getNotesWithUserController = async (req, res, next) => {
    const { user } = req;

    const notes = await getNotesWithUserInfo(user._id);

    return res.status(200).json({
        message: "notes with user info fetched successfully",
        success: true,
        data: { notes }
    });
};

export const getNotesAggregateController = async (req, res, next) => {
    const { user } = req;
    const { title } = req.query;

    const notes = await getNotesAggregate(user._id, title || "");

    return res.status(200).json({
        message: "aggregated notes fetched successfully",
        success: true,
        data: { notes }
    });
};

export const deleteAllNotesController = async (req, res, next) => {
    const { user } = req;

    const result = await deleteAllNotesForUser(user._id);

    return res.status(200).json({
        message: "all notes deleted successfully",
        success: true,
        data: { deletedCount: result.deletedCount }
    });
};
