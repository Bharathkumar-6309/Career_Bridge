import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  content: { type: String, required: true }, // can also be a file URL
}, { timestamps: true });

const Note = mongoose.model('Note', noteSchema);
export default Note;
