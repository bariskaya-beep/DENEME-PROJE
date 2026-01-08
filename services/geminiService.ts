
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const analyzeDeal = async (deal: any, contact: any) => {
  const prompt = `
    Analyze this sales deal and provide a brief strategic summary (max 3 sentences).
    Deal: ${deal.title}, Value: $${deal.value}, Stage: ${deal.stage}.
    Contact: ${contact.name}, Role: ${contact.role} at ${contact.company}.
    Provide a "Likelihood to Close" rating (Low, Medium, High) and one "Next Best Action".
    Return the response in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};

export const generateFollowUpEmail = async (contact: any, deal?: any) => {
  const prompt = `
    Write a professional and personalized follow-up email to ${contact.name} (${contact.role} at ${contact.company}).
    ${deal ? `The email should mention our progress on the "${deal.title}" deal.` : ''}
    The tone should be warm, concise, and helpful. 
    Focus on scheduling a 15-minute sync next week.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Email Error:", error);
    return "Error generating email. Please try again.";
  }
};
