import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthDiagnosis = async (metrics: any) => {
  try {
    const prompt = `
      Analyze the following health metrics for a patient and provide a brief, professional medical summary and potential diagnosis or recommendation. 
      Keep it under 50 words. Use a reassuring but clinical tone.
      
      Metrics:
      - Blood Pressure: ${metrics.bp}
      - Heart Rate: ${metrics.hr} bpm
      - Acid Balance (pH): ${metrics.ph}
      - Hemoglobin: ${metrics.hgb}
      - RBC: ${metrics.rbc}
      
      The patient has a flagged arrhythmia event recorded recently.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate diagnosis at this time. Please consult a specialist.";
  }
};
