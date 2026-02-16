import mongoose from "mongoose";

const instituteKnowledgeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
  },
  embedding: {
    type: [Number],
  },
}, { timestamps: true });

export default mongoose.model(
  "InstituteKnowledge",
  instituteKnowledgeSchema
);
