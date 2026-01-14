import OpenAI from "openai";

/* ============================
   SAFE OPENAI INITIALIZATION
============================ */
let openaiClient;

const getOpenAIClient = () => {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY not loaded");
    }

    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
};

/* ============================
   WEIGHTS CONFIG
============================ */
const WEIGHTS = {
  skills: 0.4,
  experience: 0.3,
  education: 0.2,
  projects: 0.1,
};

/* ============================
   MAIN ATS SCORE FUNCTION
============================ */
export const calculateATSScore = async (resumeData, jobDescription) => {
  try {
    const jobKeywords = await extractKeywords(jobDescription);
    const jobSkills = extractSkills(jobDescription);

    const skillsScore = calculateSkillsScore(resumeData.skills || [], jobSkills);
    const experienceScore = calculateExperienceScore(
      resumeData.experience || [],
      jobDescription
    );
    const educationScore = calculateEducationScore(
      resumeData.education || [],
      jobDescription
    );
    const projectsScore = calculateProjectsScore(
      resumeData.projects || [],
      jobDescription
    );

    const atsScore = Math.round(
      skillsScore * WEIGHTS.skills +
        experienceScore * WEIGHTS.experience +
        educationScore * WEIGHTS.education +
        projectsScore * WEIGHTS.projects
    );

    const missingSkills = findMissingSkills(
      resumeData.skills || [],
      jobSkills
    );

    const suggestions = await generateSuggestions(
      resumeData,
      jobDescription,
      atsScore,
      missingSkills
    );

    const keywordMatch = calculateKeywordMatch(resumeData, jobKeywords);

    return {
      atsScore,
      missingSkills,
      suggestions,
      keywordMatch,
      breakdown: {
        skills: skillsScore,
        experience: experienceScore,
        education: educationScore,
        projects: projectsScore,
      },
    };
  } catch (error) {
    console.error("❌ ATS calculation failed:", error.message);
    throw error;
  }
};

/* ============================
   OPENAI KEYWORD EXTRACTION
============================ */
export const extractKeywords = async (jobDescription) => {
  try {
    const openai = getOpenAIClient();

    const prompt = `
Extract important technical and soft-skill keywords from the job description.
Return ONLY a JSON array.

Job Description:
${jobDescription}
`;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    return JSON.parse(response.output_text);
  } catch (error) {
    // 🔁 fallback
    const fallback = [
      "javascript",
      "react",
      "node",
      "python",
      "java",
      "sql",
      "api",
      "git",
      "docker",
      "aws",
    ];
    return fallback.filter((k) =>
      jobDescription.toLowerCase().includes(k)
    );
  }
};

/* ============================
   SKILL EXTRACTION (LOCAL)
============================ */
export const extractSkills = (jobDescription) => {
  const skills = [
    "javascript",
    "typescript",
    "react",
    "vue",
    "angular",
    "node",
    "express",
    "python",
    "django",
    "flask",
    "java",
    "spring",
    "c++",
    "c#",
    "php",
    "sql",
    "mongodb",
    "postgresql",
    "mysql",
    "aws",
    "docker",
    "kubernetes",
    "git",
    "ci/cd",
  ];

  const text = jobDescription.toLowerCase();
  return skills.filter((s) => text.includes(s));
};

/* ============================
   SCORE CALCULATIONS
============================ */
const calculateSkillsScore = (resumeSkills, jobSkills) => {
  if (!jobSkills.length) return 100;

  const matched = jobSkills.filter((skill) =>
    resumeSkills.some((rs) =>
      rs.toLowerCase().includes(skill.toLowerCase())
    )
  );

  return Math.round((matched.length / jobSkills.length) * 100);
};

const calculateExperienceScore = (experience, jobDescription) => {
  if (!experience.length) return 0;

  const keywords = extractKeywordsFromText(jobDescription);
  let score = 0;

  experience.forEach((exp) => {
    const text = `${exp.title} ${exp.description}`.toLowerCase();
    const matched = keywords.filter((k) => text.includes(k));
    score += (matched.length / keywords.length) * 100;
  });

  return Math.min(100, Math.round(score / experience.length));
};

const calculateEducationScore = (education, jobDescription) => {
  if (!education.length) return 0;

  const eduKeywords = ["bachelor", "master", "degree", "diploma"];
  const jobLower = jobDescription.toLowerCase();

  return eduKeywords.some((k) => jobLower.includes(k)) ? 100 : 50;
};

const calculateProjectsScore = (projects, jobDescription) => {
  if (!projects.length) return 0;

  const keywords = extractKeywordsFromText(jobDescription);
  let score = 0;

  projects.forEach((p) => {
    const text = `${p.name} ${p.description}`.toLowerCase();
    const matched = keywords.filter((k) => text.includes(k));
    score += (matched.length / keywords.length) * 100;
  });

  return Math.min(100, Math.round(score / projects.length));
};

/* ============================
   HELPERS
============================ */
const findMissingSkills = (resumeSkills, jobSkills) =>
  jobSkills.filter(
    (skill) =>
      !resumeSkills.some((rs) =>
        rs.toLowerCase().includes(skill.toLowerCase())
      )
  );

const calculateKeywordMatch = (resumeData, jobKeywords) => {
  if (!jobKeywords.length) return 0;

  const resumeText = `
    ${resumeData.skills?.join(" ")}
    ${resumeData.experience?.map((e) => e.description).join(" ")}
    ${resumeData.projects?.map((p) => p.description).join(" ")}
  `.toLowerCase();

  const matched = jobKeywords.filter((k) =>
    resumeText.includes(k.toLowerCase())
  );

  return Math.round((matched.length / jobKeywords.length) * 100);
};

const extractKeywordsFromText = (text) => {
  const words = text.toLowerCase().match(/\b\w{4,}\b/g) || [];
  const freq = {};
  words.forEach((w) => (freq[w] = (freq[w] || 0) + 1));
  return Object.keys(freq)
    .sort((a, b) => freq[b] - freq[a])
    .slice(0, 20);
};

const generateSuggestions = async (
  resumeData,
  jobDescription,
  atsScore,
  missingSkills
) => {
  const suggestions = [];

  if (missingSkills.length)
    suggestions.push(
      `Add missing skills: ${missingSkills.slice(0, 5).join(", ")}`
    );

  if (atsScore < 70)
    suggestions.push(
      "Increase keyword alignment with job description"
    );

  return suggestions;
};
