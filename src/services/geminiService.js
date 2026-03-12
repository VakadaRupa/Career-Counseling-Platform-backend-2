import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getChatResponse(messages) {
  try {
    const model = "gemini-3-flash-preview";
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));
    
    const lastMessage = messages[messages.length - 1].text;

    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: lastMessage }] }
      ],
      config: {
        systemInstruction: "You are a professional career advisor. Provide helpful, actionable advice on career paths, resumes, interviews, and professional development. Keep responses concise and formatted in Markdown.",
      }
    });

    if (!response) {
      throw new Error("No response received from Gemini API");
    }

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes('fetch')) {
      throw new Error("Network error: Failed to connect to Gemini API. Please check your internet connection.");
    }
    throw error;
  }
}

export async function searchWebResources(query) {
  try {
    const model = "gemini-3-flash-preview";
    const response = await ai.models.generateContent({
      model,
      contents: `Find the latest and most relevant career resources, courses, or templates for: ${query}. 
      Return the results as a JSON array of objects with the following structure:
      {
        "title": "Resource Title",
        "type": "Course | Guide | Template",
        "category": "Category Name",
        "description": "Brief description",
        "link": "URL",
        "image": "Relevant Unsplash image URL or placeholder"
      }
      Only return the JSON array.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
}

export async function searchScholarlyResources(query) {
  try {
    const model = "gemini-3-flash-preview";
    const response = await ai.models.generateContent({
      model,
      contents: `Find academic papers, scholarly articles, white papers, or official professional documentation for: ${query}. 
      Focus on high-quality sources like Google Scholar, ResearchGate, arXiv, or official industry bodies.
      Return the results as a JSON array of objects with the following structure:
      {
        "title": "Document Title",
        "type": "Paper | Article | White Paper | Documentation",
        "category": "Field of Study/Industry",
        "description": "Brief summary of the findings or content",
        "link": "Direct URL to the document or its landing page",
        "authors": "Author names or Organization",
        "year": "Publication year if available",
        "image": "Relevant Unsplash image URL related to the topic"
      }
      Only return the JSON array.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Scholarly Search Error:", error);
    throw error;
  }
}
