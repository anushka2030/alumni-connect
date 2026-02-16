const express = require("express");
const router = express.Router();
const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an AI assistant for IIITA Alumni Connect."
        },
        {
          role: "user",
          content: question
        }
      ],
      temperature: 0.3
    });

    res.json({
      success: true,
      answer: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "GPT failed"
    });
  }
});

module.exports = router;
