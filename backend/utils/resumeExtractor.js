import OpenAI from "openai";

let openaiClient;

// ✅ Safe lazy initialization (IMPORTANT)
const getOpenAIClient = () => {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY not found in environment");
    }

    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
};

export const extractResumeData = async (resumeText) => {
  try {
    const openai = getOpenAIClient();

    const prompt = `
Extract the following information from the resume text below and return ONLY valid JSON.

{
  "name": "",
  "email": "",
  "phone": "",
  "skills": [],
  "experience": [
    {
      "title": "",
      "company": "",
      "duration": "",
      "description": ""
    }
  ],
  "education": [
    {
      "degree": "",
      "institution": "",
      "year": ""
    }
  ],
  "projects": [
    {
      "name": "",
      "description": "",
      "technologies": []
    }
  ]
}

Resume text:
${resumeText}
`;

    // ✅ NEW OpenAI API (required)
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    const outputText = response.output_text;

    return JSON.parse(outputText);
  } catch (error) {
    console.error("❌ OpenAI extraction failed:", error.message);
    return extractBasicData(resumeText);
  }
};

// 🔁 Fallback extraction (NO OpenAI)
const extractBasicData = (text) => {
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\d{10}/;

  return {
    name: "",
    email: text.match(emailRegex)?.[0] || "",
    phone: text.match(phoneRegex)?.[0] || "",
    skills: [],
    experience: [],
    education: [],
    projects: [],
  };
};
