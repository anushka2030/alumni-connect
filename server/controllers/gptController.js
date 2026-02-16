import { instituteGPTService } from "../services/instituteGPTService.js";

export const askInstituteGPT = async (req, res) => {
  try {
    const { question } = req.body;

    const answer = await instituteGPTService(question);

    res.json({
      success: true,
      answer,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
