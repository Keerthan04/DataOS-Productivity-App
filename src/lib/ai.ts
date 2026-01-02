import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateEmbedding(text: string) {
  if (!process.env.GEMINI_API_KEY) {
     console.warn("GEMINI_API_KEY is not set. Skipping embedding.");
     return null;
  }
  const model = genAI.getGenerativeModel({ model: "text-embedding-004"});
  const result = await model.embedContent(text);
  return result.embedding.values;
}

export async function generateAnswer(question: string, context: string) {
    if (!process.env.GEMINI_API_KEY) return "I need a GEMINI_API_KEY to answer that.";
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Using a smarter model for reasoning
    const prompt = `
    You are a helpful assistant for a **Data Professional's Second Brain**.
    Your goal is to answer the user's question based strictly on the provided context (notes).
    
    **Instructions:**
    1. Answer the question using ONLY the information in the Context.
    2. If the answer is not in the Context, state that you couldn't find relevant notes, but you can offer general knowledge if asked specifically.
    3. Keep the answer concise and professional.
    4. Reference the note titles if possible (e.g., "According to 'Pandas Basics'...").
    5. If the answer is not in the Context, state that you couldn't find relevant notes, you can answer the question but specify that the answer is not in the context and answering based on my knowledge.

    **Context:**
    ${context}

    **User Question:** ${question}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
}
