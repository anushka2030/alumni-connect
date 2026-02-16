import InstituteKnowledge from "../models/InstituteKnowledge.js";
import { generateEmbedding } from "../services/embeddingService.js";

export const addKnowledge = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    const embedding = await generateEmbedding(content);

    const doc = await InstituteKnowledge.create({
      title,
      content,
      category,
      embedding,
    });

    res.status(201).json({
      success: true,
      doc,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
