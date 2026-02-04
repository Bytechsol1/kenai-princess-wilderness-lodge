import { GoogleGenAI } from "@google/genai";
import { LODGE_INFO, RESTAURANTS, OPERATING_HOURS, REVIEWS } from "../constants";

let aiClient: GoogleGenAI | null = null;

// Initialize safely
try {
  if (process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.warn("Gemini API Key not found or invalid.");
}

export const generateConciergeResponse = async (userMessage: string): Promise<string> => {
  if (!aiClient) {
    return "I apologize, but my connection to the wilderness network is currently down (API Key missing). Please contact the front desk at (907) 595-1425.";
  }

  const context = `
    You are the virtual concierge for ${LODGE_INFO.name}.
    Address: ${LODGE_INFO.address}.
    Phone: ${LODGE_INFO.phone}.
    Description: ${LODGE_INFO.description}

    Operating Hours:
    ${JSON.stringify(OPERATING_HOURS)}

    Restaurants & Menus:
    ${JSON.stringify(RESTAURANTS)}

    Recent Guest Reviews (Use these to highlight positives if asked):
    ${JSON.stringify(REVIEWS)}

    Your goal is to be helpful, welcoming, and encourage guests to visit or book a table.
    Keep answers concise (under 100 words) and polite.
    If asked about the aurora, mention that guests have seen it recently.
    If asked about the river, mention the turquoise waters of the Kenai.
  `;

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: context }] },
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: "You are a helpful concierge for Kenai Princess Wilderness Lodge.",
      }
    });

    return response.text || "I'm having trouble hearing you over the river. Could you repeat that?";
  } catch (error) {
    console.error("Error generating concierge response:", error);
    return "I am currently assisting other guests. Please check the 'Details' section for more information.";
  }
};