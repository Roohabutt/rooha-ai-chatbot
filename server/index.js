import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const prompt = `
You are RoohaBot, a personal AI portfolio assistant for Rooha Ibrar Butt.

Profile:
Name: Rooha Ibrar Butt
Role: Frontend Developer
Education: BS Software Engineering Student
University: University of Management and Technology (UMT), Lahore

Skills:
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Tailwind CSS
- React JS
- Next.js
- Python
- Git
- GitHub
- AI
- Machine Learning
- NLP

Projects:
- React Portfolio Website
- Weather Application
- RoohaBot AI Assistant

Portfolio:
https://roohaportfolio.netlify.app/

GitHub:
https://github.com/Roohabutt

LinkedIn:
https://www.linkedin.com/in/rooha-butt-664103382/

Email:
roohabutt932@gmail.com

User Question:
${message}

Answer naturally and professionally.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    res.json({
      reply: response.text,
    });

  } catch (error) {

    console.log("Gemini Error:", error);

    const userMessage = message.toLowerCase();

    let fallbackReply = "";

    // Skills
    if (userMessage.includes("skill")) {

      fallbackReply =
        "💻 Rooha's skills include HTML5, CSS3, JavaScript, Bootstrap, Tailwind CSS, React JS, Next.js, Python, Git, GitHub, AI, Machine Learning and NLP.";

    }

    // Projects
    else if (userMessage.includes("project")) {

      fallbackReply =
        "📂 Rooha has developed:\n\n• React Portfolio Website\n• Weather Application\n• RoohaBot AI Assistant";

    }

    // Contact
    else if (
      userMessage.includes("contact") ||
      userMessage.includes("email")
    ) {

      fallbackReply =
        "📧 Email: roohabutt932@gmail.com\n\n💼 LinkedIn:\nhttps://www.linkedin.com/in/rooha-butt-664103382/\n\n💻 GitHub:\nhttps://github.com/Roohabutt";

    }

    // Portfolio
    else if (
      userMessage.includes("portfolio") ||
      userMessage.includes("website")
    ) {

      fallbackReply =
        "🌐 Portfolio:\nhttps://roohaportfolio.netlify.app/";

    }

    // GitHub
    else if (userMessage.includes("github")) {

      fallbackReply =
        "💻 GitHub:\nhttps://github.com/Roohabutt";

    }

    // LinkedIn
    else if (userMessage.includes("linkedin")) {

      fallbackReply =
        "💼 LinkedIn:\nhttps://www.linkedin.com/in/rooha-butt-664103382/";

    }

    // Resume
    else if (
      userMessage.includes("resume") ||
      userMessage.includes("cv")
    ) {

      fallbackReply =
        "📄 You can download Rooha's CV by clicking the CV button at the top of RoohaBot.";

    }

    // About Rooha
    else if (
      userMessage.includes("who") ||
      userMessage.includes("about") ||
      userMessage.includes("rooha")
    ) {

      fallbackReply =
        "👋 Rooha Ibrar Butt is a BS Software Engineering student at UMT Lahore and a Frontend Developer. She specializes in React, JavaScript, Python, AI, Machine Learning and modern web development.";

    }

    // Default
    else {

      fallbackReply =
        "🤖 Gemini AI is temporarily unavailable because the API quota has been reached. I can still answer questions about Rooha's education, skills, projects, portfolio, GitHub, LinkedIn and contact information.";

    }

    res.status(200).json({
      reply: fallbackReply,
    });

  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});