import mongoose from "mongoose" 

const notificationSchema = mongoose.Schema({
    receiver:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type:{
        type: String,
        enum: ["like","comment","connectionAccepted"]
    },
    sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    relatedPost:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post"
    }
},{timeStamps: true})

const Notification = mongoose.model("Notification",notificationSchema)

export default Notification