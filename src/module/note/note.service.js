import { noteRepository } from "./note.repo.js"

export const createNote = async (noteData)=>{
    return await noteRepository.create(noteData)
}

export const getNoteAndCheckOwner = async (noteId, userId)=>{
    const note = await noteRepository.getOne({ _id : noteId})

    if (!note) {
        return { status: "NOT_FOUND" };
    } 
    
    if(note.userId.toString() !== userId.toString()) {
        return { status : "NOT OWNER"}
    }
    return { note }
}

export const updateNoteById = async (noteId, data)=>{
    const noteUpdated = await noteRepository.update({ _id : noteId}, data)
    return noteUpdated; 
}

export const replaceNoteById = async (noteId, data)=>{
    const replacedNote = await noteRepository.replace(
        { _id : noteId},
        data
    )
    return replacedNote
}

export const updateAllNotesTitle = async (userId, title) => {
    const result = await noteRepository.updateMany(
        { userId },
        { title }
    );
    return result;
};

export const deleteNote = async (noteId)=>{
    const deletedNote = await noteRepository.deleteOneAndReturn({ _id : noteId})
    return deletedNote
}


export const getPaginatedNotes = async (userId, page = 1, limit = 3) => {
    const skip = (page - 1) * limit;

    const notes = await noteRepository.find(
        { userId },
        {
            sort: { createdAt: -1 },
            skip,
            limit
        }
    );

    return notes;
};

export const getNoteByContent = async (userId, content) => {
    const note = await noteRepository.getOne({ userId, content });

    if (!note) {
        return { status: "NOT_FOUND" };
    }

    return { note };
};


export const getNotesWithUserInfo = async (userId) => {
    const notes = await noteRepository.model
        .find({ userId })
        .select("title userId createdAt")
        .populate("userId", "email"); 
    return notes;
};

export const getNotesAggregate = async (userId, title) => {
    const pipeline = [
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },        {
            $lookup: {
                from: "users", 
                localField: "userId",
                foreignField: "_id",
                as: "user"
            }
        },
        { $unwind: "$user" },
        { $match: { title: { $regex: title, $options: "i" } } },
        {
            $project: {
                title: 1,
                content: 1,
                createdAt: 1,
                "user.name": 1,
                "user.email": 1
            }
        }
    ];
    return await noteRepository.aggregate(pipeline);
};

export const deleteAllNotesForUser = async (userId) => {
    return await noteRepository.model.deleteMany({ userId });
};