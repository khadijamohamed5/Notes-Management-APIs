import mongoose, { model, Schema } from "mongoose";

const noteSchema = new Schema({
    title : { type : String, required : true, 
        validate : { validator : function(value){ return value !== value.toUpperCase(); },message : "Title must not be all uppercase"}
        },

    content : { type : String, required : true },
    userId : { type : mongoose.Schema.Types.ObjectId, ref : "User", required : true}
},{
    timestamps : true
})

export const Note = model("Note", noteSchema)