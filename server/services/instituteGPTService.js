import InstituteKnowledge from "../models/InstituteKnowledge.js";
import { generateEmbedding } from "./embeddingService.js";
import { cosineSimilarity } from "../utils/cosineSimilarity.js";
import openai from "../config/openai.js";

export const instituteGPTService = async (question) => {

  // 1️⃣ Generate embedding of question
  const questionEmbedding = await generateEmbedding(question);

  // 2️⃣ Fetch stored docs
  const docs = await InstituteKnowledge.find();

  // 3️⃣ Compute similarity
  const scoredDocs = docs.map(doc => ({
    content: doc.content,
    score: cosineSimilarity(questionEmbedding, doc.embedding),
  }));

  // 4️⃣ Sort and take top 3
  const topContext = scoredDocs
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(doc => doc.content)
    .join("\n\n");

  // 5️⃣ Send to GPT
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are the official AI assistant of IIIT Allahabad.
Answer ONLY using the provided context.
If answer is not found in context, say:
"I don't have enough information."
        `,
      },
      {
        role: "user",
        content: `
Context:
${topContext}

Question:
${question}
        `,
      },
    ],
    temperature: 0.2,
  });

  return completion.choices[0].message.content;
};
