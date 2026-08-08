import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    pinned: { type: Boolean, default: false },
    archived: { type: Boolean, default: false },
    trash: { type: Boolean, default: false },
    reminder: { type: Date, default: null },
}, { timestamps: true });

noteSchema.index({ title: 'text', content: 'text' });

export default mongoose.model("Note", noteSchema);