import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  userId: Number,
  id: Number,
  title: String,
  completed: Boolean,
});

export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
